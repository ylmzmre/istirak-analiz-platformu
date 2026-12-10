import { useMemo, useState } from "react";
import {
  ArrowDownUp,
  BarChart,
  ChevronRight,
  GraphUp,
  Table,
} from "react-bootstrap-icons";
import DashboardLayout from "../components/DashboardLayout";
import { holdingsData, statusBadgeVariants } from "../data/holdingsData";
import "../assets/css/DashboardPage.css";

export default function DashboardPage1() {
  const [search, setSearch] = useState("");
  const [selectedSector, setSelectedSector] = useState("Tümü");
  const [selectedStatus, setSelectedStatus] = useState("Tümü");
  const [sortConfig, setSortConfig] = useState({
    key: "portfolioValue",
    direction: "desc",
  });

  const sectors = useMemo(
    () => ["Tümü", ...new Set(holdingsData.map((item) => item.sector))],
    [],
  );

  const statuses = ["Tümü", "Stabil", "Büyüme", "İzleme", "Risk İncelemesi"];

  const filteredHoldings = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("tr-TR");

    return holdingsData
      .filter((item) => {
        const matchesSearch =
          !query ||
          item.name.toLocaleLowerCase("tr-TR").includes(query) ||
          item.sector.toLocaleLowerCase("tr-TR").includes(query);
        const matchesSector =
          selectedSector === "Tümü" || item.sector === selectedSector;
        const matchesStatus =
          selectedStatus === "Tümü" || item.status === selectedStatus;

        return matchesSearch && matchesSector && matchesStatus;
      })
      .sort((a, b) => {
        const { key, direction } = sortConfig;
        const factor = direction === "asc" ? 1 : -1;

        if (typeof a[key] === "string") {
          return a[key].localeCompare(b[key], "tr-TR") * factor;
        }
        return (a[key] - b[key]) * factor;
      });
  }, [search, selectedSector, selectedStatus, sortConfig]);

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  return (
    <DashboardLayout
      activePage="dashboard"
      searchValue={search}
      onSearchChange={setSearch}
    >
      <div className="container-fluid px-4">
        <div className="dashboard-heading d-flex flex-column flex-sm-row align-items-sm-end justify-content-between gap-2">
          <div>
            <h1 className="mt-4 mb-1">Dashboard</h1>
            <p className="text-muted mb-0">
              İştirak portföyünüzün genel görünümü
            </p>
          </div>
          <span className="badge text-bg-light border">Örnek veriler</span>
        </div>

        <ol className="breadcrumb mb-4 mt-3">
          <li className="breadcrumb-item active">Genel Bakış</li>
        </ol>

        <div className="row">
          <div className="col-xl-3 col-md-6">
            <div className="card dashboard-stat bg-primary text-white mb-4">
              <div className="card-body d-flex flex-column gap-1">
                <span>Toplam İştirak</span>
                <strong>12</strong>
              </div>
              <a
                className="card-footer d-flex align-items-center justify-content-between text-white text-decoration-none"
                href="#istirakler"
              >
                <span>İştirakleri Görüntüle</span>
                <ChevronRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="col-xl-3 col-md-6">
            <div className="card dashboard-stat bg-warning text-white mb-4">
              <div className="card-body d-flex flex-column gap-1">
                <span>Portföy Değeri</span>
                <strong>₺284,5 Mn</strong>
              </div>
              <a
                className="card-footer d-flex align-items-center justify-content-between text-white text-decoration-none"
                href="#analizler"
              >
                <span>Detayları Görüntüle</span>
                <ChevronRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="col-xl-3 col-md-6">
            <div className="card dashboard-stat bg-success text-white mb-4">
              <div className="card-body d-flex flex-column gap-1">
                <span>Ortalama FAVÖK Marjı</span>
                <strong>%18,6</strong>
              </div>
              <a
                className="card-footer d-flex align-items-center justify-content-between text-white text-decoration-none"
                href="#analizler"
              >
                <span>Analizi Görüntüle</span>
                <ChevronRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="col-xl-3 col-md-6">
            <div className="card dashboard-stat bg-danger text-white mb-4">
              <div className="card-body d-flex flex-column gap-1">
                <span>Risk İncelemesi</span>
                <strong>2 iştirak</strong>
              </div>
              <a
                className="card-footer d-flex align-items-center justify-content-between text-white text-decoration-none"
                href="#istirakler"
                onClick={() => setSelectedStatus("Risk İncelemesi")}
              >
                <span>İncelemeleri Görüntüle</span>
                <ChevronRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="row" id="analizler">
          <div className="col-xl-6">
            <section className="card mb-4">
              <div className="card-header d-flex align-items-center gap-2">
                <GraphUp
                  size={16}
                  className="text-secondary flex-shrink-0"
                  aria-hidden="true"
                />
                <span>Portföy Değişimi</span>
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
              <div className="card-header d-flex align-items-center gap-2">
                <BarChart
                  size={16}
                  className="text-secondary flex-shrink-0"
                  aria-hidden="true"
                />
                <span>Sektöre Göre Dağılım</span>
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
          <div className="card-header d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-2">
            <span className="d-inline-flex align-items-center gap-2 fw-semibold">
              <Table
                size={16}
                className="text-secondary flex-shrink-0"
                aria-hidden="true"
              />
              <span>İştirak Listesi</span>
              <span className="badge text-bg-secondary rounded-pill">
                {filteredHoldings.length}
              </span>
            </span>

            <div className="d-flex flex-wrap align-items-center gap-2">
              <select
                className="form-select form-select-sm w-auto"
                aria-label="Sektöre göre filtrele"
                value={selectedSector}
                onChange={(e) => setSelectedSector(e.target.value)}
              >
                {sectors.map((sector) => (
                  <option key={sector} value={sector}>
                    {sector === "Tümü" ? "Tüm Sektörler" : sector}
                  </option>
                ))}
              </select>

              <select
                className="form-select form-select-sm w-auto"
                aria-label="Duruma göre filtrele"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status === "Tümü" ? "Tüm Durumlar" : status}
                  </option>
                ))}
              </select>

              {(search ||
                selectedSector !== "Tümü" ||
                selectedStatus !== "Tümü") && (
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() => {
                    setSearch("");
                    setSelectedSector("Tümü");
                    setSelectedStatus("Tümü");
                  }}
                >
                  Temizle
                </button>
              )}
            </div>
          </div>

          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0 small">
                <thead className="table-light">
                  <tr>
                    <th scope="col" className="ps-3">
                      <button
                        type="button"
                        className="btn btn-link btn-sm p-0 text-dark text-decoration-none fw-bold d-inline-flex align-items-center gap-1"
                        onClick={() => handleSort("name")}
                      >
                        <span>İştirak Adı</span>
                        <ArrowDownUp size={12} aria-hidden="true" />
                      </button>
                    </th>
                    <th scope="col">Sektör</th>
                    <th scope="col" className="text-end">
                      <button
                        type="button"
                        className="btn btn-link btn-sm p-0 text-dark text-decoration-none fw-bold d-inline-flex align-items-center gap-1"
                        onClick={() => handleSort("shareRatio")}
                      >
                        <span>Pay Oranı</span>
                        <ArrowDownUp size={12} aria-hidden="true" />
                      </button>
                    </th>
                    <th scope="col" className="text-end">
                      <button
                        type="button"
                        className="btn btn-link btn-sm p-0 text-dark text-decoration-none fw-bold d-inline-flex align-items-center gap-1"
                        onClick={() => handleSort("portfolioValue")}
                      >
                        <span>Portföy Değeri</span>
                        <ArrowDownUp size={12} aria-hidden="true" />
                      </button>
                    </th>
                    <th scope="col" className="text-end">
                      <button
                        type="button"
                        className="btn btn-link btn-sm p-0 text-dark text-decoration-none fw-bold d-inline-flex align-items-center gap-1"
                        onClick={() => handleSort("ebitdaMargin")}
                      >
                        <span>FAVÖK Marjı</span>
                        <ArrowDownUp size={12} aria-hidden="true" />
                      </button>
                    </th>
                    <th scope="col">Durum</th>
                    <th scope="col" className="text-end pe-3">
                      Son Veri
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredHoldings.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-center text-muted py-4">
                        Filtre kriterlerine uygun iştirak bulunamadı.
                      </td>
                    </tr>
                  ) : (
                    filteredHoldings.map((item) => (
                      <tr key={item.id}>
                        <td className="ps-3 fw-semibold text-dark">
                          {item.name}
                        </td>
                        <td>
                          <span className="badge text-bg-light border">
                            {item.sector}
                          </span>
                        </td>
                        <td className="text-end">
                          %{item.shareRatio.toFixed(1).replace(".", ",")}
                        </td>
                        <td className="text-end fw-semibold">
                          ₺{item.portfolioValue.toFixed(1).replace(".", ",")} Mn
                        </td>
                        <td className="text-end">
                          %{item.ebitdaMargin.toFixed(1).replace(".", ",")}
                        </td>
                        <td>
                          <span
                            className={`badge rounded-pill ${
                              statusBadgeVariants[item.status] ||
                              "text-bg-secondary"
                            }`}
                          >
                            {item.status}
                          </span>
                        </td>
                        <td className="text-end pe-3 text-muted">
                          {item.lastUpdate}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
