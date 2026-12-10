"use client";
import Link from "next/link";
import React from "react";

const AboutSection = () => {
  return (
    <section className="about-integrated-section mt_100 mb_100">
      <div className="container">
        {/* KARTU UTAMA: Menggabungkan Foto, Tujuan, Visi, dan Misi */}
        <div className="integrated-card">
          <div className="row g-0 align-items-stretch">
            
            {/* SISI KIRI: Visual Fasilitas Gedung */}
            <div className="col-xl-5 col-lg-6">
              <div className="image-frame-container">
                <img 
                  src="/images/fasilitas/webp/bagian-depan-sekolah.webp" 
                  alt="Gedung SMP Islam Modern Al-Fakhir" 
                  className="main-school-img" 
                />
                <div className="experience-badge">
                  <span className="text">SMP Islam</span>
                  <span className="number">Modern Al-Fakhir</span>
                </div>
              </div>
            </div>

            {/* SISI KANAN: Konten Utama (Text Area) */}
            <div className="col-xl-7 col-lg-6">
              <div className="content-body">
                
                {/* 1. Tujuan Sekolah (Menghilangkan Background Ungu yang mengganggu) */}
                <div className="content-segment mb-5">
                  <span className="label-teal">Tentang Kami</span>
                  <h2 className="segment-title">Tujuan Sekolah</h2>
                  <p className="segment-text">
                    Sebagai ruang formal dalam membentuk generasi <b>Islami Modern</b> yang berpengetahuan luas, 
                    berakhlak baik, dan dapat menerapkan ilmu pengetahuan di berbagai aspek kehidupan untuk kesuksesan hidup di dunia dan di akhirat.
                  </p>
                </div>

                {/* 2. Visi Kami (Box Highlight) */}
                <div className="visi-box-modern mb-5">
                  <h5 className="mini-title-teal">Visi Sekolah</h5>
                  <p className="visi-quote">
                    "Terwujudnya pendidikan yang bermutu tinggi dalam membentuk siswa-siswi yang berakhlak, modern, dan menjadi kebanggaan orang tua, masyarakat, bangsa dan negara."
                  </p>
                </div>

                {/* 3. Misi Kami (Grid agar tidak memanjang ke bawah) */}
                <div className="misi-segment">
                  <h5 className="mini-title-teal">Misi Kami</h5>
                  <div className="row g-3">
                    {[
                      "Beribadah dengan benar",
                      "Berakhlak Mulia",
                      "Cinta Al-Qur'an",
                      "Berfikir Kritis & Kreatif"
                    ].map((item, i) => (
                      <div key={i} className="col-md-6">
                        <div className="misi-pill-modern">
                          <i className="fas fa-check-circle me-2"></i> {item}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tombol Pendaftaran */}
                <div className="mt-5">
                  <Link href="/sign-up" className="btn-modern-teal">
                    DAFTAR SEKARANG <i className="fas fa-arrow-right ms-2"></i>
                  </Link>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>

      <style jsx>{`
        .integrated-card {
          background: #ffffff;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 8px 30px rgba(15, 23, 42, 0.08);
          border: 1px solid #e5e7eb;
        }

        .image-frame-container { position: relative; height: 100%; min-height: 550px; }
        .main-school-img { width: 100%; height: 100%; object-fit: cover; }

        .experience-badge {
          position: absolute;
          left: 0;
          bottom: 30px;
          background: #0d9488;
          color: #fff;
          padding: 14px 22px;
          border-radius: 0 6px 6px 0;
        }
        .experience-badge .number { display: block; font-size: 16px; font-weight: 700; letter-spacing: 0.5px; }
        .experience-badge .text { font-size: 11px; text-transform: uppercase; letter-spacing: 1.5px; opacity: 0.9; }

        .content-body { padding: 56px; }
        .label-teal { color: #0d9488; font-weight: 700; font-size: 12px; letter-spacing: 1.5px; text-transform: uppercase; }
        .segment-title { font-size: 32px; font-weight: 700; color: #0f172a; margin: 8px 0 16px; }
        .segment-text { color: #475569; line-height: 1.8; font-size: 16px; }

        .visi-box-modern {
          background: #f8fafc;
          padding: 24px 28px;
          border-radius: 6px;
          border-left: 4px solid #0d9488;
        }
        .visi-quote { font-style: italic; color: #1e293b; font-weight: 500; margin: 0; line-height: 1.7; }
        .mini-title-teal { font-size: 13px; font-weight: 700; color: #0d9488; text-transform: uppercase; margin-bottom: 12px; letter-spacing: 1px; }

        .misi-pill-modern {
          background: #fff;
          border: 1px solid #e2e8f0;
          padding: 12px 16px;
          border-radius: 6px;
          font-size: 14px;
          font-weight: 600;
          color: #334155;
          transition: border-color 0.2s ease, color 0.2s ease;
        }
        .misi-pill-modern i { color: #0d9488; }
        .misi-pill-modern:hover { border-color: #0d9488; color: #0d9488; }

        /* Link merender <a> di luar scope styled-jsx */
        :global(.btn-modern-teal) {
          background: #0d9488;
          color: #fff;
          padding: 14px 32px;
          border-radius: 6px;
          font-weight: 700;
          font-size: 14px;
          letter-spacing: 0.5px;
          text-decoration: none;
          display: inline-block;
          transition: background 0.2s ease;
        }
        :global(.btn-modern-teal:hover) { background: #0f766e; color: #fff; }

        @media (max-width: 991px) {
          .content-body { padding: 36px 24px; }
          .image-frame-container { min-height: 400px; }
          .segment-title { font-size: 26px; }
        }
      `}</style>
    </section>
  );
};

export default AboutSection;