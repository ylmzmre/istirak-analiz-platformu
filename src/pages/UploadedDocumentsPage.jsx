import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Send } from "react-bootstrap-icons";
import DashboardLayout from "../components/DashboardLayout";
import {
  documentSummaryCards,
  uploadedDocuments,
} from "../data/uploadedDocumentsData";
import "../assets/css/UploadedDocumentsPage.css";

function matchesYearScope(doc, year) {
  if (!year) return true;
  const target = String(year).trim();
  if (!target) return true;

  const haystack = `${doc.scope || ""} ${doc.detailScope || ""} ${
    doc.detailNotes || ""
  }`;
  if (haystack.includes(target)) return true;

  const rangeMatch =
    /(20\d{2})\s*[–-]\s*(?:[A-Za-zÇĞİÖŞÜçğıiöşü]+\s+)?(20\d{2})/.exec(haystack);
  if (rangeMatch) {
    const startYear = Number(rangeMatch[1]);
    const endYear = Number(rangeMatch[2]);
    const currentYear = Number(target);
    if (!Number.isNaN(currentYear)) {
      return currentYear >= startYear && currentYear <= endYear;
    }
  }

  return false;
}

export default function UploadedDocumentsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const yearParam = searchParams.get("year") || "";

  const [documents, setDocuments] = useState(uploadedDocuments);
  const [filterByYear, setFilterByYear] = useState(Boolean(yearParam));
  const [selectedId, setSelectedId] = useState(uploadedDocuments[0].id);
  const [feedback, setFeedback] = useState("");

  const visibleDocuments = useMemo(() => {
    if (!filterByYear || !yearParam) return documents;
    const filtered = documents.filter((doc) =>
      matchesYearScope(doc, yearParam),
    );
    return filtered.length > 0 ? filtered : documents;
  }, [documents, filterByYear, yearParam]);

  const selectedDoc = useMemo(
    () =>
      visibleDocuments.find((doc) => doc.id === selectedId) ||
      visibleDocuments[0],
    [visibleDocuments, selectedId],
  );

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case "Yüklendi":
        return "doc-badge-uploaded";
      case "Uyarılı":
        return "doc-badge-warning";
      default:
        return "doc-badge-waiting";
    }
  };

  const handleToggleAnalysis = () => {
    if (!selectedDoc || selectedDoc.fileName === "-") {
      setFeedback(
        "Belge yüklenmemiş firmalar için analiz durumu değiştirilemez.",
      );
      return;
    }

    const nextValue = selectedDoc.usedInAnalysis === "Evet" ? "Hayır" : "Evet";
    setDocuments((prev) =>
      prev.map((item) =>
        item.id === selectedDoc.id
          ? { ...item, usedInAnalysis: nextValue }
          : item,
      ),
    );
    setFeedback(
      `${selectedDoc.company} belgesi için "Analizde kullanılan" değeri "${nextValue}" olarak güncellendi.`,
    );
  };

  const handleDownloadDoc = () => {
    if (!selectedDoc || selectedDoc.fileName === "-") {
      setFeedback("İndirilebilir bir belge bulunmuyor.");
      return;
    }
    setFeedback(`${selectedDoc.fileName} indirme isteği başlatıldı.`);
  };

  const handleRequestReupload = (targetCompany) => {
    setFeedback(`${targetCompany} için yeniden yükleme talebi oluşturuldu.`);
  };

  const handleRemindPending = () => {
    setFeedback("Belge yüklemeyen 3 firmaya hatırlatma gönderildi.");
  };

  const handleClearYearFilter = () => {
    setFilterByYear(false);
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.delete("year");
      return next;
    });
  };

  return (
    <DashboardLayout activePage="uploaded-documents">
      <div className="container-fluid px-4 py-4 uploaded-docs-page">
        <header className="d-flex flex-column flex-md-row align-items-md-start justify-content-between gap-3 mb-4">
          <div>
            <h1 className="h4 fw-bold mb-1">
              Yüklenen belgeler
              {yearParam ? ` · ${yearParam}` : ""}
            </h1>
            <p className="text-muted small mb-0">
              {yearParam
                ? `${yearParam} yılı kapsamındaki yüklenen belgeler; analiz ve raporlar bu belgelerden üretilir`
                : "31 firmanın yüklediği belgeler; analiz ve raporlar bu belgelerden üretilir"}
            </p>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-sm fw-semibold px-3 py-2 d-inline-flex align-items-center gap-2 align-self-start"
            onClick={handleRemindPending}
          >
            <Send size={14} aria-hidden="true" />
            <span>Yüklemeyen firmalara hatırlatma gönder</span>
          </button>
        </header>

        {yearParam && (
          <div className="bg-light border rounded-3 px-3 py-2 mb-4 small d-flex flex-wrap align-items-center justify-content-between gap-2">
            <div>
              Dashboard&apos;dan seçilen yıl:{" "}
              <strong className="text-dark">{yearParam}</strong>
            </div>
            <div className="d-flex flex-wrap gap-2">
              <button
                type="button"
                className={`btn btn-sm py-1 px-2 fw-semibold ${
                  filterByYear
                    ? "btn-dark"
                    : "btn-outline-secondary bg-white text-dark"
                }`}
                onClick={() => setFilterByYear((prev) => !prev)}
              >
                {filterByYear
                  ? `${yearParam} filtresi aktif`
                  : `${yearParam} yılına göre filtrele`}
              </button>
              <button
                type="button"
                className="btn btn-outline-secondary bg-white text-dark btn-sm py-1 px-2 fw-semibold"
                onClick={handleClearYearFilter}
              >
                Yılı temizle
              </button>
            </div>
          </div>
        )}

        {feedback && (
          <div
            className="alert alert-info py-2 small d-flex justify-content-between align-items-center mb-4"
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

        <div className="row g-3 mb-4">
          {documentSummaryCards.map((card) => (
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

        <div className="row g-3 align-items-start">
          <div className="col-xl-8">
            <section className="card border shadow-none rounded-3">
              <div className="card-body p-3 p-sm-4">
                <h2 className="h6 fw-bold mb-3">Belge listesi</h2>

                <div className="table-responsive">
                  <table className="table align-middle mb-0 small">
                    <thead>
                      <tr className="text-muted border-bottom">
                        <th scope="col" className="fw-semibold">
                          Firma
                        </th>
                        <th scope="col" className="fw-semibold">
                          Belge
                        </th>
                        <th scope="col" className="fw-semibold">
                          Kapsam
                        </th>
                        <th scope="col" className="fw-semibold">
                          Durum
                        </th>
                        <th scope="col" className="fw-semibold">
                          Veri notu
                        </th>
                        <th scope="col" className="text-end fw-semibold">
                          İşlem
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {visibleDocuments.map((doc) => {
                        const isSelected = selectedDoc?.id === doc.id;
                        return (
                          <tr
                            key={doc.id}
                            className={isSelected ? "doc-row-selected" : ""}
                          >
                            <td className="fw-bold text-dark">{doc.company}</td>
                            <td
                              className={
                                doc.fileName === "-"
                                  ? "text-muted"
                                  : "text-dark"
                              }
                            >
                              {doc.fileName}
                            </td>
                            <td className="text-muted">{doc.scope}</td>
                            <td>
                              <span
                                className={`badge rounded-pill px-3 py-2 fw-semibold ${getStatusBadgeClass(
                                  doc.status,
                                )}`}
                              >
                                {doc.status}
                              </span>
                            </td>
                            <td
                              className={
                                doc.noteSummary === "-"
                                  ? "text-muted"
                                  : "fw-semibold text-dark"
                              }
                            >
                              {doc.noteSummary}
                            </td>
                            <td className="text-end">
                              <button
                                type="button"
                                className="btn btn-outline-secondary bg-white text-dark btn-sm fw-semibold px-3"
                                onClick={() => setSelectedId(doc.id)}
                              >
                                Aç
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <p className="text-muted small mt-3 mb-0">
                  ... 24 firma daha · İSBAK satırı Excel&apos;den okunan gerçek
                  belgedir; diğer firmalar ve dosya adları örnektir.
                </p>
              </div>
            </section>
          </div>

          <div className="col-xl-4">
            {selectedDoc && (
              <section className="card border shadow-none rounded-3">
                <div className="card-body p-3 p-sm-4">
                  <h2 className="h6 fw-bold mb-3">{selectedDoc.fileName}</h2>

                  <dl className="row g-2 small mb-3">
                    <dt className="col-6 text-muted fw-normal">Okunan sayfa</dt>
                    <dd className="col-6 text-end fw-semibold text-dark mb-0">
                      {selectedDoc.readSheets}
                    </dd>

                    <dt className="col-6 text-muted fw-normal">Kapsam</dt>
                    <dd className="col-6 text-end fw-semibold text-dark mb-0">
                      {selectedDoc.detailScope}
                    </dd>

                    <dt className="col-6 text-muted fw-normal">
                      2026 girilen hafta
                    </dt>
                    <dd className="col-6 text-end fw-semibold text-dark mb-0">
                      {selectedDoc.weeksEntered}
                    </dd>

                    <dt className="col-6 text-muted fw-normal">
                      Analizde kullanılan
                    </dt>
                    <dd className="col-6 text-end fw-semibold text-dark mb-0">
                      {selectedDoc.usedInAnalysis}
                    </dd>
                  </dl>

                  <div className="mb-4">
                    <div className="fw-bold small text-dark mb-1">
                      Veri notları
                    </div>
                    <p className="text-muted small mb-0">
                      {selectedDoc.detailNotes}
                    </p>
                  </div>

                  <div className="d-flex flex-wrap gap-2">
                    <button
                      type="button"
                      className="btn btn-outline-secondary bg-white text-dark btn-sm fw-semibold px-3 py-2"
                      onClick={handleDownloadDoc}
                    >
                      Belgeyi indir
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-secondary bg-white text-dark btn-sm fw-semibold px-3 py-2"
                      onClick={handleToggleAnalysis}
                    >
                      {selectedDoc.usedInAnalysis === "Evet"
                        ? "Analizden çıkar"
                        : "Analize dahil et"}
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-secondary bg-white text-dark btn-sm fw-semibold px-3 py-2"
                      onClick={() => handleRequestReupload(selectedDoc.company)}
                    >
                      Yeniden yükleme iste
                    </button>
                  </div>
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
