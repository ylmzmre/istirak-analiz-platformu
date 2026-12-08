import { useState } from "react";
import { Eye, EyeSlash } from "react-bootstrap-icons";

export default function RegisterPage({ onSwitchToLogin, onRegisterSuccess }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError("Şifreler birbiriyle eşleşmiyor.");
      return;
    }
    console.log("Register verileri:", formData);
    onRegisterSuccess?.(formData);
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light p-3">
      <div
        className="card border-0 shadow rounded-4 p-3 p-sm-4 w-100"
        style={{ maxWidth: "440px" }}
      >
        <div className="card-body">
          <div className="text-center mb-4">
            <h4 className="fw-bold mb-1">Hesap Oluştur</h4>
            <p className="text-muted small mb-0">
              Hemen kayıt olarak kullanmaya başlayın
            </p>
          </div>

          {error && (
            <div className="alert alert-danger py-2 small" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="fullName" className="form-label">
                Ad Soyad
              </label>
              <input
                type="text"
                className="form-control"
                id="fullName"
                name="fullName"
                placeholder="Adınız Soyadınız"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="registerEmail" className="form-label">
                E-posta Adresi
              </label>
              <input
                type="email"
                className="form-control"
                id="registerEmail"
                name="email"
                placeholder="ornek@mail.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="registerPassword" className="form-label">
                Şifre
              </label>
              <div className="input-group">
                <input
                  type={showPassword ? "text" : "password"}
                  className="form-control"
                  id="registerPassword"
                  name="password"
                  placeholder="En az 6 karakter"
                  value={formData.password}
                  onChange={handleChange}
                  minLength={6}
                  required
                />
                <button
                  type="button"
                  className="btn btn-outline-secondary d-inline-flex align-items-center"
                  aria-label={showPassword ? "Şifreyi gizle" : "Şifreyi göster"}
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? (
                    <EyeSlash size={16} aria-hidden="true" />
                  ) : (
                    <Eye size={16} aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <div className="mb-4">
              <label htmlFor="confirmPassword" className="form-label">
                Şifre Tekrar
              </label>
              <div className="input-group">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  className="form-control"
                  id="confirmPassword"
                  name="confirmPassword"
                  placeholder="Şifrenizi tekrar girin"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
                <button
                  type="button"
                  className="btn btn-outline-secondary d-inline-flex align-items-center"
                  aria-label={
                    showConfirmPassword ? "Şifreyi gizle" : "Şifreyi göster"
                  }
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                >
                  {showConfirmPassword ? (
                    <EyeSlash size={16} aria-hidden="true" />
                  ) : (
                    <Eye size={16} aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-primary w-100 py-2">
              Kayıt Ol
            </button>
          </form>

          <div className="text-center mt-4">
            <span className="small text-muted">Zaten hesabın var mı? </span>
            <button
              type="button"
              className="btn btn-link btn-sm p-0 text-decoration-none fw-semibold"
              onClick={onSwitchToLogin}
            >
              Giriş Yap
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
