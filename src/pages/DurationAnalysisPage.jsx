import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout";
import {
  durationAnalysisByCompany,
  durationCompanyOptions,
  durationPeriodOptions,
} from "../data/durationAnalysisData";

export default function DurationAnalysisPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCompany = searchParams.get("company") || "isbak";
  const initialPeriod = searchParams.get("period") || "2019-2026";

  const [selectedCompany, setSelectedCompany] = useState(initialCompany);
  const [selectedPeriod, setSelectedPeriod] = useState(initialPeriod);
  const [selectedYear, setSelectedYear] = useState("2025");

  const companyEntry = useMemo(
    () =>
      durationAnalysisByCompany[selectedCompany] ||
      durationAnalysisByCompany.isbak,
    [selectedCompany],
  );

  const periodEntry = useMemo(
    () =>
      companyEntry.periods[selectedPeriod] || companyEntry.periods["2019-2026"],
    [companyEntry, selectedPeriod],
  );

  const activeYearItem = useMemo(
    () =>
      periodEntry.yearlySeries.find((item) => item.year === selectedYear) ||
      periodEntry.yearlySeries[periodEntry.yearlySeries.length - 1] ||
      null,
    [periodEntry.yearlySeries, selectedYear],
  );

  const maxYearlyDays = useMemo(
    () => Math.max(1, ...periodEntry.yearlySeries.map((item) => item.days)),
    [periodEntry.yearlySeries],
  );

  const maxBenchmarkDays = useMemo(
    () =>
      Math.max(
        companyEntry.targetDays || 15,
        ...periodEntry.companyBenchmarks.map((item) => item.days),
      ),
    [periodEntry.companyBenchmarks, companyEntry.targetDays],
  );

  const handleCompanyChange = (nextKey) => {
    setSelectedCompany(nextKey);
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("company", nextKey);
      return next;
    });
  };

  const handlePeriodChange = (nextPeriod) => {
    setSelectedPeriod(nextPeriod);
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("period", nextPeriod);
      return next;
    });
  };

  return (
    <DashboardLayout activePage="duration-analysis">
      <div className="container-fluid px-4 py-4">
        <header className="d-flex flex-column flex-sm-row align-items-sm-start justify-content-between gap-3 mb-4">
          <div>
            <h1 className="h4 fw-bold mb-1 text-dark">Süre analizi</h1>
            <p className="text-muted small mb-0">
              Kurum içi çözüm süresinin yıllara ve firmalara göre seyri
            </p>
          </div>
          <Link
            to={`/action-tracking?company=${selectedCompany}&period=${selectedPeriod}`}
            className="btn btn-outline-secondary bg-white text-dark btn-sm fw-semibold px-3 py-2 align-self-start"
          >
            Aksiyon takibine git
          </Link>
        </header>

        <section className="card border shadow-none rounded-3 mb-4">
          <div className="card-body p-3 p-sm-4">
            <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3">
              <div className="d-flex flex-wrap gap-3">
                <div>
                  <label
                    htmlFor="durationCompanySelect"
                    className="form-label small text-muted mb-1"
                  >
                    Firma
                  </label>
                  <select
                    id="durationCompanySelect"
                    className="form-select form-select-sm"
                    style={{ width: "190px" }}
                    value={selectedCompany}
                    onChange={(e) => handleCompanyChange(e.target.value)}
                  >
                    {durationCompanyOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="durationPeriodSelect"
                    className="form-label small text-muted mb-1"
                  >
                    Dönem
                  </label>
                  <select
                    id="durationPeriodSelect"
                    className="form-select form-select-sm"
                    style={{ width: "145px" }}
                    value={selectedPeriod}
                    onChange={(e) => handlePeriodChange(e.target.value)}
                  >
                    {durationPeriodOptions.map((opt) => (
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

        <div className="row g-3 align-items-stretch">
          <div className="col-xl-7">
            <section className="card border shadow-none rounded-3 h-100">
              <div className="card-body p-3 p-sm-4 d-flex flex-column">
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
                  <h2 className="h6 fw-bold mb-0 text-dark">
                    {companyEntry.shortName} kurum içi süre (gün)
                  </h2>
                  {activeYearItem && (
                    <span className="small text-muted">
                      Seçili yıl:{" "}
                      <strong className="text-dark">
                        {activeYearItem.year}
                      </strong>{" "}
                      (
                      <strong
                        style={{
                          color:
                            activeYearItem.status === "alert"
                              ? "#b91c1c"
                              : "#0d6efd",
                        }}
                      >
                        {activeYearItem.label} gün
                      </strong>
                      )
                    </span>
                  )}
                </div>

                <div
                  className="d-flex align-items-end justify-content-between gap-2 gap-sm-3 pt-4 pb-2 flex-grow-1"
                  style={{ minHeight: "260px" }}
                >
                  {periodEntry.yearlySeries.map((item) => {
                    const heightPct = Math.max(
                      10,
                      Math.round((item.days / maxYearlyDays) * 100),
                    );
                    const isAlert = item.status === "alert";
                    const isSelected = activeYearItem?.year === item.year;

                    return (
                      <button
                        key={item.year}
                        type="button"
                        onClick={() => setSelectedYear(item.year)}
                        className={`btn btn-link p-0 text-decoration-none d-flex flex-column align-items-center flex-fill h-100 justify-content-end rounded-2 ${
                          isSelected ? "bg-light" : ""
                        }`}
                      >
                        <span
                          className={`small mb-1 ${
                            isAlert ? "fw-semibold text-dark" : "text-muted"
                          }`}
                        >
                          {item.label}
                        </span>
                        <div
                          className="w-100 rounded-1"
                          style={{
                            maxWidth: "64px",
                            height: `${heightPct}%`,
                            minHeight: "14px",
                            backgroundColor: isAlert ? "#b91c1c" : "#0d6efd",
                          }}
                        />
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

                <p className="text-muted small mt-3 mb-0">
                  {periodEntry.chartFootnote}
                </p>
              </div>
            </section>
          </div>

          <div className="col-xl-5">
            <div className="d-flex flex-column gap-3 h-100">
              <section className="card border shadow-none rounded-3">
                <div className="card-body p-3 p-sm-4">
                  <h2 className="h6 fw-bold mb-4 text-dark">
                    Firmalara göre süre · hedef {companyEntry.targetDays} gün
                    (örnek)
                  </h2>

                  <div className="d-flex flex-column gap-3 small">
                    {periodEntry.companyBenchmarks.map((bench) => {
                      const fillPct = Math.min(
                        100,
                        Math.max(
                          12,
                          Math.round((bench.days / maxBenchmarkDays) * 100),
                        ),
                      );

                      return (
                        <div
                          key={bench.id}
                          className="row align-items-center g-2"
                        >
                          <div className="col-5 col-sm-4 text-dark text-truncate">
                            {bench.company}
                          </div>
                          <div className="col-4 col-sm-5">
                            <div
                              className="w-100 rounded-pill overflow-hidden"
                              style={{
                                height: "10px",
                                backgroundColor: "#e5e7eb",
                              }}
                            >
                              <div
                                className="h-100 rounded-pill"
                                style={{
                                  width: `${fillPct}%`,
                                  backgroundColor: bench.withinTarget
                                    ? "#097953"
                                    : "#b91c1c",
                                }}
                              />
                            </div>
                          </div>
                          <div className="col-3 text-end text-dark fw-bold text-nowrap">
                            {bench.label}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>

              <section className="card border shadow-none rounded-3 flex-grow-1">
                <div className="card-body p-3 p-sm-4 d-flex flex-column">
                  <h2 className="h6 fw-bold mb-3 text-dark">
                    Öncelikli aksiyonlar
                  </h2>

                  <div className="d-flex flex-column small mb-3">
                    {periodEntry.priorityActions.map((act, index) => (
                      <div
                        key={act.id}
                        className={`d-flex justify-content-between align-items-center gap-2 py-3 ${
                          index < periodEntry.priorityActions.length - 1
                            ? "border-bottom"
                            : ""
                        }`}
                      >
                        <span className="text-dark">{act.title}</span>
                        <span className="fw-bold text-dark text-end">
                          {act.badge}
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className="text-muted small mb-0 mt-auto">
                    {periodEntry.actionsNote}
                  </p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
