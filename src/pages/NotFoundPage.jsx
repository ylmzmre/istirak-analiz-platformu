import { Link } from "react-router-dom";
import error404Image from "../assets/img/error-404-monochrome.svg";

export default function NotFoundPage() {
  return (
    <div id="layoutError">
      <div id="layoutError_content">
        <main className="container my-auto">
          <div className="row justify-content-center">
            <div className="col-lg-6">
              <div className="text-center mt-4">
                <img
                  className="mb-4 img-error w-100"
                  src={error404Image}
                  alt="404 - Sayfa bulunamadı"
                />
                <p className="lead">İstenen sayfa sunucuda bulunamadı.</p>
                <Link to="/dashboard" className="text-decoration-none">
                  <span aria-hidden="true">←</span> Dashboard&apos;a dön
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>
      <div id="layoutError_footer">
        <footer className="py-4 bg-light mt-auto">
          <div className="container-fluid px-4">
            <div className="d-flex align-items-center justify-content-between small">
              <span className="text-muted">
                © {new Date().getFullYear()} İştirak Analiz Platformu
              </span>
              <Link to="/login">Giriş sayfası</Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
