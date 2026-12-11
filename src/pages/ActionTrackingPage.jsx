import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout";
import {
  actionCompanyOptions,
  actionPeriodOptions,
  actionTrackingByCompany,
  statusOptions,
  termOptions,
} from "../data/actionTrackingData";
import "../assets/css/UploadedDocumentsPage.css";

const TERM_FILTERS = [
  { key: "all", label: "Tümü" },
  { key: "short", label: "Kısa", matchTerm: "Kısa vade" },
  { key: "medium", label: "Orta", matchTerm: "Orta vade" },
  { key: "long", label: "Uzun", matchTerm: "Uzun vade" },
];

function getPeriodEntry(companyKey, periodKey) {
  const company =
    actionTrackingByCompany[companyKey] || actionTrackingByCompany.isbak;
  return {
    company,
    period: company.periods[periodKey] || company.periods["2019-2026"],
  };
}

function cloneItems(items) {
  return items.map((item) => ({ ...item }));
}

export default function ActionTrackingPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCompany = searchParams.get("company") || "isbak";
  const initialPeriod = searchParams.get("period") || "2019-2026";

  const initialEntry = getPeriodEntry(initialCompany, initialPeriod);

  const [selectedCompany, setSelectedCompany] = useState(initialCompany);
  const [selectedPeriod, setSelectedPeriod] = useState(initialPeriod);
  const [termFilter, setTermFilter] = useState("all");
  const [rows, setRows] = useState(() => cloneItems(initialEntry.period.items));
  const [feedback, setFeedback] = useState("");

  const { company: companyEntry, period: periodEntry } = useMemo(
    () => getPeriodEntry(selectedCompany, selectedPeriod),
    [selectedCompany, selectedPeriod],
  );

  const visibleRows = useMemo(() => {
    if (termFilter === "all") return rows;
    const found = TERM_FILTERS.find((f) => f.key === termFilter);
    if (!found?.matchTerm) return rows;
    return rows.filter((row) => row.term === found.matchTerm);
  }, [rows, termFilter]);

  const metrics = useMemo(() => {
    const total = rows.length;
    const scriptGiven = rows.filter((r) => r.script === "Verildi").length;
    const completed = rows.filter((r) => r.status === "Tamamlandı").length;
    return {
      total,
      scriptGiven,
      completed,
    };
  }, [rows]);

  const handleCompanyChange = (nextKey) => {
    const nextEntry = getPeriodEntry(nextKey, selectedPeriod);
    setSelectedCompany(nextKey);
    setRows(cloneItems(nextEntry.period.items));
    setTermFilter("all");
    setFeedback("");
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("company", nextKey);
      return next;
    });
  };

  const handlePeriodChange = (nextPeriod) => {
    const nextEntry = getPeriodEntry(selectedCompany, nextPeriod);
    setSelectedPeriod(nextPeriod);
    setRows(cloneItems(nextEntry.period.items));
    setTermFilter("all");
    setFeedback("");
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("period", nextPeriod);
      return next;
    });
  };

  const handleRowChange = (id, field, value) => {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row)),
    );
  };

  const handleToggleScript = (id) => {
    setRows((prev) =>
      prev.map((row) =>
        row.id === id
          ? {
              ...row,
              script: row.script === "Verildi" ? "Verilmedi" : "Verildi",
            }
          : row,
      ),
    );
  };

  const handleSave = () => {
    setFeedback(
      `${companyEntry.name} (${selectedPeriod}) aksiyon takip kayıtları güncellendi.`,
    );
  };

  const handleExportExcel = () => {
    const headers = [
      "#",
      "Konu · alt konu",
      "Adet",
      "Script",
      "Vade",
      "Sorumlu",
      "Hedef tarih",
      "Durum",
    ];
    const csvRows = rows.map((row, idx) => [
      idx + 1,
      row.topic,
      row.count,
      row.script,
      row.term,
      row.owner || "-",
      row.targetDate || "-",
      row.status,
    ]);

    const csvContent =
      "\uFEFF" +
      [headers, ...csvRows]
        .map((line) =>
          line
            .map((cell) => `"${String(cell).replaceAll('"', '""')}"`)
            .join(";"),
        )
        .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute(
      "download",
      `aksiyon-takibi-${selectedCompany}-${selectedPeriod}.csv`,
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setFeedback(
      `${companyEntry.name} (${selectedPeriod}) aksiyon takip tablosu dışa aktarıldı.`,
    );
  };

  return (
    <DashboardLayout activePage="action-tracking">
      <div className="container-fluid px-4 py-4">
        <header className="mb-4">
          <h1 className="h4 fw-bold mb-1 text-dark">Aksiyon takibi</h1>
          <p className="text-muted small mb-0">
            Analizde öne çıkan konular için sorumlu, hedef tarih ve durumu
            izleyin
          </p>
        </header>

        {feedback && (
          <div
            className="alert alert-success py-2 small d-flex justify-content-between align-items-center mb-4"
            role="status"
          >
            <span>{feedback}</span>
            <button
              type="button"
              className="btn-close btn-sm"
              aria-label="Kapat"
              onClick={() => setFeedback("")}
            />
          </div>
        )}

        <section className="card border shadow-none rounded-3 mb-4">
          <div className="card-body p-3 p-sm-4">
            <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3">
              <div className="d-flex flex-wrap gap-3">
                <div>
                  <label
                    htmlFor="actionCompanySelect"
                    className="form-label small text-muted mb-1"
                  >
                    Firma
                  </label>
                  <select
                    id="actionCompanySelect"
                    className="form-select form-select-sm"
                    style={{ width: "215px" }}
                    value={selectedCompany}
                    onChange={(e) => handleCompanyChange(e.target.value)}
                  >
                    {actionCompanyOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="actionPeriodSelect"
                    className="form-label small text-muted mb-1"
                  >
                    Dönem
                  </label>
                  <select
                    id="actionPeriodSelect"
                    className="form-select form-select-sm"
                    style={{ width: "145px" }}
                    value={selectedPeriod}
                    onChange={(e) => handlePeriodChange(e.target.value)}
                  >
                    {actionPeriodOptions.map((opt) => (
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

        <div className="row g-3 mb-4">
          <div className="col-sm-6 col-xl-3">
            <div className="card border shadow-none rounded-3 h-100">
              <div className="card-body p-3 p-sm-4 d-flex flex-column">
                <span className="text-muted small mb-2">Takipteki konu</span>
                <strong className="h3 fw-bold mb-2 text-dark">
                  {metrics.total}
                </strong>
                <small className="text-muted mt-auto">
                  {periodEntry.summary.trackedTopicsSubtext}
                </small>
              </div>
            </div>
          </div>

          <div className="col-sm-6 col-xl-3">
            <div className="card border shadow-none rounded-3 h-100">
              <div className="card-body p-3 p-sm-4 d-flex flex-column">
                <span className="text-muted small mb-2">Script verilen</span>
                <strong className="h3 fw-bold mb-2 text-dark">
                  {metrics.scriptGiven} / {metrics.total}
                </strong>
                <small className="text-muted mt-auto">
                  {periodEntry.summary.scriptGivenSubtext}
                </small>
              </div>
            </div>
          </div>

          <div className="col-sm-6 col-xl-3">
            <div className="card border shadow-none rounded-3 h-100">
              <div className="card-body p-3 p-sm-4 d-flex flex-column">
                <span className="text-muted small mb-2">
                  Tamamlanan aksiyon
                </span>
                <strong className="h3 fw-bold mb-2 text-dark">
                  {metrics.completed}
                </strong>
                <small className="text-muted mt-auto">
                  {metrics.completed === 0
                    ? "henüz kayıt yok"
                    : `${metrics.completed} aksiyon tamamlandı`}
                </small>
              </div>
            </div>
          </div>

          <div className="col-sm-6 col-xl-3">
            <div className="card border shadow-none rounded-3 h-100">
              <div className="card-body p-3 p-sm-4 d-flex flex-column">
                <span className="text-muted small mb-2">Süre uyarısı</span>
                <strong className="h3 fw-bold mb-2 text-dark">
                  {periodEntry.summary.durationWarningValue}
                </strong>
                <small className="text-muted mt-auto">
                  {periodEntry.summary.durationWarningSubtext}
                </small>
              </div>
            </div>
          </div>
        </div>

        <section className="card border shadow-none rounded-3">
          <div className="card-body p-3 p-sm-4">
            <div className="d-flex flex-wrap gap-2 mb-3">
              {TERM_FILTERS.map((filter) => (
                <button
                  key={filter.key}
                  type="button"
                  className={`btn btn-sm fw-semibold px-3 py-2 ${
                    termFilter === filter.key
                      ? "btn-primary"
                      : "btn-outline-secondary bg-white text-dark"
                  }`}
                  onClick={() => setTermFilter(filter.key)}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            <div className="table-responsive">
              <table className="table align-middle mb-0 small">
                <thead>
                  <tr className="text-muted border-bottom">
                    <th
                      scope="col"
                      className="fw-semibold"
                      style={{ width: "44px" }}
                    >
                      #
                    </th>
                    <th scope="col" className="text-end fw-semibold">
                      Konu · alt konu
                    </th>
                    <th scope="col" className="text-end fw-semibold">
                      Adet
                    </th>
                    <th scope="col" className="text-end fw-semibold">
                      Script
                    </th>
                    <th scope="col" className="text-end fw-semibold">
                      Vade
                    </th>
                    <th scope="col" className="text-end fw-semibold">
                      Sorumlu
                    </th>
                    <th scope="col" className="text-end fw-semibold">
                      Hedef tarih
                    </th>
                    <th scope="col" className="text-end fw-semibold">
                      Durum
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {visibleRows.map((row) => (
                    <tr key={row.id}>
                      <td className="text-dark">{row.id}</td>
                      <td className="text-end text-dark">{row.topic}</td>
                      <td className="text-end text-dark">{row.count}</td>
                      <td className="text-end">
                        <button
                          type="button"
                          onClick={() => handleToggleScript(row.id)}
                          title="Script durumunu değiştirmek için tıklayın"
                          className={`badge rounded-pill px-3 py-2 fw-semibold border-0 ${
                            row.script === "Verildi"
                              ? "doc-badge-uploaded"
                              : "doc-badge-warning"
                          }`}
                        >
                          {row.script}
                        </button>
                      </td>
                      <td className="text-end">
                        <select
                          aria-label={`${row.topic} vade`}
                          className="form-select form-select-sm d-inline-block"
                          style={{ width: "120px" }}
                          value={row.term}
                          onChange={(e) =>
                            handleRowChange(row.id, "term", e.target.value)
                          }
                        >
                          {termOptions.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="text-end">
                        <input
                          type="text"
                          aria-label={`${row.topic} sorumlu`}
                          className="form-control form-control-sm d-inline-block text-end"
                          style={{ width: "145px" }}
                          placeholder="Sorumlu seç"
                          value={row.owner}
                          onChange={(e) =>
                            handleRowChange(row.id, "owner", e.target.value)
                          }
                        />
                      </td>
                      <td className="text-end">
                        <input
                          type="text"
                          aria-label={`${row.topic} hedef tarih`}
                          className="form-control form-control-sm d-inline-block text-end"
                          style={{ width: "130px" }}
                          placeholder="gg.aa.yyyy"
                          value={row.targetDate}
                          onChange={(e) =>
                            handleRowChange(
                              row.id,
                              "targetDate",
                              e.target.value,
                            )
                          }
                        />
                      </td>
                      <td className="text-end">
                        <select
                          aria-label={`${row.topic} durum`}
                          className="form-select form-select-sm d-inline-block"
                          style={{ width: "110px" }}
                          value={row.status}
                          onChange={(e) =>
                            handleRowChange(row.id, "status", e.target.value)
                          }
                        >
                          {statusOptions.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                  {visibleRows.length === 0 && (
                    <tr>
                      <td colSpan={8} className="text-center text-muted py-4">
                        Seçili vade filtresine uygun aksiyon kaydı bulunmuyor.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <p className="text-muted small mt-3 mb-3">
              Excel&apos;deki kısa/orta/uzun vade öneri sütunları boştu; burada
              sorumlu, hedef tarih ve durumla takip edilir.
            </p>

            <div className="d-flex flex-wrap gap-2">
              <button
                type="button"
                className="btn btn-primary btn-sm fw-semibold px-3 py-2"
                onClick={handleSave}
              >
                Kaydet
              </button>
              <button
                type="button"
                className="btn btn-outline-secondary bg-white text-dark btn-sm fw-semibold px-3 py-2"
                onClick={handleExportExcel}
              >
                Excel olarak indir
              </button>
            </div>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
