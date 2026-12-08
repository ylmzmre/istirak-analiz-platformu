import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Calendar3, FileEarmarkExcel } from "react-bootstrap-icons";
import DashboardLayout from "../components/DashboardLayout";
import {
  historicalYears,
  months2026,
  nextSteps,
  summaryCards,
} from "../data/uploadCalendarData";
import "../assets/css/UploadCalendarPage.css";

export default function UploadCalendarPage() {
  const navigate = useNavigate();
  const [selectedMonth, setSelectedMonth] = useState("mayis");

  const goToWeeklyEntry = (monthId) => {
    const targetMonth = monthId || selectedMonth;
    navigate(`/weekly-entry?month=${encodeURIComponent(targetMonth)}`);
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case "uploaded":
        return "calendar-pill-success";
      case "warning":
        return "calendar-pill-warning";
      default:
        return "calendar-pill-muted";
    }
  };

  return (
    <DashboardLayout activePage="upload-calendar">
      <div className="container-fluid px-4 py-4 upload-calendar-page">
        <header className="d-flex flex-column flex-md-row align-items-md-start justify-content-between gap-3 mb-4">
          <div>
            <h1 className="h4 fw-bold mb-1">Yükleme takvimi · 2026</h1>
            <p className="text-muted small mb-0">
              Hangi dönemlerin yüklendiği ve hangisinde veri notu olduğu
            </p>
          </div>
          <div className="d-flex flex-wrap gap-2">
            <Link
              to="/excel-upload"
              className="btn btn-outline-secondary bg-white text-dark btn-sm fw-semibold px-3 py-2 d-inline-flex align-items-center gap-2"
            >
              <FileEarmarkExcel size={15} aria-hidden="true" />
              <span>Excel&apos;den yükle</span>
            </Link>
            <button
              type="button"
              className="btn btn-primary btn-sm fw-semibold px-3 py-2 d-inline-flex align-items-center gap-2"
              onClick={() => goToWeeklyEntry(selectedMonth)}
            >
              <Calendar3 size={15} aria-hidden="true" />
              <span>Haftalık giriş</span>
            </button>
          </div>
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

        <section className="card border shadow-none rounded-3 mb-4">
          <div className="card-body p-3 p-sm-4">
            <h2 className="h6 fw-bold mb-3">2026 dönemleri</h2>

            <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-xl-6 g-3 mb-3">
              {months2026.map((month) => {
                const isSelected = selectedMonth === month.id;
                const isLocked = month.status === "locked";

                return (
                  <div className="col" key={month.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedMonth(month.id)}
                      className={`card w-100 text-start rounded-3 p-3 calendar-month-card ${
                        isSelected
                          ? "border-primary border-2 shadow-sm"
                          : "border"
                      } ${isLocked ? "bg-light" : "bg-white"}`}
                    >
                      <span className="fw-bold small text-dark mb-2 d-block">
                        {month.name}
                      </span>

                      <div
                        className="d-flex align-items-center gap-1 mb-3"
                        aria-label={`${month.name} haftalık durumları`}
                      >
                        {month.weeks.map((weekStatus, idx) => (
                          <span
                            key={`${month.id}-w-${idx}`}
                            className={`calendar-week-box week-${weekStatus}`}
                          />
                        ))}
                      </div>

                      <span
                        className={`badge rounded-pill w-100 py-2 fw-semibold ${getStatusBadgeClass(
                          month.status,
                        )}`}
                      >
                        {month.badgeText}
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>

            <p className="text-muted small mb-0">
              Kare = hafta: yeşil dolu, turuncu uyarılı, boş çerçeve bekliyor.
              Durumlar örnek senaryodur; uyarılar Excel verisindeki 22. (4
              başvuru) ve 32. hafta (76 başvuru) sapmalarından üretildi.
            </p>
          </div>
        </section>

        <div className="row g-3">
          <div className="col-lg-6">
            <section className="card border shadow-none rounded-3 h-100">
              <div className="card-body p-3 p-sm-4">
                <h2 className="h6 fw-bold mb-3">Sıradaki adımlar</h2>
                <ul className="list-group list-group-flush">
                  {nextSteps.map((step, index) => (
                    <li
                      key={step.id}
                      className={`list-group-item px-0 py-3 d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2 small ${
                        index === nextSteps.length - 1
                          ? "border-bottom-0 pb-0"
                          : ""
                      }`}
                    >
                      <span className="text-dark">{step.text}</span>

                      {step.actionType === "button" ? (
                        <button
                          type="button"
                          className="btn btn-outline-secondary btn-sm fw-semibold text-dark px-3 flex-shrink-0"
                          onClick={() => goToWeeklyEntry(step.monthId)}
                        >
                          {step.actionLabel}
                        </button>
                      ) : (
                        <span className="badge rounded-pill px-3 py-2 fw-semibold calendar-pill-success flex-shrink-0">
                          {step.actionLabel}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

          <div className="col-lg-6">
            <section className="card border shadow-none rounded-3 h-100">
              <div className="card-body p-3 p-sm-4">
                <h2 className="h6 fw-bold mb-2">2019–2025</h2>
                <p className="text-muted small mb-3">
                  Bu yıllar yıllık toplam olarak girilir; ay kırılımı yoktur.
                </p>
                <div className="d-flex flex-wrap gap-2">
                  {historicalYears.map((year) => (
                    <span
                      key={year}
                      className="badge rounded-pill px-3 py-2 fw-semibold calendar-pill-success"
                    >
                      {year}
                    </span>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
