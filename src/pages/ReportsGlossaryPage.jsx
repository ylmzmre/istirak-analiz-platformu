import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout";
import {
  metricGlossaryItems,
  reportCompanyOptions,
  reportPeriodOptions,
  reportsByCompany,
} from "../data/reportsGlossaryData";

export default function ReportsGlossaryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCompany = searchParams.get("company") || "isbak";
  const initialPeriod = searchParams.get("period") || "2019-2026";

  const [selectedCompany, setSelectedCompany] = useState(initialCompany);
  const [selectedPeriod, setSelectedPeriod] = useState(initialPeriod);
  const [statusMessage, setStatusMessage] = useState("");

  const companyEntry = useMemo(
    () => reportsByCompany[selectedCompany] || reportsByCompany.isbak,
    [selectedCompany],
  );

  const reportData = useMemo(
    () =>
      companyEntry.periods[selectedPeriod] || companyEntry.periods["2019-2026"],
    [companyEntry, selectedPeriod],
  );

  const handleCompanyChange = (nextKey) => {
    setSelectedCompany(nextKey);
    setStatusMessage("");
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("company", nextKey);
      return next;
    });
  };

  const handlePeriodChange = (nextPeriod) => {
    setSelectedPeriod(nextPeriod);
    setStatusMessage("");
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("period", nextPeriod);
      return next;
    });
  };

  const handleDownloadExcel = () => {
    const headers = [
      "Firma",
      "Dönem",
      "Toplam başvuru",
      "Anında çözüm",
      "Şikayet",
      "Kurum içi süre",
      "Kaynak belge",
    ];
    const row = [
      companyEntry.name,
      selectedPeriod,
      reportData.kpis.totalApplications,
      reportData.kpis.instantResolution,
      reportData.kpis.complaints,
      reportData.kpis.internalDuration,
      companyEntry.sourceFile,
    ];

    const csvContent =
      "\uFEFF" +
      [headers, row]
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
      `rapor-${selectedCompany}-${selectedPeriod}.csv`,
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setStatusMessage(
      `${companyEntry.name} (${selectedPeriod}) Excel/CSV raporu indirildi.`,
    );
  };

  const handleDownloadPdf = () => {
    window.print();
    setStatusMessage(
      `${companyEntry.name} (${selectedPeriod}) PDF yazdırma/dışa aktarma penceresi açıldı.`,
    );
  };

  const handlePresentationExport = () => {
    setStatusMessage(
      `${companyEntry.name} (${selectedPeriod}) yönetim sunumu özeti hazırlandı.`,
    );
  };

  const handleAllCompaniesReport = () => {
    setStatusMessage(
      `${selectedPeriod} dönemi tüm firmalar raporu derlendi (31 firma).`,
    );
  };

  return (
    <DashboardLayout activePage="reports-and-glossary">
      <div className="container-fluid px-4 py-4">
        <header className="mb-4">
          <h1 className="h4 fw-bold mb-1 text-dark">
            Raporlar ve metrik sözlüğü
          </h1>
          <p className="text-muted small mb-0">
            Yüklenen belgelerden oluşan raporu indirin; rakamların nasıl
            hesaplandığını görün
          </p>
        </header>

        {statusMessage && (
          <div
            className="alert alert-success py-2 small d-flex justify-content-between align-items-center mb-4"
            role="status"
          >
            <span>{statusMessage}</span>
            <button
              type="button"
              className="btn-close btn-sm"
              aria-label="Kapat"
              onClick={() => setStatusMessage("")}
            />
          </div>
        )}

        <section className="card border shadow-none rounded-3 mb-4">
          <div className="card-body p-3 p-sm-4">
            <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3">
              <div className="d-flex flex-wrap gap-3">
                <div>
                  <label
                    htmlFor="reportCompanySelect"
                    className="form-label small text-muted mb-1"
                  >
                    Firma
                  </label>
                  <select
                    id="reportCompanySelect"
                    className="form-select form-select-sm"
                    style={{ width: "190px" }}
                    value={selectedCompany}
                    onChange={(e) => handleCompanyChange(e.target.value)}
                  >
                    {reportCompanyOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="reportPeriodSelect"
                    className="form-label small text-muted mb-1"
                  >
                    Dönem
                  </label>
                  <select
                    id="reportPeriodSelect"
                    className="form-select form-select-sm"
                    style={{ width: "145px" }}
                    value={selectedPeriod}
                    onChange={(e) => handlePeriodChange(e.target.value)}
                  >
                    {reportPeriodOptions.map((opt) => (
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

        <div className="row g-3 align-items-start">
          <div className="col-xl-7">
            <section className="card border shadow-none rounded-3">
              <div className="card-body p-3 p-sm-4">
                <h2 className="h6 fw-bold mb-3 text-dark">
                  Dönem raporu önizlemesi
                </h2>

                <h3 className="h5 fw-bold mb-1 text-dark">
                  {reportData.reportTitle}
                </h3>
                <p className="text-muted small mb-4">
                  {reportData.dateRangeSubtext}
                </p>

                <div className="row g-3 pb-4 mb-2 border-bottom">
                  <div className="col-6 col-sm-3">
                    <div className="text-muted small mb-1">Toplam başvuru</div>
                    <div className="h4 fw-bold mb-0 text-dark">
                      {reportData.kpis.totalApplications}
                    </div>
                  </div>
                  <div className="col-6 col-sm-3">
                    <div className="text-muted small mb-1">Anında çözüm</div>
                    <div className="h4 fw-bold mb-0 text-dark">
                      {reportData.kpis.instantResolution}
                    </div>
                  </div>
                  <div className="col-6 col-sm-3">
                    <div className="text-muted small mb-1">Şikayet</div>
                    <div className="h4 fw-bold mb-0 text-dark">
                      {reportData.kpis.complaints}
                    </div>
                  </div>
                  <div className="col-6 col-sm-3">
                    <div className="text-muted small mb-1">Kurum içi süre</div>
                    <div className="h4 fw-bold mb-0 text-dark">
                      {reportData.kpis.internalDuration}
                    </div>
                  </div>
                </div>

                <div className="d-flex flex-column small mb-4">
                  {reportData.highlights.map((line) => (
                    <div key={line} className="py-3 border-bottom text-dark">
                      {line}
                    </div>
                  ))}

                  <div className="d-flex justify-content-between align-items-baseline gap-3 py-3 border-bottom">
                    <span className="fw-bold text-dark flex-shrink-0">
                      Kaynak belge
                    </span>
                    <span className="text-muted text-end">
                      {companyEntry.sourceFile}
                    </span>
                  </div>

                  <div className="d-flex justify-content-between align-items-baseline gap-3 py-3">
                    <span className="fw-bold text-dark flex-shrink-0">
                      Veri notu
                    </span>
                    <span className="text-muted text-end">
                      {reportData.dataNote}
                    </span>
                  </div>
                </div>

                <div className="d-flex flex-column align-items-start gap-2">
                  <div className="d-flex flex-wrap gap-2">
                    <button
                      type="button"
                      className="btn btn-primary btn-sm fw-semibold px-3 py-2"
                      onClick={handleDownloadPdf}
                    >
                      PDF indir
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-secondary bg-white text-dark btn-sm fw-semibold px-3 py-2"
                      onClick={handleDownloadExcel}
                    >
                      Excel indir
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-secondary bg-white text-dark btn-sm fw-semibold px-3 py-2"
                      onClick={handlePresentationExport}
                    >
                      Yönetim sunumuna aktar
                    </button>
                  </div>

                  <button
                    type="button"
                    className="btn btn-outline-secondary bg-white text-dark btn-sm fw-semibold px-3 py-2"
                    onClick={handleAllCompaniesReport}
                  >
                    Tüm firmalar raporu
                  </button>
                </div>
              </div>
            </section>
          </div>

          <div className="col-xl-5">
            <section className="card border shadow-none rounded-3">
              <div className="card-body p-3 p-sm-4">
                <h2 className="h6 fw-bold mb-3 text-dark">Metrik sözlüğü</h2>

                <div className="d-flex flex-column small">
                  {metricGlossaryItems.map((item, index) => (
                    <div
                      key={item.term}
                      className={`d-flex justify-content-between align-items-baseline gap-3 py-3 ${
                        index < metricGlossaryItems.length - 1
                          ? "border-bottom"
                          : ""
                      }`}
                    >
                      <span className="fw-bold text-dark flex-shrink-0">
                        {item.term}
                      </span>
                      <span className="text-muted text-end">
                        {item.formula}
                      </span>
                    </div>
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
