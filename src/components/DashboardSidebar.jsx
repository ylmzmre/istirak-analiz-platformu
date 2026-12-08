import { Link } from "react-router-dom";

export default function DashboardSidebar({ activePage, isOpen, onClose }) {
  return (
    <>
      <aside id="layoutSidenav_nav" aria-label="Ana menü">
        <nav className="sb-sidenav sb-sidenav-dark">
          <div className="sb-sidenav-menu">
            <div className="nav">
              <div className="sb-sidenav-menu-heading">Genel</div>
              <Link
                className={`nav-link ${
                  activePage === "dashboard" ? "active" : ""
                }`}
                to="/dashboard"
              >
                <span className="sb-nav-link-icon" aria-hidden="true">
                  ◫
                </span>
                Dashboard
              </Link>
              <div className="sb-sidenav-menu-heading">Analiz</div>
              <Link className="nav-link" to="/dashboard#analizler">
                <span className="sb-nav-link-icon" aria-hidden="true">
                  ▥
                </span>
                Portföy Analizi
              </Link>
              <Link className="nav-link" to="/dashboard#istirakler">
                <span className="sb-nav-link-icon" aria-hidden="true">
                  ▤
                </span>
                İştirakler
              </Link>
              <div className="sb-sidenav-menu-heading">Tablolar</div>
              <Link
                className={`nav-link ${
                  activePage === "tables" ? "active" : ""
                }`}
                to="/tables"
              >
                <span className="sb-nav-link-icon" aria-hidden="true">
                  ▤
                </span>
                Veri Tablosu
              </Link>
              <Link
                className={`nav-link ${
                  activePage === "excel-upload" ? "active" : ""
                }`}
                to="/excel-upload"
              >
                <span className="sb-nav-link-icon" aria-hidden="true">
                  ⇧
                </span>
                Excel&apos;den yükle
              </Link>
            </div>
          </div>
          <div className="sb-sidenav-footer">
            <div className="small">Oturum açık:</div>
            İştirak Analiz Platformu
          </div>
        </nav>
      </aside>
      {isOpen && (
        <button
          className="sidebar-backdrop"
          type="button"
          aria-label="Menüyü kapat"
          onClick={onClose}
        />
      )}
    </>
  );
}
