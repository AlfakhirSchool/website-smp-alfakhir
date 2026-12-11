"use client";
import React from "react";
import axios from "axios";
import { toast } from "react-toastify";

const MAX_BYTES = 4 * 1024 * 1024;
const ACCEPT = "image/jpeg,image/png,image/webp,application/pdf";

type Props = {
  nomor?: string;
  tanggalLahir?: string;
};

// Jika nomor & tanggalLahir diberikan (setelah daftar), kedua input disembunyikan.
const ProofUploadForm = ({ nomor: nomorProp = "", tanggalLahir: tglProp = "" }: Props) => {
  const fixed = Boolean(nomorProp && tglProp);
  const [nomor, setNomor] = React.useState(nomorProp);
  const [tanggalLahir, setTanggalLahir] = React.useState(tglProp);
  const [file, setFile] = React.useState<File | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [done, setDone] = React.useState(false);
  const [error, setError] = React.useState("");

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] ?? null;
    if (f && f.size > MAX_BYTES) {
      toast.error("Ukuran file maksimal 4 MB.", { position: "top-right" });
      e.target.value = "";
      setFile(null);
      return;
    }
    setFile(f);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    if (!file) {
      toast.error("Pilih file bukti pembayaran terlebih dahulu.", { position: "top-right" });
      return;
    }
    setError("");
    setLoading(true);
    const body = new FormData();
    body.append("file", file);
    body.append("nomor", nomor);
    body.append("tanggal-lahir", tanggalLahir);
    try {
      await axios.post("/api/upload-images", body);
      setDone(true);
      toast.success("Bukti pembayaran berhasil diunggah.", { position: "top-right" });
    } catch (error: unknown) {
      const status = axios.isAxiosError(error) ? error.response?.status : undefined;
      const serverMessage = axios.isAxiosError(error) ? error.response?.data?.message : undefined;
      // Gagal di sisi server/jaringan: arahkan ke tombol WhatsApp. Kesalahan input (4xx) tampilkan pesan spesifiknya.
      const clientError = status !== undefined && status < 500;
      setError(
        clientError && serverMessage
          ? serverMessage
          : "Bukti belum berhasil diunggah. Pendaftaran Anda sudah tersimpan. Silakan kirim bukti transfer melalui tombol WhatsApp di bawah ini."
      );
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: "10px", padding: "20px", textAlign: "center" }}>
        <b>Bukti pembayaran berhasil diunggah.</b>
        <p style={{ margin: "8px 0 0", color: "#333" }}>Status: Menunggu Verifikasi.</p>
      </div>
    );
  }

  const inputStyle = { width: "100%", padding: "10px", border: "1px solid #ddd", borderRadius: "5px" };

  return (
    <form onSubmit={handleSubmit} style={{ textAlign: "left" }}>
      {!fixed && (
        <>
          <div className="tf__login_imput" style={{ marginBottom: "15px" }}>
            <label>Nomor Pendaftaran</label>
            <input
              type="text"
              inputMode="numeric"
              value={nomor}
              onChange={(e) => setNomor(e.target.value.replace(/\D/g, ""))}
              required
              style={inputStyle}
            />
          </div>
          <div className="tf__login_imput" style={{ marginBottom: "15px" }}>
            <label>Tanggal Lahir Calon Siswa</label>
            <input
              type="date"
              value={tanggalLahir}
              onChange={(e) => setTanggalLahir(e.target.value)}
              required
              style={inputStyle}
            />
          </div>
        </>
      )}
      <div className="tf__login_imput" style={{ marginBottom: "15px" }}>
        <label>Bukti Pembayaran (JPEG, PNG, WEBP, atau PDF, maks. 4 MB)</label>
        <input
          type="file"
          accept={ACCEPT}
          onChange={handleFile}
          style={{ ...inputStyle, border: "2px dashed #ccc", background: "#fafafa" }}
        />
      </div>
      {error && (
        <div role="alert" style={{ background: "#fef2f2", border: "1px solid #fecaca", color: "#991b1b", borderRadius: "8px", padding: "12px 15px", marginBottom: "15px" }}>
          {error}
        </div>
      )}
      <button
        type="submit"
        className="common_btn"
        disabled={loading}
        style={{ width: "100%", opacity: loading ? 0.7 : 1 }}
      >
        {loading ? "Mengunggah..." : "Unggah Bukti Pembayaran"}
      </button>
    </form>
  );
};

export default ProofUploadForm;
