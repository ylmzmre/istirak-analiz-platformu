import { useState } from "react";
import { Link } from "react-router-dom";
import { BoxArrowRight, List, Search } from "react-bootstrap-icons";
import DashboardSidebar from "./DashboardSidebar";
import "../assets/css/DashboardPage.css";

export default function DashboardLayout({
  activePage,
  children,
  searchValue = "",
  onSearchChange,
  onLogout,
}) {
  const [sidebarToggled, setSidebarToggled] = useState(false);

  return (
    <div
      className={`sb-dashboard ${sidebarToggled ? "sb-sidenav-toggled" : ""}`}
    >
      <nav className="sb-topnav navbar navbar-expand navbar-dark bg-dark px-2 px-sm-3">
        <Link className="navbar-brand ps-2 ps-sm-3 me-2" to="/dashboard">
          İştirak Analiz
        </Link>

        <button
          className="btn btn-link btn-sm text-white text-decoration-none sidebar-toggle me-2 d-inline-flex align-items-center"
          type="button"
          aria-label="Menüyü aç veya kapat"
          aria-controls="layoutSidenav_nav"
          onClick={() => setSidebarToggled((toggled) => !toggled)}
        >
          <List size={20} aria-hidden="true" />
        </button>

        {onSearchChange && (
          <form
            className="dashboard-search d-none d-md-flex ms-auto me-3"
            role="search"
            onSubmit={(event) => event.preventDefault()}
          >
            <div className="input-group input-group-sm">
              <input
                className="form-control"
                type="search"
                placeholder="İştirak ara..."
                aria-label="İştirak ara"
                value={searchValue}
                onChange={(event) => onSearchChange(event.target.value)}
              />
              <button
                className="btn btn-primary d-inline-flex align-items-center"
                type="submit"
                aria-label="Ara"
              >
                <Search size={14} aria-hidden="true" />
              </button>
            </div>
          </form>
        )}

        <div className={`dropdown ${!onSearchChange ? "ms-auto" : ""}`}>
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
              {onLogout ? (
                <button
                  type="button"
                  className="dropdown-item d-inline-flex align-items-center gap-2"
                  onClick={onLogout}
                >
                  <BoxArrowRight size={16} aria-hidden="true" />
                  <span>Çıkış yap</span>
                </button>
              ) : (
                <Link
                  className="dropdown-item d-inline-flex align-items-center gap-2"
                  to="/login"
                >
                  <BoxArrowRight size={16} aria-hidden="true" />
                  <span>Çıkış yap</span>
                </Link>
              )}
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
          <main id={activePage || undefined}>{children}</main>
          <footer className="dashboard-footer py-4 bg-light mt-auto">
            <div className="container-fluid px-4 d-flex justify-content-between small">
              <span className="text-muted">
                © {new Date().getFullYear()} İştirak Analiz Platformu
              </span>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
