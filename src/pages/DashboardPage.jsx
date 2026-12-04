import { useState } from "react";
import { Link } from "react-router-dom";
import "../assets/css/DashboardPage.css";

const holdings = [
  {
    name: "Anadolu Enerji A.Ş.",
    sector: "Enerji",
    share: "%72",
    value: "₺84.200.000",
    status: "Aktif",
  },
  {
    name: "Marmara Teknoloji A.Ş.",
    sector: "Teknoloji",
    share: "%51",
    value: "₺62.750.000",
    status: "Aktif",
  },
  {
    name: "Ege Gıda Sanayi A.Ş.",
    sector: "Gıda",
    share: "%40",
    value: "₺48.100.000",
    status: "İncelemede",
  },
  {
    name: "Başkent Lojistik A.Ş.",
    sector: "Lojistik",
    share: "%65",
    value: "₺39.800.000",
    status: "Aktif",
  },
  {
    name: "Akdeniz Turizm A.Ş.",
    sector: "Turizm",
    share: "%35",
    value: "₺27.450.000",
    status: "İncelemede",
  },
];

export default function DashboardPage() {
  const [sidebarToggled, setSidebarToggled] = useState(false);
  const [search, setSearch] = useState("");

  const filteredHoldings = holdings.filter((holding) =>
    Object.values(holding).some((value) =>
      value.toLocaleLowerCase("tr").includes(search.toLocaleLowerCase("tr")),
    ),
  );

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
            value={search}
            onChange={(event) => setSearch(event.target.value)}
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
                <a className="nav-link active" href="#dashboard">
                  <span className="sb-nav-link-icon" aria-hidden="true">
                    ◫
                  </span>
                  Dashboard
                </a>
                <div className="sb-sidenav-menu-heading">Analiz</div>
                <a className="nav-link" href="#analizler">
                  <span className="sb-nav-link-icon" aria-hidden="true">
                    ▥
                  </span>
                  Portföy Analizi
                </a>
                <a className="nav-link" href="#istirakler">
                  <span className="sb-nav-link-icon" aria-hidden="true">
                    ▤
                  </span>
                  İştirakler
                </a>
              </div>
            </div>
            <div className="sb-sidenav-footer">
              <div className="small">Oturum açık:</div>
              İştirak Analiz Platformu
            </div>
          </nav>
        </aside>

        <div id="layoutSidenav_content">
          <main id="dashboard">
            <div className="container-fluid px-4">
              <div className="dashboard-heading">
                <div>
                  <h1 className="mt-4">Dashboard</h1>
                  <p className="text-muted mb-0">
                    İştirak portföyünüzün genel görünümü
                  </p>
                </div>
                <span className="badge text-bg-light border">
                  Örnek veriler
                </span>
              </div>

              <ol className="breadcrumb mb-4 mt-3">
                <li className="breadcrumb-item active">Genel Bakış</li>
              </ol>

              <div className="row">
                <div className="col-xl-3 col-md-6">
                  <div className="card dashboard-stat bg-primary text-white mb-4">
                    <div className="card-body">
                      <span>Toplam İştirak</span>
                      <strong>12</strong>
                    </div>
                    <a className="card-footer" href="#istirakler">
                      <span>İştirakleri Görüntüle</span>
                      <span aria-hidden="true">›</span>
                    </a>
                  </div>
                </div>
                <div className="col-xl-3 col-md-6">
                  <div className="card dashboard-stat bg-warning text-white mb-4">
                    <div className="card-body">
                      <span>Portföy Değeri</span>
                      <strong>₺284,5 Mn</strong>
                    </div>
                    <a className="card-footer" href="#analizler">
                      <span>Detayları Görüntüle</span>
                      <span aria-hidden="true">›</span>
                    </a>
                  </div>
                </div>
                <div className="col-xl-3 col-md-6">
                  <div className="card dashboard-stat bg-success text-white mb-4">
                    <div className="card-body">
                      <span>Ortalama FAVÖK Marjı</span>
                      <strong>%18,6</strong>
                    </div>
                    <a className="card-footer" href="#analizler">
                      <span>Analizi Görüntüle</span>
                      <span aria-hidden="true">›</span>
                    </a>
                  </div>
                </div>
                <div className="col-xl-3 col-md-6">
                  <div className="card dashboard-stat bg-danger text-white mb-4">
                    <div className="card-body">
                      <span>Risk İncelemesi</span>
                      <strong>2 iştirak</strong>
                    </div>
                    <a className="card-footer" href="#istirakler">
                      <span>İncelemeleri Görüntüle</span>
                      <span aria-hidden="true">›</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="row" id="analizler">
                <div className="col-xl-6">
                  <section className="card mb-4">
                    <div className="card-header">
                      <span className="dashboard-card-icon" aria-hidden="true">
                        ◌
                      </span>
                      Portföy Değişimi
                    </div>
                    <div className="card-body chart-body">
                      <svg
                        className="dashboard-chart"
                        viewBox="0 0 640 220"
                        role="img"
                        aria-label="Aylara göre portföy değerindeki artış grafiği"
                      >
                        <g className="chart-grid">
                          <path d="M48 25H620M48 70H620M48 115H620M48 160H620M48 205H620" />
                          <path d="M48 20V205M190 20V205M333 20V205M476 20V205M620 20V205" />
                        </g>
                        <path
                          className="chart-area"
                          d="M48 170L120 145L190 157L262 105L333 119L405 82L476 96L548 52L620 34V205H48Z"
                        />
                        <path
                          className="chart-line"
                          d="M48 170L120 145L190 157L262 105L333 119L405 82L476 96L548 52L620 34"
                        />
                        <g className="chart-labels">
                          <text x="48" y="218">
                            Oca
                          </text>
                          <text x="183" y="218">
                            Mar
                          </text>
                          <text x="326" y="218">
                            May
                          </text>
                          <text x="469" y="218">
                            Tem
                          </text>
                          <text x="609" y="218">
                            Eyl
                          </text>
                        </g>
                      </svg>
                    </div>
                  </section>
                </div>
                <div className="col-xl-6">
                  <section className="card mb-4">
                    <div className="card-header">
                      <span className="dashboard-card-icon" aria-hidden="true">
                        ▥
                      </span>
                      Sektöre Göre Dağılım
                    </div>
                    <div className="card-body chart-body">
                      <svg
                        className="dashboard-chart"
                        viewBox="0 0 640 220"
                        role="img"
                        aria-label="Sektörlere göre iştirak sayısı grafiği"
                      >
                        <g className="chart-grid">
                          <path d="M48 25H620M48 70H620M48 115H620M48 160H620M48 205H620" />
                        </g>
                        <g className="chart-bars">
                          <rect x="82" y="72" width="48" height="133" rx="3" />
                          <rect x="172" y="108" width="48" height="97" rx="3" />
                          <rect x="262" y="48" width="48" height="157" rx="3" />
                          <rect x="352" y="132" width="48" height="73" rx="3" />
                          <rect x="442" y="92" width="48" height="113" rx="3" />
                          <rect x="532" y="153" width="48" height="52" rx="3" />
                        </g>
                        <g className="chart-labels">
                          <text x="106" y="218">
                            Enerji
                          </text>
                          <text x="196" y="218">
                            Gıda
                          </text>
                          <text x="286" y="218">
                            Teknoloji
                          </text>
                          <text x="376" y="218">
                            Turizm
                          </text>
                          <text x="466" y="218">
                            Lojistik
                          </text>
                          <text x="556" y="218">
                            Diğer
                          </text>
                        </g>
                      </svg>
                    </div>
                  </section>
                </div>
              </div>

              <section className="card mb-4" id="istirakler">
                <div className="card-header d-flex justify-content-between align-items-center">
                  <span>
                    <span className="dashboard-card-icon" aria-hidden="true">
                      ▤
                    </span>
                    İştirak Listesi
                  </span>
                  <span className="small text-muted">
                    {filteredHoldings.length} kayıt
                  </span>
                </div>
                <div className="card-body table-responsive">
                  <table className="table table-hover align-middle mb-0">
                    <thead>
                      <tr>
                        <th scope="col">İştirak</th>
                        <th scope="col">Sektör</th>
                        <th scope="col">Pay Oranı</th>
                        <th scope="col">Portföy Değeri</th>
                        <th scope="col">Durum</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredHoldings.map((holding) => (
                        <tr key={holding.name}>
                          <th scope="row">{holding.name}</th>
                          <td>{holding.sector}</td>
                          <td>{holding.share}</td>
                          <td>{holding.value}</td>
                          <td>
                            <span
                              className={`badge ${
                                holding.status === "Aktif"
                                  ? "text-bg-success"
                                  : "text-bg-warning"
                              }`}
                            >
                              {holding.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                      {filteredHoldings.length === 0 && (
                        <tr>
                          <td colSpan="5" className="text-center text-muted">
                            Aramanızla eşleşen iştirak bulunamadı.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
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
