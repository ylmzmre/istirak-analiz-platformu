import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout";
import {
  companyDetailOptions,
  companyDetailPeriods,
  getCompanyDetailEntry,
} from "../data/companyDetailData";
import "../assets/css/UploadedDocumentsPage.css";

function formatNumberTr(value) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return "-";
  }
  return new Intl.NumberFormat("tr-TR").format(value);
}

export default function CompanyDetailPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCompany = searchParams.get("company") || "isbak";

  const [selectedCompany, setSelectedCompany] = useState(initialCompany);
  const [selectedPeriod, setSelectedPeriod] = useState("2019-2026");
  const [granularity, setGranularity] = useState("monthly-2026"); // "annual" | "monthly-2026" | "weekly-2026"
  const [seriesFilter, setSeriesFilter] = useState("all"); // "all" | "resolved" | "forwarded"
  const [viewMode, setViewMode] = useState("count"); // "count" | "share"
  const [selectedAnnualYear, setSelectedAnnualYear] = useState("2024");
  const [selectedMonthShort, setSelectedMonthShort] = useState("Ağu");
  const [reportNote, setReportNote] = useState("");

  const companyEntry = useMemo(
    () => getCompanyDetailEntry(selectedCompany),
    [selectedCompany],
  );

  const periodData = useMemo(
    () =>
      companyEntry.periods[selectedPeriod] || companyEntry.periods["2019-2026"],
    [companyEntry, selectedPeriod],
  );

  const activeAnnualItem = useMemo(() => {
    const list = periodData.annualSeries;
    return (
      list.find((item) => item.year === selectedAnnualYear) ||
      list[list.length - 1] ||
      null
    );
  }, [periodData.annualSeries, selectedAnnualYear]);

  const activeMonthItem = useMemo(() => {
    const populated = periodData.monthly2026.filter(
      (item) => typeof item.total === "number",
    );
    return (
      populated.find((item) => item.short === selectedMonthShort) ||
      populated[populated.length - 1] ||
      null
    );
  }, [periodData.monthly2026, selectedMonthShort]);

  const getSeriesValue = (total, resolved) => {
    const safeTotal = Number(total) || 0;
    const safeResolved = Number(resolved) || 0;
    const forwarded = Math.max(0, safeTotal - safeResolved);
    if (seriesFilter === "resolved") return safeResolved;
    if (seriesFilter === "forwarded") return forwarded;
    return safeTotal;
  };

  const maxAnnualValue = useMemo(
    () =>
      Math.max(
        1,
        ...periodData.annualSeries.map((item) =>
          getSeriesValue(item.total, item.resolved),
        ),
      ),
    [periodData.annualSeries, seriesFilter],
  );

  const maxMonthlyValue = useMemo(
    () =>
      Math.max(
        1,
        ...periodData.monthly2026.map((item) =>
          typeof item.total === "number"
            ? getSeriesValue(item.total, item.resolved)
            : 0,
        ),
      ),
    [periodData.monthly2026, seriesFilter],
  );

  const handleCompanyChange = (nextKey) => {
    setSelectedCompany(nextKey);
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("company", nextKey);
      return next;
    });
  };

  const getReliabilityBadgeClass = (variant) => {
    if (variant === "uploaded") return "doc-badge-uploaded";
    if (variant === "warning") return "doc-badge-warning";
    return "doc-badge-waiting";
  };

  const showForwarded = seriesFilter !== "resolved";
  const showResolved = seriesFilter !== "forwarded";

  return (
    <DashboardLayout activePage="company-detail">
      <div className="container-fluid px-4 py-4">
        <header className="d-flex flex-column flex-sm-row align-items-sm-start justify-content-between gap-3 mb-4">
          <div>
            <h1 className="h4 fw-bold mb-1 text-dark">Firma detayı</h1>
            <p className="text-muted small mb-0">
              Seçili firmanın yıllık ve 2026 aylık performansı
            </p>
          </div>
          <button
            type="button"
            className="btn btn-outline-secondary bg-white text-dark btn-sm fw-semibold px-3 py-2 align-self-start"
            onClick={() =>
              setReportNote(
                `${companyEntry.name} (${selectedPeriod}) rapor görünümü hazırlandı.`,
              )
            }
          >
            Raporu aç
          </button>
        </header>

        {reportNote && (
          <div
            className="alert alert-info py-2 small d-flex justify-content-between align-items-center mb-4"
            role="status"
          >
            <span>{reportNote}</span>
            <button
              type="button"
              className="btn-close btn-sm"
              aria-label="Kapat"
              onClick={() => setReportNote("")}
            />
          </div>
        )}

        <section className="card border shadow-none rounded-3 mb-4">
          <div className="card-body p-3 p-sm-4">
            <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3">
              <div className="d-flex flex-wrap gap-3">
                <div>
                  <label
                    htmlFor="detailCompanySelect"
                    className="form-label small text-muted mb-1"
                  >
                    Firma
                  </label>
                  <select
                    id="detailCompanySelect"
                    className="form-select form-select-sm"
                    style={{ width: "190px" }}
                    value={selectedCompany}
                    onChange={(e) => handleCompanyChange(e.target.value)}
                  >
                    {companyDetailOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="detailPeriodSelect"
                    className="form-label small text-muted mb-1"
                  >
                    Dönem
                  </label>
                  <select
                    id="detailPeriodSelect"
                    className="form-select form-select-sm"
                    style={{ width: "145px" }}
                    value={selectedPeriod}
                    onChange={(e) => setSelectedPeriod(e.target.value)}
                  >
                    {companyDetailPeriods.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="text-muted small">
                Kaynak belge: {companyEntry.sourceFile}
              </div>
            </div>
          </div>
        </section>

        <div className="d-flex flex-column flex-lg-row align-items-lg-center justify-content-between gap-3 mb-4">
          <div className="d-flex flex-wrap gap-2">
            <button
              type="button"
              className={`btn btn-sm fw-semibold px-3 py-2 ${
                granularity === "annual"
                  ? "btn-primary"
                  : "btn-outline-secondary bg-white text-dark"
              }`}
              onClick={() => setGranularity("annual")}
            >
              Yıllık
            </button>
            <button
              type="button"
              className={`btn btn-sm fw-semibold px-3 py-2 ${
                granularity === "monthly-2026"
                  ? "btn-primary"
                  : "btn-outline-secondary bg-white text-dark"
              }`}
              onClick={() => setGranularity("monthly-2026")}
            >
              Aylık · 2026
            </button>
            <button
              type="button"
              className={`btn btn-sm fw-semibold px-3 py-2 ${
                granularity === "weekly-2026"
                  ? "btn-primary"
                  : "btn-outline-secondary bg-white text-dark"
              }`}
              onClick={() => setGranularity("weekly-2026")}
            >
              Haftalık · 2026
            </button>
          </div>

          <div className="d-flex flex-wrap align-items-center gap-2">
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

        <div className="row g-3 mb-4">
          <div className="col-sm-6 col-xl-3">
            <div className="card border shadow-none rounded-3 h-100">
              <div className="card-body p-3 p-sm-4 d-flex flex-column">
                <span className="text-muted small mb-2">Toplam başvuru</span>
                <strong className="h3 fw-bold mb-2 text-dark">
                  {periodData.kpis.totalApplications.value}
                </strong>
                <small className="text-muted mt-auto">
                  {periodData.kpis.totalApplications.subtext}
                </small>
              </div>
            </div>
          </div>

          <div className="col-sm-6 col-xl-3">
            <div className="card border shadow-none rounded-3 h-100">
              <div className="card-body p-3 p-sm-4 d-flex flex-column">
                <span className="text-muted small mb-2">
                  Anında çözüm oranı
                </span>
                <strong className="h3 fw-bold mb-2 text-dark">
                  {periodData.kpis.instantResolutionRate.value}
                </strong>
                <small className="text-muted mt-auto">
                  {periodData.kpis.instantResolutionRate.subtext}
                </small>
              </div>
            </div>
          </div>

          <div className="col-sm-6 col-xl-3">
            <div className="card border shadow-none rounded-3 h-100">
              <div className="card-body p-3 p-sm-4 d-flex flex-column">
                <span className="text-muted small mb-2">Şikayet</span>
                <strong className="h3 fw-bold mb-2 text-dark">
                  {periodData.kpis.complaints.value}
                </strong>
                <small className="text-muted mt-auto">
                  {periodData.kpis.complaints.subtext}
                </small>
              </div>
            </div>
          </div>

          <div className="col-sm-6 col-xl-3">
            <div className="card border shadow-none rounded-3 h-100">
              <div className="card-body p-3 p-sm-4 d-flex flex-column">
                <span className="text-muted small mb-2">
                  Ort. kurum içi süre
                </span>
                <strong className="h3 fw-bold mb-2 text-dark">
                  {periodData.kpis.avgInternalDuration.value}
                </strong>
                <small className="text-muted mt-auto">
                  {periodData.kpis.avgInternalDuration.subtext}
                </small>
              </div>
            </div>
          </div>
        </div>

        <section className="card border shadow-none rounded-3 mb-4">
          <div className="card-body p-3 p-sm-4">
            <h2 className="h6 fw-bold mb-3 text-dark">{periodData.headline}</h2>

            {activeAnnualItem && (
              <div className="bg-light border rounded-3 px-3 py-2 mb-3 small d-flex flex-wrap justify-content-between align-items-center gap-2">
                <span className="fw-semibold text-dark">
                  {activeAnnualItem.year} yılı detayı
                </span>
                <div className="d-flex flex-wrap align-items-center gap-3">
                  <span className="text-muted">
                    Toplam:{" "}
                    <strong className="text-dark">
                      {formatNumberTr(activeAnnualItem.total)}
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
                      Anında çözüm: {formatNumberTr(activeAnnualItem.resolved)}{" "}
                      (%
                      {Math.round(
                        (activeAnnualItem.resolved /
                          Math.max(1, activeAnnualItem.total)) *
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
                      {formatNumberTr(
                        Math.max(
                          0,
                          activeAnnualItem.total - activeAnnualItem.resolved,
                        ),
                      )}{" "}
                      (%
                      {100 -
                        Math.round(
                          (activeAnnualItem.resolved /
                            Math.max(1, activeAnnualItem.total)) *
                            100,
                        )}
                      )
                    </span>
                  </span>
                </div>
              </div>
            )}

            <div
              className="d-flex align-items-end justify-content-between gap-2 gap-sm-3 pt-4 pb-2"
              style={{ height: "230px" }}
            >
              {periodData.annualSeries.map((item) => {
                const forwarded = Math.max(0, item.total - item.resolved);
                const resolvedPct = Math.round(
                  (item.resolved / Math.max(1, item.total)) * 100,
                );
                const forwardedPct = 100 - resolvedPct;
                const activeValue = getSeriesValue(item.total, item.resolved);
                const isSelected = activeAnnualItem?.year === item.year;

                const heightPct =
                  viewMode === "share"
                    ? 100
                    : Math.max(
                        14,
                        Math.round((activeValue / maxAnnualValue) * 100),
                      );

                const topLabel =
                  viewMode === "share"
                    ? seriesFilter === "forwarded"
                      ? `%${forwardedPct}`
                      : `%${resolvedPct}`
                    : formatNumberTr(activeValue);

                const forwardedHeightStyle =
                  viewMode === "share" || (showForwarded && showResolved)
                    ? `${forwardedPct}%`
                    : "100%";
                const resolvedHeightStyle =
                  viewMode === "share" || (showForwarded && showResolved)
                    ? `${resolvedPct}%`
                    : "100%";

                return (
                  <button
                    key={item.year}
                    type="button"
                    onClick={() => setSelectedAnnualYear(item.year)}
                    className={`btn btn-link p-0 text-decoration-none d-flex flex-column align-items-center flex-fill h-100 justify-content-end rounded-2 ${
                      isSelected ? "bg-light" : ""
                    }`}
                  >
                    <span className="text-muted small mb-1">{topLabel}</span>
                    <div
                      className="w-100 d-flex flex-column overflow-hidden rounded-1"
                      style={{
                        maxWidth: "72px",
                        height: `${heightPct}%`,
                        minHeight: "28px",
                      }}
                    >
                      {showForwarded && forwarded > 0 && (
                        <div
                          style={{
                            height: forwardedHeightStyle,
                            backgroundColor: "#b55309",
                          }}
                        />
                      )}
                      {showResolved && item.resolved > 0 && (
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
                        isSelected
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

            <div className="mt-3 pt-2 border-top d-flex flex-column gap-2 small">
              <div className="d-flex flex-wrap align-items-center gap-3 text-muted">
                <span className="d-inline-flex align-items-center gap-1">
                  <span
                    className="rounded-circle d-inline-block"
                    style={{
                      width: "8px",
                      height: "8px",
                      backgroundColor: "#097953",
                    }}
                  />
                  <span className="text-dark fw-medium">Anında çözüm</span>
                </span>
                <span className="d-inline-flex align-items-center gap-1">
                  <span
                    className="rounded-circle d-inline-block"
                    style={{
                      width: "8px",
                      height: "8px",
                      backgroundColor: "#b55309",
                    }}
                  />
                  <span className="text-dark fw-medium">Birime iletilen</span>
                </span>
              </div>

              <div className="d-flex flex-wrap align-items-center gap-1 text-muted">
                <span className="fw-semibold text-dark me-1">
                  Anında çözüm oranı:
                </span>
                {periodData.annualSeries.map((item) => (
                  <span
                    key={item.year}
                    className="badge bg-light text-dark border fw-normal px-2 py-1"
                  >
                    <strong className="fw-semibold">{item.year}</strong>{" "}
                    {item.rateText}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="row g-3 mb-4">
          <div className="col-xl-7">
            <section className="card border shadow-none rounded-3 h-100">
              <div className="card-body p-3 p-sm-4 d-flex flex-column">
                <h2 className="h6 fw-bold mb-3 text-dark">
                  2026 aylık başvuru
                </h2>

                {activeMonthItem && (
                  <div className="bg-light border rounded-3 px-3 py-2 mb-3 small d-flex flex-wrap justify-content-between align-items-center gap-2">
                    <span className="fw-semibold text-dark">
                      {activeMonthItem.month} 2026 ({activeMonthItem.weeks}{" "}
                      hafta)
                    </span>
                    <div className="d-flex flex-wrap align-items-center gap-3">
                      <span className="text-muted">
                        Toplam:{" "}
                        <strong className="text-dark">
                          {formatNumberTr(activeMonthItem.total)}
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
                          Anında: {formatNumberTr(activeMonthItem.resolved)} (
                          {activeMonthItem.rate})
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
                          {formatNumberTr(
                            Math.max(
                              0,
                              activeMonthItem.total - activeMonthItem.resolved,
                            ),
                          )}
                        </span>
                      </span>
                      <span className="text-muted">
                        Şikayet:{" "}
                        <strong className="text-dark">
                          {formatNumberTr(activeMonthItem.complaints)}
                        </strong>
                      </span>
                    </div>
                  </div>
                )}

                <div
                  className="d-flex align-items-end justify-content-between gap-1 gap-sm-2 pt-4 pb-2 flex-grow-1"
                  style={{ minHeight: "220px" }}
                >
                  {periodData.monthly2026.map((item) => {
                    const hasData = typeof item.total === "number";
                    const forwarded = hasData
                      ? Math.max(0, item.total - item.resolved)
                      : 0;
                    const resolvedPct =
                      hasData && item.total > 0
                        ? Math.round((item.resolved / item.total) * 100)
                        : 0;
                    const forwardedPct = 100 - resolvedPct;
                    const activeValue = hasData
                      ? getSeriesValue(item.total, item.resolved)
                      : 0;
                    const isSelected =
                      hasData && activeMonthItem?.short === item.short;

                    const heightPct = !hasData
                      ? 0
                      : viewMode === "share"
                        ? 100
                        : Math.max(
                            18,
                            Math.round((activeValue / maxMonthlyValue) * 100),
                          );

                    const topLabel = !hasData
                      ? "-"
                      : viewMode === "share"
                        ? seriesFilter === "forwarded"
                          ? `%${forwardedPct}`
                          : `%${resolvedPct}`
                        : formatNumberTr(activeValue);

                    const forwardedHeightStyle =
                      viewMode === "share" || (showForwarded && showResolved)
                        ? `${forwardedPct}%`
                        : "100%";
                    const resolvedHeightStyle =
                      viewMode === "share" || (showForwarded && showResolved)
                        ? `${resolvedPct}%`
                        : "100%";

                    return (
                      <button
                        key={item.short}
                        type="button"
                        disabled={!hasData}
                        onClick={() =>
                          hasData && setSelectedMonthShort(item.short)
                        }
                        className={`btn btn-link p-0 text-decoration-none d-flex flex-column align-items-center flex-fill h-100 justify-content-end rounded-2 ${
                          isSelected ? "bg-light" : ""
                        }`}
                      >
                        <span className="text-muted small mb-1">
                          {topLabel}
                        </span>
                        {hasData ? (
                          <div
                            className="w-100 d-flex flex-column overflow-hidden rounded-1"
                            style={{
                              maxWidth: "34px",
                              height: `${heightPct}%`,
                              minHeight: "26px",
                            }}
                          >
                            {showForwarded && forwarded > 0 && (
                              <div
                                style={{
                                  height: forwardedHeightStyle,
                                  backgroundColor: "#b55309",
                                }}
                              />
                            )}
                            {showResolved && item.resolved > 0 && (
                              <div
                                style={{
                                  height: resolvedHeightStyle,
                                  backgroundColor: "#097953",
                                }}
                              />
                            )}
                          </div>
                        ) : (
                          <div
                            className="w-100 rounded-1"
                            style={{ maxWidth: "34px", height: "4px" }}
                          />
                        )}
                        <span
                          className={`small mt-2 ${
                            isSelected
                              ? "fw-bold text-dark"
                              : "text-muted fw-normal"
                          }`}
                        >
                          {item.short}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <p className="text-muted small mt-3 mb-0">
                  Kasım ve Aralık verisi bekleniyor.
                </p>
              </div>
            </section>
          </div>

          <div className="col-xl-5">
            <section className="card border shadow-none rounded-3 h-100">
              <div className="card-body p-3 p-sm-4 d-flex flex-column">
                <h2 className="h6 fw-bold mb-3 text-dark">
                  Veri güvenilirliği
                </h2>

                <div className="d-flex flex-column gap-2">
                  {periodData.reliabilityItems.map((entry) => (
                    <div
                      key={entry.label}
                      className="d-flex justify-content-between align-items-center py-2 border-bottom small"
                    >
                      <span className="text-dark">{entry.label}</span>
                      <span
                        className={`badge rounded-pill px-3 py-2 fw-semibold ${getReliabilityBadgeClass(
                          entry.variant,
                        )}`}
                      >
                        {entry.badge}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </div>

        <section className="card border shadow-none rounded-3">
          <div className="card-body p-3 p-sm-4">
            <h2 className="h6 fw-bold mb-3 text-dark">2026 aylık tablo</h2>

            <div className="table-responsive">
              <table className="table align-middle mb-0 small">
                <thead>
                  <tr className="text-muted border-bottom">
                    <th scope="col" className="fw-semibold">
                      Ay
                    </th>
                    <th scope="col" className="text-end fw-semibold">
                      Hafta
                    </th>
                    <th scope="col" className="text-end fw-semibold">
                      Toplam başvuru
                    </th>
                    <th scope="col" className="text-end fw-semibold">
                      Anında çözülen
                    </th>
                    <th scope="col" className="text-end fw-semibold">
                      Anında çözüm
                    </th>
                    <th scope="col" className="text-end fw-semibold">
                      Şikayet
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {periodData.monthly2026
                    .filter((row) => typeof row.total === "number")
                    .map((row) => (
                      <tr
                        key={row.month}
                        className={
                          activeMonthItem?.short === row.short
                            ? "doc-row-selected"
                            : ""
                        }
                      >
                        <td className="text-dark">{row.month}</td>
                        <td className="text-end text-dark">{row.weeks}</td>
                        <td className="text-end text-dark">{row.total}</td>
                        <td className="text-end text-dark">{row.resolved}</td>
                        <td className="text-end text-dark">{row.rate}</td>
                        <td className="text-end text-dark">{row.complaints}</td>
                      </tr>
                    ))}
                  <tr className="border-top fw-bold text-dark">
                    <td>Toplam</td>
                    <td className="text-end">
                      {periodData.monthlyTotals.weeks}
                    </td>
                    <td className="text-end">
                      {periodData.monthlyTotals.total}
                    </td>
                    <td className="text-end">
                      {periodData.monthlyTotals.resolved}
                    </td>
                    <td className="text-end">
                      {periodData.monthlyTotals.rate}
                    </td>
                    <td className="text-end">
                      {periodData.monthlyTotals.complaints}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
