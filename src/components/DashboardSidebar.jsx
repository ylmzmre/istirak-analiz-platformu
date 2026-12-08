import { Link } from "react-router-dom";
import {
  CalendarCheck,
  CircleFill,
  Speedometer2,
  Upload,
  Table,
} from "react-bootstrap-icons";

export default function DashboardSidebar({ activePage, isOpen, onClose }) {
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
