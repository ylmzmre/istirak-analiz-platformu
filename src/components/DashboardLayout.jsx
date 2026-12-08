import { useState } from "react";
import { Link } from "react-router-dom";
import DashboardSidebar from "./DashboardSidebar";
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
        {onSearchChange && (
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
        )}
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
        <DashboardSidebar
          activePage={activePage}
          isOpen={sidebarToggled}
          onClose={() => setSidebarToggled(false)}
        />

        <div id="layoutSidenav_content">
          <main id={activePage}>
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
    </div>
  );
}
