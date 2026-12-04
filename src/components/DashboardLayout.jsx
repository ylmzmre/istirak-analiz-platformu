import { useState } from "react";
import { Link } from "react-router-dom";
import "../assets/css/DashboardPage.css";

export default function DashboardLayout({
  activePage,
  children,
  searchValue,
  onSearchChange,
}) {
  const [sidebarToggled, setSidebarToggled] = useState(false);

  return (
    <div
      className={`sb-dashboard ${sidebarToggled ? "sb-sidenav-toggled" : ""}`}
    >
      <nav className="sb-topnav navbar navbar-expand navbar-dark bg-dark">
        <Link className="navbar-brand ps-3" to="/dashboard">
          İştirak Analiz
        </Link>
        <button
          className="btn btn-link btn-sm sidebar-toggle"
          type="button"
          aria-label="Menüyü aç veya kapat"
          aria-controls="layoutSidenav_nav"
          onClick={() => setSidebarToggled((toggled) => !toggled)}
        >
          <span aria-hidden="true">☰</span>
        </button>
        <form
          className="dashboard-search d-none d-md-flex ms-auto me-3"
          role="search"
          onSubmit={(event) => event.preventDefault()}
        >
          <input
            className="form-control"
            type="search"
            placeholder="İştirak ara..."
            aria-label="İştirak ara"
            value={searchValue}
            onChange={(event) => onSearchChange(event.target.value)}
          />
          <button className="btn btn-primary" type="submit" aria-label="Ara">
            <span aria-hidden="true">⌕</span>
          </button>
        </form>
        <div className="dropdown">
          <button
            className="btn btn-link text-white text-decoration-none dropdown-toggle"
            type="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            Hesabım
          </button>
          <ul className="dropdown-menu dropdown-menu-end">
            <li>
              <Link className="dropdown-item" to="/login">
                Çıkış yap
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      <div id="layoutSidenav">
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
              </div>
            </div>
            <div className="sb-sidenav-footer">
              <div className="small">Oturum açık:</div>
              İştirak Analiz Platformu
            </div>
          </nav>
        </aside>

        <div id="layoutSidenav_content">
          <main id={activePage === "tables" ? "tables" : "dashboard"}>
            {children}
          </main>
          <footer className="dashboard-footer py-4 bg-light mt-auto">
            <div className="container-fluid px-4 d-flex justify-content-between small">
              <span className="text-muted">
                © {new Date().getFullYear()} İştirak Analiz Platformu
              </span>
              <Link to="/login">Oturumu kapat</Link>
            </div>
          </footer>
        </div>
      </div>
      {sidebarToggled && (
        <button
          className="sidebar-backdrop"
          type="button"
          aria-label="Menüyü kapat"
          onClick={() => setSidebarToggled(false)}
        />
      )}
    </div>
  );
}
