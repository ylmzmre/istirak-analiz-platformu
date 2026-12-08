import { useState } from "react";
import { Eye, EyeSlash } from "react-bootstrap-icons";

export default function LoginPage({
  onSwitchToRegister,
  onSwitchToForgot,
  onLoginSuccess,
}) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login verileri:", formData);
    onLoginSuccess?.(formData);
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light p-3">
      <div
        className="card border-0 shadow rounded-4 p-3 p-sm-4 w-100"
        style={{ maxWidth: "440px" }}
      >
        <div className="card-body">
          <div className="text-center mb-4">
            <h4 className="fw-bold mb-1">Giriş Yap</h4>
            <p className="text-muted small mb-0">
              Hesabınıza erişmek için bilgilerinizi girin
            </p>
          </div>

          {error && (
            <div className="alert alert-danger py-2 small" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="loginEmail" className="form-label">
                E-posta Adresi
              </label>
              <input
                type="email"
                className="form-control"
                id="loginEmail"
                name="email"
                placeholder="ornek@mail.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="loginPassword" className="form-label">
                Şifre
              </label>
              <div className="input-group">
                <input
                  type={showPassword ? "text" : "password"}
                  className="form-control"
                  id="loginPassword"
                  name="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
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

            <div className="d-flex justify-content-between align-items-center mb-4">
              <div className="form-check">
                <input
                  type="checkbox"
                  className="form-check-input"
                  id="rememberMe"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                />
                <label className="form-check-label small" htmlFor="rememberMe">
                  Beni hatırla
                </label>
              </div>
              <button
                type="button"
                className="btn btn-link p-0 small text-decoration-none"
                onClick={onSwitchToForgot}
              >
                Şifremi unuttum
              </button>
            </div>

            <button type="submit" className="btn btn-primary w-100 py-2">
              Giriş Yap
            </button>
          </form>

          <div className="text-center mt-4">
            <span className="small text-muted">Hesabın yok mu? </span>
            <button
              type="button"
              className="btn btn-link btn-sm p-0 text-decoration-none fw-semibold"
              onClick={onSwitchToRegister}
            >
              Kayıt Ol
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
