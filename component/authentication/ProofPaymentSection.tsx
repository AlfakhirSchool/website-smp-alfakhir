import React from "react";

const WA_URL = "https://wa.me/6285281752123";

const ProofPaymentSection = () => {
  return (
    <section className="tf__login mt_195 xs_mt_95">
      <div className="container">
        <div className="row wow fadeInUp">
          <div className="col-xxl-6 col-xl-7 col-md-9 col-lg-8 m-auto">
            <div className="tf__login_area" style={{ padding: "40px", borderRadius: "15px", boxShadow: "0 10px 30px rgba(0,0,0,0.08)" }}>
              <h2 style={{ fontSize: "28px", fontWeight: "700", marginBottom: "10px" }}>Pembayaran Registrasi</h2>
              <p style={{ marginBottom: "30px", color: "#666" }}>Silakan transfer biaya registrasi ke salah satu rekening di bawah ini, lalu kirim bukti transfer ke admin melalui WhatsApp.</p>
              
              <div style={{ background: "#f8f9fa", padding: "20px", borderRadius: "10px", marginBottom: "25px", border: "1px solid #eee", textAlign: "left" }}>
                <h4 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "15px", color: "#333", borderBottom: "1px solid #ddd", paddingBottom: "10px" }}>Informasi Rekening</h4>
                
                <div style={{ marginBottom: "15px" }}>
                  <div style={{ fontSize: "14px", color: "#666" }}>Atas Nama:</div>
                  <div style={{ fontSize: "16px", fontWeight: "bold", color: "#000" }}>SMPIT Al Fakhir</div>
                  <div style={{ fontSize: "20px", fontWeight: "700", color: "#2E7D32", letterSpacing: "1px" }}>7344438026</div>
                </div>

                <div>
                  <div style={{ fontSize: "14px", color: "#666" }}>Atas Nama:</div>
                  <div style={{ fontSize: "16px", fontWeight: "bold", color: "#000" }}>Yayasan Prestasi Belia Indonesia</div>
                  <div style={{ fontSize: "20px", fontWeight: "700", color: "#2E7D32", letterSpacing: "1px" }}>7344413171</div>
                </div>
              </div>

              <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: "10px", padding: "20px", textAlign: "left" }}>
                <h4 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "10px" }}>Kirim Bukti Transfer via WhatsApp</h4>
                <p style={{ marginBottom: "15px", color: "#333" }}>
                  Kirim foto bukti transfer ke WhatsApp admin <b>0852-8175-2123</b> dan sertakan <b>nomor pendaftaran</b> serta <b>nama lengkap calon siswa</b>.
                </p>
                <a
                  href={WA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="common_btn"
                  style={{ display: "block", textAlign: "center", padding: "12px", fontSize: "16px", fontWeight: "600", borderRadius: "8px" }}
                >
                  Chat Admin via WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProofPaymentSection;
