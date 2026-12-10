import { NextResponse } from "next/server";

// Upload ImgBB dinonaktifkan (key diblokir, file publik). Bukti transfer dikirim via WhatsApp admin.
export async function POST() {
  return NextResponse.json(
    { message: "Unggah bukti dinonaktifkan. Kirim bukti transfer ke WhatsApp admin 0852-8175-2123." },
    { status: 503 }
  );
}
