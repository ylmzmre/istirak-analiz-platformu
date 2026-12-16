import { Link } from "react-router-dom";
import {
  BarChartLine,
  Building,
  CalendarCheck,
  CircleFill,
  Speedometer2,
  Upload,
  Table,
  FolderCheck,
  Tags,
  ClockHistory,
  ListCheck,
  FileEarmarkText,
} from "react-bootstrap-icons";
import AdminBadge from "./AdminBadge";

function getIsAdmin() {
  try {
    const rawUser = localStorage.getItem("user");
    if (rawUser) {
      const parsed = JSON.parse(rawUser);
      if (parsed?.role) {
        return String(parsed.role).toLowerCase() === "admin";
      }
      if (typeof parsed?.isAdmin === "boolean") {
        return parsed.isAdmin;
      }
    }

    const directRole = localStorage.getItem("role");
    return directRole ? directRole.toLowerCase() === "admin" : false;
  } catch {
    return false;
  }
}

export default function DashboardSidebar({ activePage, isOpen, onClose }) {
  const isAdmin = getIsAdmin();

  return (
    <>
      <aside id="layoutSidenav_nav" aria-label="Ana menü">
        <nav className="sb-sidenav d-flex flex-column h-100 bg-dark text-white-50">
          <div className="sb-sidenav-menu flex-grow-1 overflow-auto">
            <div className="nav flex-column">
              <div className="sb-sidenav-menu-heading px-3 pt-4 pb-2 fw-bold text-uppercase">
                Genel
              </div>
              <Link
                className={`nav-link d-flex align-items-center px-3 py-2 ${
                  activePage === "dashboard" ? "active" : ""
                }`}
                to="/dashboard"
                onClick={onClose}
              >
                <Speedometer2
                  size={16}
                  className="sb-nav-link-icon me-2 flex-shrink-0"
                  aria-hidden="true"
                />
                Dashboard
              </Link>

              <div className="sb-sidenav-menu-heading px-3 pt-4 pb-2 fw-bold text-uppercase">
                Tablolar
              </div>

              <Link
                className={`nav-link d-flex align-items-center px-3 py-2 ${
                  activePage === "upload-calendar" ? "active" : ""
                }`}
                to="/upload-calendar"
                onClick={onClose}
              >
                <CalendarCheck
                  size={16}
                  className="sb-nav-link-icon me-2 flex-shrink-0"
                  aria-hidden="true"
                />
                Yükleme takvimi
              </Link>

              <Link
                className={`nav-link d-flex align-items-center px-3 py-2 ${
                  activePage === "excel-upload" ? "active" : ""
                }`}
                to="/excel-upload"
                onClick={onClose}
              >
                <Upload
                  size={16}
                  className="sb-nav-link-icon me-2 flex-shrink-0"
                  aria-hidden="true"
                />
                Excel&apos;den yükle
              </Link>

              <Link
                className={`nav-link d-flex align-items-center px-3 py-2 ${
                  activePage === "weekly-entry" ? "active" : ""
                }`}
                to="/weekly-entry"
                onClick={onClose}
              >
                <Table
                  size={16}
                  className="sb-nav-link-icon me-2 flex-shrink-0"
                  aria-hidden="true"
                />
                Haftalık giriş
              </Link>

              {isAdmin && (
                <Link
                  className={`nav-link d-flex align-items-center px-3 py-2 ${
                    activePage === "uploaded-documents" ? "active" : ""
                  }`}
                  to="/uploaded-documents"
                  onClick={onClose}
                >
                  <FolderCheck
                    size={16}
                    className="sb-nav-link-icon me-2 flex-shrink-0"
                    aria-hidden="true"
                  />
                  <span>Yüklenen belgeler</span>
                  <AdminBadge />
                </Link>
              )}

              {isAdmin && (
                <Link
                  className={`nav-link d-flex align-items-center px-3 py-2 ${
                    activePage === "company-comparison" ? "active" : ""
                  }`}
                  to="/company-comparison"
                  onClick={onClose}
                >
                  <BarChartLine
                    size={16}
                    className="sb-nav-link-icon me-2 flex-shrink-0"
                    aria-hidden="true"
                  />
                  <span>Firma karşılaştırma</span>
                  <AdminBadge />
                </Link>
              )}

              {isAdmin && (
                <Link
                  className={`nav-link d-flex align-items-center px-3 py-2 ${
                    activePage === "company-detail" ? "active" : ""
                  }`}
                  to="/company-detail"
                  onClick={onClose}
                >
                  <Building
                    size={16}
                    className="sb-nav-link-icon me-2 flex-shrink-0"
                    aria-hidden="true"
                  />
                  <span>Firma detayı</span>
                  <AdminBadge />
                </Link>
              )}

              <Link
                className={`nav-link d-flex align-items-center px-3 py-2 ${
                  activePage === "topic-analysis" ? "active" : ""
                }`}
                to="/topic-analysis"
                onClick={onClose}
              >
                <Tags
                  size={16}
                  className="sb-nav-link-icon me-2 flex-shrink-0"
                  aria-hidden="true"
                />
                Konu analizi
              </Link>

              <Link
                className={`nav-link d-flex align-items-center px-3 py-2 ${
                  activePage === "duration-analysis" ? "active" : ""
                }`}
                to="/duration-analysis"
                onClick={onClose}
              >
                <ClockHistory
                  size={16}
                  className="sb-nav-link-icon me-2 flex-shrink-0"
                  aria-hidden="true"
                />
                Süre analizi
              </Link>

              <Link
                className={`nav-link d-flex align-items-center px-3 py-2 ${
                  activePage === "action-tracking" ? "active" : ""
                }`}
                to="/action-tracking"
                onClick={onClose}
              >
                <ListCheck
                  size={16}
                  className="sb-nav-link-icon me-2 flex-shrink-0"
                  aria-hidden="true"
                />
                Aksiyon takibi
              </Link>

              <Link
                className={`nav-link d-flex align-items-center px-3 py-2 ${
                  activePage === "reports-and-glossary" ? "active" : ""
                }`}
                to="/reports-and-glossary"
                onClick={onClose}
              >
                <FileEarmarkText
                  size={16}
                  className="sb-nav-link-icon me-2 flex-shrink-0"
                  aria-hidden="true"
                />
                Raporlar ve sözlük
              </Link>
            </div>
          </div>
          <div className="sb-sidenav-footer p-3 small">
            <div className="d-flex align-items-center gap-2 small mb-1">
              <CircleFill
                size={8}
                className="text-success flex-shrink-0"
                aria-hidden="true"
              />
              <span>Oturum açık</span>
            </div>
            <div className="text-white">İştirak Analiz Platformu</div>
          </div>
        </nav>
      </aside>
      {isOpen && (
        <button
          className="sidebar-backdrop border-0 p-0 bg-dark bg-opacity-50"
          type="button"
          aria-label="Menüyü kapat"
          onClick={onClose}
        />
      )}
    </>
  );
}
