import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FolderCheck } from "react-bootstrap-icons";
import DashboardLayout from "../components/DashboardLayout";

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

const PERIOD_DATA = {
  "2019-2026": {
    subtext: "31 firmanın 2019–2026 toplam performansı",
    sourceNote: "Kaynak: 28 firmanın yüklediği belgeler",
    sentCompanies: "28 / 31",
    sentCompaniesSubtext: "2019–2026",
    totalApplications: "212.400",
    totalApplicationsSubtext: "31 firma toplamı",
    instantResolutionRate: "%54,1",
    instantResolutionSubtext: "dönem geneli",
    complaintsPer100: "41,8",
    complaintsPer100Subtext: "firma ortalaması",
    avgInternalDuration: "16,2 gün",
    avgInternalDurationSubtext: "medyan 8,0",
    statusCounts: {
      uploaded: 24,
      warning: 4,
      waiting: 3,
    },
    yearlyChart: [
      { year: "2019", resolved: 6400, forwarded: 12000 },
      { year: "2020", resolved: 5800, forwarded: 9400 },
      { year: "2021", resolved: 6900, forwarded: 10000 },
      { year: "2022", resolved: 8200, forwarded: 11600 },
      { year: "2023", resolved: 28400, forwarded: 12800 },
      { year: "2024", resolved: 44100, forwarded: 19400 },
      { year: "2025", resolved: 21700, forwarded: 17200 },
      { year: "2026", resolved: 11300, forwarded: 10800 },
    ],
  },
  "2023-2026": {
    subtext: "31 firmanın 2023–2026 yakın dönem performansı",
    sourceNote: "Kaynak: 28 firmanın 2023–2026 yüklediği belgeler",
    sentCompanies: "28 / 31",
    sentCompaniesSubtext: "2023–2026",
    totalApplications: "165.700",
    totalApplicationsSubtext: "son 4 yıl toplamı",
    instantResolutionRate: "%63,7",
    instantResolutionSubtext: "2023–2026 ortalaması",
    complaintsPer100: "36,4",
    complaintsPer100Subtext: "firma ortalaması",
    avgInternalDuration: "13,8 gün",
    avgInternalDurationSubtext: "medyan 7,2",
    statusCounts: {
      uploaded: 24,
      warning: 4,
      waiting: 3,
    },
    yearlyChart: [
      { year: "2023", resolved: 28400, forwarded: 12800 },
      { year: "2024", resolved: 44100, forwarded: 19400 },
      { year: "2025", resolved: 21700, forwarded: 17200 },
      { year: "2026", resolved: 11300, forwarded: 10800 },
    ],
  },
};

function formatNumberTr(value) {
  return new Intl.NumberFormat("tr-TR").format(value);
}

export default function DashboardPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("2019-2026");
  const [seriesFilter, setSeriesFilter] = useState("all"); // "all" | "resolved" | "forwarded"
  const [viewMode, setViewMode] = useState("count"); // "count" | "share"
  const [yearRange, setYearRange] = useState("all"); // "all" | "2023-2026" | "last3"
  const [selectedYear, setSelectedYear] = useState("2024");

  const isAdmin = getIsAdmin();

  const currentData = useMemo(
    () => PERIOD_DATA[selectedPeriod] || PERIOD_DATA["2019-2026"],
    [selectedPeriod],
  );

  const filteredChart = useMemo(() => {
    const list = currentData.yearlyChart;
    if (yearRange === "2023-2026") {
      return list.filter((item) => Number(item.year) >= 2023);
    }
    if (yearRange === "last3") {
      return list.slice(-3);
    }
    return list;
  }, [currentData.yearlyChart, yearRange]);

  const activeYearItem = useMemo(
    () =>
      filteredChart.find((item) => item.year === selectedYear) ||
      filteredChart[filteredChart.length - 1] ||
      null,
    [filteredChart, selectedYear],
  );

  const getActiveValue = (item) => {
    if (seriesFilter === "resolved") return item.resolved;
    if (seriesFilter === "forwarded") return item.forwarded;
    return item.resolved + item.forwarded;
  };

  const maxActiveValue = useMemo(
    () => Math.max(1, ...filteredChart.map((item) => getActiveValue(item))),
    [filteredChart, seriesFilter],
  );

  return (
    <DashboardLayout activePage="dashboard">
      <div className="container-fluid px-4 py-4">
        <header className="mb-4">
          <h1 className="h4 fw-bold mb-1 text-dark">Genel bakış</h1>
          <p className="text-muted small mb-0">{currentData.subtext}</p>
        </header>

        <section className="card border shadow-none rounded-3 mb-4">
          <div className="card-body p-3 p-sm-4">
            <div className="d-flex flex-column flex-sm-row align-items-sm-end justify-content-between gap-3">
              <div>
                <label
                  htmlFor="dashboardPeriodSelect"
                  className="form-label small text-muted mb-1"
                >
                  Dönem
                </label>
                <select
                  id="dashboardPeriodSelect"
                  className="form-select form-select-sm"
                  style={{ width: "160px" }}
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                >
                  <option value="2019-2026">2019–2026</option>
                  <option value="2023-2026">2023–2026</option>
                </select>
              </div>
              <div className="text-muted small">{currentData.sourceNote}</div>
            </div>
          </div>
        </section>

        <div className="row g-3 mb-4">
          {isAdmin && (
            <div className="col-sm-6 col-xl">
              <div className="card border shadow-none rounded-3 h-100">
                <div className="card-body p-3 p-sm-4 d-flex flex-column">
                  <span className="text-muted small mb-2">
                    Veri gönderen firma
                  </span>
                  <strong className="h3 fw-bold mb-2 text-dark">
                    {currentData.sentCompanies}
                  </strong>
                  <small className="text-muted mt-auto">
                    {currentData.sentCompaniesSubtext}
                  </small>
                </div>
              </div>
            </div>
          )}

          <div className="col-sm-6 col-xl">
            <div className="card border shadow-none rounded-3 h-100">
              <div className="card-body p-3 p-sm-4 d-flex flex-column">
                <span className="text-muted small mb-2">Toplam başvuru</span>
                <strong className="h3 fw-bold mb-2 text-dark">
                  {currentData.totalApplications}
                </strong>
                <small className="text-muted mt-auto">
                  {currentData.totalApplicationsSubtext}
                </small>
              </div>
            </div>
          </div>

          <div className="col-sm-6 col-xl">
            <div className="card border shadow-none rounded-3 h-100">
              <div className="card-body p-3 p-sm-4 d-flex flex-column">
                <span className="text-muted small mb-2">
                  Anında çözüm oranı
                </span>
                <strong className="h3 fw-bold mb-2 text-dark">
                  {currentData.instantResolutionRate}
                </strong>
                <small className="text-muted mt-auto">
                  {currentData.instantResolutionSubtext}
                </small>
              </div>
            </div>
          </div>

          <div className="col-sm-6 col-xl">
            <div className="card border shadow-none rounded-3 h-100">
              <div className="card-body p-3 p-sm-4 d-flex flex-column">
                <span className="text-muted small mb-2">
                  100 başvuru başına şikayet
                </span>
                <strong className="h3 fw-bold mb-2 text-dark">
                  {currentData.complaintsPer100}
                </strong>
                <small className="text-muted mt-auto">
                  {currentData.complaintsPer100Subtext}
                </small>
              </div>
            </div>
          </div>

          <div className="col-sm-6 col-xl">
            <div className="card border shadow-none rounded-3 h-100">
              <div className="card-body p-3 p-sm-4 d-flex flex-column">
                <span className="text-muted small mb-2">
                  Ort. kurum içi süre
                </span>
                <strong className="h3 fw-bold mb-2 text-dark">
                  {currentData.avgInternalDuration}
                </strong>
                <small className="text-muted mt-auto">
                  {currentData.avgInternalDurationSubtext}
                </small>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-3">
          <div className={isAdmin ? "col-xl-8" : "col-12"}>
            <section className="card border shadow-none rounded-3 h-100">
              <div className="card-body p-3 p-sm-4 d-flex flex-column">
                <div className="d-flex flex-column flex-lg-row align-items-lg-center justify-content-between gap-2 mb-3">
                  <h2 className="h6 fw-bold mb-0 text-dark">
                    Yıllık başvuru: anında çözülen ve birime iletilen
                  </h2>

                  <div className="d-flex flex-wrap align-items-center gap-2">
                    <select
                      aria-label="Yıl aralığı seçimi"
                      className="form-select form-select-sm"
                      style={{ width: "140px" }}
                      value={yearRange}
                      onChange={(e) => setYearRange(e.target.value)}
                    >
                      <option value="all">Tüm yıllar</option>
                      <option value="2023-2026">2023–2026</option>
                      <option value="last3">Son 3 yıl</option>
                    </select>

                    <div className="btn-group btn-group-sm" role="group">
                      <button
                        type="button"
                        className={`btn ${
                          viewMode === "count"
                            ? "btn-dark"
                            : "btn-outline-secondary bg-white text-dark"
                        }`}
                        onClick={() => setViewMode("count")}
                      >
                        Adet
                      </button>
                      <button
                        type="button"
                        className={`btn ${
                          viewMode === "share"
                            ? "btn-dark"
                            : "btn-outline-secondary bg-white text-dark"
                        }`}
                        onClick={() => setViewMode("share")}
                      >
                        Oran (%)
                      </button>
                    </div>
                  </div>
                </div>

                <div className="d-flex flex-wrap gap-2 mb-3">
                  <button
                    type="button"
                    className={`btn btn-sm py-1 px-2 ${
                      seriesFilter === "all"
                        ? "btn-primary"
                        : "btn-outline-secondary bg-white text-dark"
                    }`}
                    onClick={() => setSeriesFilter("all")}
                  >
                    Tümü
                  </button>
                  <button
                    type="button"
                    className={`btn btn-sm py-1 px-2 d-inline-flex align-items-center gap-2 ${
                      seriesFilter === "resolved"
                        ? "btn-success"
                        : "btn-outline-secondary bg-white text-dark"
                    }`}
                    onClick={() =>
                      setSeriesFilter((prev) =>
                        prev === "resolved" ? "all" : "resolved",
                      )
                    }
                  >
                    <span
                      className="rounded-circle d-inline-block"
                      style={{
                        width: "8px",
                        height: "8px",
                        backgroundColor: "#097953",
                      }}
                    />
                    <span>Anında çözüm</span>
                  </button>
                  <button
                    type="button"
                    className={`btn btn-sm py-1 px-2 d-inline-flex align-items-center gap-2 ${
                      seriesFilter === "forwarded"
                        ? "btn-warning text-dark"
                        : "btn-outline-secondary bg-white text-dark"
                    }`}
                    onClick={() =>
                      setSeriesFilter((prev) =>
                        prev === "forwarded" ? "all" : "forwarded",
                      )
                    }
                  >
                    <span
                      className="rounded-circle d-inline-block"
                      style={{
                        width: "8px",
                        height: "8px",
                        backgroundColor: "#b55309",
                      }}
                    />
                    <span>Birime iletilen</span>
                  </button>
                </div>

                {activeYearItem && (
                  <div className="bg-light border rounded-3 px-3 py-2 mb-3 small d-flex flex-wrap justify-content-between align-items-center gap-2">
                    <span className="fw-semibold text-dark">
                      {activeYearItem.year} yılı detayı
                    </span>
                    <div className="d-flex flex-wrap align-items-center gap-3">
                      <span className="text-muted">
                        Toplam:{" "}
                        <strong className="text-dark">
                          {formatNumberTr(
                            activeYearItem.resolved + activeYearItem.forwarded,
                          )}
                        </strong>
                      </span>
                      <span
                        className="d-inline-flex align-items-center gap-1 fw-semibold"
                        style={{ color: "#097953" }}
                      >
                        <span
                          className="rounded-circle d-inline-block"
                          style={{
                            width: "8px",
                            height: "8px",
                            backgroundColor: "#097953",
                          }}
                        />
                        <span>
                          Anında çözüm:{" "}
                          {formatNumberTr(activeYearItem.resolved)} (%
                          {Math.round(
                            (activeYearItem.resolved /
                              (activeYearItem.resolved +
                                activeYearItem.forwarded)) *
                              100,
                          )}
                          )
                        </span>
                      </span>
                      <span
                        className="d-inline-flex align-items-center gap-1 fw-semibold"
                        style={{ color: "#b55309" }}
                      >
                        <span
                          className="rounded-circle d-inline-block"
                          style={{
                            width: "8px",
                            height: "8px",
                            backgroundColor: "#b55309",
                          }}
                        />
                        <span>
                          Birime iletilen:{" "}
                          {formatNumberTr(activeYearItem.forwarded)} (%
                          {100 -
                            Math.round(
                              (activeYearItem.resolved /
                                (activeYearItem.resolved +
                                  activeYearItem.forwarded)) *
                                100,
                            )}
                          )
                        </span>
                      </span>
                      {isAdmin && (
                        <Link
                          to={`/uploaded-documents?year=${activeYearItem.year}`}
                          className="btn btn-outline-secondary bg-white text-dark btn-sm py-1 px-2 fw-semibold d-inline-flex align-items-center gap-2"
                        >
                          <FolderCheck size={13} aria-hidden="true" />
                          <span>{activeYearItem.year} belgeleri</span>
                        </Link>
                      )}
                    </div>
                  </div>
                )}

                <div
                  className="d-flex align-items-end justify-content-between gap-2 gap-sm-3 pt-4 pb-2 flex-grow-1"
                  style={{ minHeight: "230px" }}
                >
                  {filteredChart.map((item) => {
                    const total = item.resolved + item.forwarded;
                    const resolvedSharePct = Math.round(
                      (item.resolved / total) * 100,
                    );
                    const forwardedSharePct = 100 - resolvedSharePct;
                    const isSelectedYear = activeYearItem?.year === item.year;

                    const activeValue = getActiveValue(item);
                    const totalHeightPct =
                      viewMode === "share"
                        ? 100
                        : Math.max(
                            12,
                            Math.round((activeValue / maxActiveValue) * 100),
                          );

                    const topLabel =
                      viewMode === "share"
                        ? seriesFilter === "forwarded"
                          ? `%${forwardedSharePct}`
                          : `%${resolvedSharePct}`
                        : formatNumberTr(activeValue);

                    const showForwarded = seriesFilter !== "resolved";
                    const showResolved = seriesFilter !== "forwarded";

                    const forwardedHeightStyle =
                      viewMode === "share"
                        ? `${forwardedSharePct}%`
                        : showForwarded && showResolved
                          ? `${forwardedSharePct}%`
                          : "100%";

                    const resolvedHeightStyle =
                      viewMode === "share"
                        ? `${resolvedSharePct}%`
                        : showForwarded && showResolved
                          ? `${resolvedSharePct}%`
                          : "100%";

                    return (
                      <button
                        key={item.year}
                        type="button"
                        onClick={() => setSelectedYear(item.year)}
                        className={`btn btn-link p-0 text-decoration-none d-flex flex-column align-items-center flex-fill h-100 justify-content-end rounded-2 ${
                          isSelectedYear ? "bg-light" : ""
                        }`}
                      >
                        <span className="text-muted small mb-1">
                          {topLabel}
                        </span>
                        <div
                          className="w-100 d-flex flex-column overflow-hidden rounded-1"
                          style={{
                            maxWidth: "56px",
                            height: `${totalHeightPct}%`,
                            minHeight: "28px",
                          }}
                        >
                          {showForwarded && (
                            <div
                              style={{
                                height: forwardedHeightStyle,
                                backgroundColor: "#b55309",
                              }}
                            />
                          )}
                          {showResolved && (
                            <div
                              style={{
                                height: resolvedHeightStyle,
                                backgroundColor: "#097953",
                              }}
                            />
                          )}
                        </div>
                        <span
                          className={`small mt-2 ${
                            isSelectedYear
                              ? "fw-bold text-dark"
                              : "text-muted fw-normal"
                          }`}
                        >
                          {item.year}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <p className="text-muted small mt-3 mb-0">
                  Bir yıla tıklayarak detayını inceleyebilirsiniz. Yeşil: anında
                  çözüm · Turuncu: birime iletilen
                </p>
              </div>
            </section>
          </div>

          {isAdmin && (
            <div className="col-xl-4">
              <section className="card border shadow-none rounded-3 h-100">
                <div className="card-body p-3 p-sm-4 d-flex flex-column">
                  <h2 className="h6 fw-bold mb-4 text-dark">Veri durumu</h2>

                  <div className="d-flex justify-content-between align-items-center py-2 border-bottom small">
                    <span className="text-dark">Yüklendi</span>
                    <span className="badge rounded-pill px-3 py-2 fw-semibold doc-badge-uploaded">
                      {currentData.statusCounts.uploaded}
                    </span>
                  </div>

                  <div className="d-flex justify-content-between align-items-center py-2 border-bottom small">
                    <span className="text-dark">Uyarılı yükleme</span>
                    <span className="badge rounded-pill px-3 py-2 fw-semibold doc-badge-warning">
                      {currentData.statusCounts.warning}
                    </span>
                  </div>

                  <div className="d-flex justify-content-between align-items-center py-2 border-bottom small mb-3">
                    <span className="text-dark">Bekleyen firma</span>
                    <span className="badge rounded-pill px-3 py-2 fw-semibold doc-badge-waiting">
                      {currentData.statusCounts.waiting}
                    </span>
                  </div>

                  <p className="text-muted small mb-0 mt-auto">
                    Analiz yalnızca yüklenen belgelerden hesaplanır; yüklemeyen
                    firmalar toplamı etkiler ve panelde uyarı gösterilir.
                  </p>
                </div>
              </section>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
