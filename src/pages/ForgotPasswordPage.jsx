import { useState } from "react";
import { ArrowLeft, CheckCircleFill } from "react-bootstrap-icons";

export default function ForgotPasswordPage({ onSwitchToLogin }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Şifre sıfırlama isteği:", { email });
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setEmail("");
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light p-3">
      <div
        className="card border-0 shadow rounded-4 p-3 p-sm-4 w-100"
        style={{ maxWidth: "440px" }}
      >
        <div className="card-body">
          <div className="text-center mb-4">
            <h4 className="fw-bold mb-1">Şifremi Unuttum</h4>
            <p className="text-muted small mb-0">
              Sıfırlama bağlantısı göndermek için e-posta adresinizi girin
            </p>
          </div>

          {submitted ? (
            <div className="alert alert-success small" role="alert">
              <div className="d-flex align-items-start gap-2 mb-2">
                <CheckCircleFill
                  size={16}
                  className="text-success mt-1 flex-shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <strong>{email}</strong> adresine şifre sıfırlama bağlantısı
                  gönderildi. Gelen kutunuzu ve spam klasörünü kontrol edin.
                </div>
              </div>
              <button
                type="button"
                className="btn btn-link btn-sm p-0 text-decoration-none fw-semibold"
                onClick={handleReset}
              >
                Farklı bir e-posta ile dene
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label htmlFor="forgotEmail" className="form-label">
                  E-posta Adresi
                </label>
                <input
                  type="email"
                  className="form-control"
                  id="forgotEmail"
                  name="email"
                  placeholder="ornek@mail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary w-100 py-2">
                Sıfırlama Bağlantısı Gönder
              </button>
            </form>
          )}

          <div className="text-center mt-4">
            <button
              type="button"
              className="btn btn-link btn-sm p-0 text-decoration-none fw-semibold d-inline-flex align-items-center gap-1"
              onClick={onSwitchToLogin}
            >
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Giriş Ekranına Dön</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
