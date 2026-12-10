import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout";
import {
  historicalYears,
  months2026,
  nextSteps,
  summaryCards,
} from "../data/uploadCalendarData";

const MONTH_QUERY_MAP = {
  ocak: "2026-01",
  subat: "2026-02",
  mart: "2026-03",
  nisan: "2026-04",
  mayis: "2026-05",
  haziran: "2026-06",
  temmuz: "2026-07",
  agustos: "2026-08",
  eylul: "2026-09",
  ekim: "2026-10",
  kasim: "2026-11",
  aralik: "2026-12",
};

export default function UploadCalendarPage() {
  const [selectedMonthId, setSelectedMonthId] = useState(
    months2026[0]?.id || "ocak",
  );

  const selectedMonth = useMemo(
    () =>
      months2026.find((item) => item.id === selectedMonthId) || months2026[0],
    [selectedMonthId],
  );

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case "uploaded":
        return "doc-badge-uploaded";
      case "warning":
        return "doc-badge-warning";
      default:
        return "doc-badge-waiting";
    }
  };

  const getWeekBoxClass = (weekStatus) => {
    switch (weekStatus) {
      case "filled":
        return "bg-success text-white";
      case "warning":
        return "bg-warning text-dark";
      case "open":
        return "bg-primary-subtle text-primary border border-primary-subtle";
      default:
        return "bg-light text-muted border";
    }
  };

  const toMonthQuery = (monthId) => MONTH_QUERY_MAP[monthId] || "2026-10";

  return (
    <DashboardLayout activePage="upload-calendar">
      <div className="container-fluid px-4 py-4">
        <header className="mb-4">
          <h1 className="h4 fw-bold mb-1 text-dark">Yükleme takvimi</h1>
          <p className="text-muted small mb-0">
            2026 aylık veri giriş durumlarını inceleyin ve haftalık veri
            girişine geçin
          </p>
        </header>

        <div className="row g-3 mb-4">
          {summaryCards.map((card) => (
            <div className="col-sm-6 col-xl-3" key={card.label}>
              <div className="card border shadow-none rounded-3 h-100">
                <div className="card-body p-3 p-sm-4 d-flex flex-column">
                  <span className="text-muted small mb-2">{card.label}</span>
                  <strong className="h3 fw-bold mb-2 text-dark">
                    {card.value}
                  </strong>
                  <small className="text-muted mt-auto">{card.subtext}</small>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="row g-3 mb-4">
          {months2026.map((month) => {
            const isSelected = month.id === selectedMonth?.id;
            const filledCount = month.weeks.filter(
              (w) => w === "filled" || w === "warning",
            ).length;

            return (
              <div className="col-sm-6 col-lg-4 col-xl-3" key={month.id}>
                <div
                  className={`card border shadow-none rounded-3 h-100 ${
                    isSelected ? "border-primary" : ""
                  }`}
                >
                  <div className="card-body p-3 p-sm-4 d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-start gap-2 mb-3">
                      <div>
                        <h2 className="h6 fw-bold mb-1 text-dark">
                          {month.name}
                        </h2>
                        <div className="text-muted small">
                          {filledCount} / {month.weeks.length} hafta
                        </div>
                      </div>
                      <span
                        className={`badge rounded-pill px-3 py-2 fw-semibold ${getStatusBadgeClass(
                          month.status,
                        )}`}
                      >
                        {month.badgeText}
                      </span>
                    </div>

                    <div className="d-flex gap-1 mb-3">
                      {month.weeks.map((weekStatus, idx) => (
                        <span
                          key={`${month.id}-w-${idx}`}
                          className={`flex-fill text-center rounded-1 py-1 small fw-semibold ${getWeekBoxClass(
                            weekStatus,
                          )}`}
                        >
                          {idx + 1}
                        </span>
                      ))}
                    </div>

                    <div className="d-flex flex-wrap gap-2 mt-auto">
                      <button
                        type="button"
                        className="btn btn-outline-secondary bg-white text-dark btn-sm fw-semibold px-3 py-2"
                        onClick={() => setSelectedMonthId(month.id)}
                      >
                        Seç
                      </button>
                      {month.status !== "locked" && (
                        <Link
                          to={`/weekly-entry?month=${toMonthQuery(month.id)}`}
                          className="btn btn-primary btn-sm fw-semibold px-3 py-2"
                        >
                          Veri gir
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <section className="card border shadow-none rounded-3 mb-4">
          <div className="card-body p-3 p-sm-4">
            <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2 mb-3">
              <div>
                <h2 className="h6 fw-bold mb-1 text-dark">Sıradaki adımlar</h2>
                <p className="text-muted small mb-0">
                  Seçili ay: {selectedMonth?.name} 2026
                </p>
              </div>
              <Link
                to={`/weekly-entry?month=${toMonthQuery(selectedMonth?.id)}`}
                className="btn btn-primary btn-sm fw-semibold px-3 py-2 align-self-start align-self-sm-auto"
              >
                Veri gir
              </Link>
            </div>

            <div className="list-group list-group-flush small">
              {nextSteps.map((step) => (
                <div
                  key={step.id}
                  className="list-group-item px-0 py-3 d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-2"
                >
                  <div className="fw-semibold text-dark">{step.text}</div>
                  {step.actionType === "badge" ? (
                    <span className="badge rounded-pill px-3 py-2 fw-semibold doc-badge-uploaded align-self-start align-self-md-auto">
                      {step.actionLabel}
                    </span>
                  ) : (
                    <Link
                      to={`/weekly-entry?month=${toMonthQuery(step.monthId)}`}
                      className="btn btn-outline-secondary bg-white text-dark btn-sm fw-semibold px-3 py-2 align-self-start align-self-md-auto"
                    >
                      {step.actionLabel}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="card border shadow-none rounded-3">
          <div className="card-body p-3 p-sm-4">
            <h2 className="h6 fw-bold mb-2 text-dark">Geçmiş yıllar</h2>
            <div className="d-flex flex-wrap gap-2">
              {historicalYears.map((year) => (
                <span
                  key={year}
                  className="badge bg-light text-dark border px-3 py-2 fw-semibold"
                >
                  {year}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
