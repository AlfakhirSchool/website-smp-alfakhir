import { NextRequest, NextResponse } from "next/server";
import { google } from "googleapis";
import { Readable } from "stream";
import { googleAuth } from "@/lib/google";

const MAX_BYTES = 4 * 1024 * 1024; // batas body fungsi Vercel 4,5 MB
const MAX_UPLOADS = 3; // per nomor pendaftaran
const FIRST_ROW = 5; // header tabel di baris 4
const STATUS_DEFAULT = "Menunggu Verifikasi";

// Tipe ditentukan dari magic bytes, bukan file.type dari klien.
function detectType(b: Buffer): { mime: string; ext: string } | null {
  if (b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { mime: "image/jpeg", ext: "jpg" };
  if (b.length >= 8 && b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return { mime: "image/png", ext: "png" };
  if (b.length >= 12 && b.toString("latin1", 0, 4) === "RIFF" && b.toString("latin1", 8, 12) === "WEBP") return { mime: "image/webp", ext: "webp" };
  if (b.length >= 5 && b.toString("latin1", 0, 5) === "%PDF-") return { mime: "application/pdf", ext: "pdf" };
  return null;
}

const fail = (message: string, status: number) => NextResponse.json({ message }, { status });

export async function POST(req: NextRequest) {
  try {
    const data = await req.formData();
    const file = data.get("file");
    const nomor = String(data.get("nomor") ?? "").trim();
    const tanggalLahir = String(data.get("tanggal-lahir") ?? "").trim();

    if (!(file instanceof File)) return fail("File bukti pembayaran tidak ditemukan.", 400);
    if (!/^\d{1,8}$/.test(nomor) || !tanggalLahir) return fail("Nomor pendaftaran dan tanggal lahir harus diisi.", 400);
    if (file.size === 0) return fail("File kosong.", 400);
    if (file.size > MAX_BYTES) return fail("Ukuran file maksimal 4 MB.", 413);

    const buffer = Buffer.from(await file.arrayBuffer());
    const type = detectType(buffer);
    if (!type) return fail("Format file harus JPEG, PNG, WEBP, atau PDF.", 415);

    const folderId = process.env.GOOGLE_DRIVE_FOLDER_ID;
    if (!folderId) throw new Error("GOOGLE_DRIVE_FOLDER_ID is missing");

    const auth = googleAuth();
    const sheets = google.sheets({ auth, version: "v4" });
    const spreadsheetId = process.env.GOOGLE_SHEET_ID;

    // Kolom B=ID, G=Tanggal Lahir, Y=Status, Z=Bukti Pembayaran
    const rows = (
      await sheets.spreadsheets.values.get({ spreadsheetId, range: `data-pendaftaran!B${FIRST_ROW}:Z` })
    ).data.values ?? [];
    const idx = rows.findIndex((r) => String(r[0] ?? "").trim() === nomor);
    // Pesan sama untuk "tidak ada" dan "tanggal lahir salah" agar nomor tidak bisa ditebak.
    if (idx < 0 || String(rows[idx][5] ?? "").trim() !== tanggalLahir) {
      return fail("Nomor pendaftaran atau tanggal lahir tidak cocok.", 404);
    }
    const status = String(rows[idx][23] ?? "").trim();
    const links = String(rows[idx][24] ?? "").split("\n").filter(Boolean);
    if (links.length >= MAX_UPLOADS) {
      return fail(`Bukti sudah diunggah ${MAX_UPLOADS} kali. Hubungi admin via WhatsApp.`, 429);
    }

    const drive = google.drive({ auth, version: "v3" });
    const created = await drive.files.create({
      supportsAllDrives: true,
      requestBody: { name: `${nomor}_${Date.now()}.${type.ext}`, parents: [folderId] },
      media: { mimeType: type.mime, body: Readable.from(buffer) },
      fields: "id,webViewLink",
    });
    const link = created.data.webViewLink;
    if (!link) throw new Error("Drive tidak mengembalikan webViewLink");

    // Status hanya diisi jika kosong/"Pending"; "Verified" lama dan status admin tidak diubah.
    const newStatus = !status || status === "Pending" ? STATUS_DEFAULT : status;
    const row = FIRST_ROW + idx;
    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range: `data-pendaftaran!Y${row}:Z${row}`,
      valueInputOption: "RAW",
      requestBody: { values: [[newStatus, [...links, link].join("\n")]] },
    });

    return NextResponse.json({ message: "Bukti pembayaran berhasil diunggah." });
  } catch (error) {
    console.error("Upload Error:", error);
    return fail("Gagal menyimpan bukti pembayaran. Coba lagi atau kirim ke WhatsApp admin.", 502);
  }
}
