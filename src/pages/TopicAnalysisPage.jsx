import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout";
import {
  commonCategoryOptions,
  topicAnalysisByCompany,
  topicCompanyOptions,
  topicPeriodOptions,
} from "../data/topicAnalysisData";

function formatNumberTr(value) {
  return new Intl.NumberFormat("tr-TR").format(value);
}

function getPeriodData(companyKey, periodKey) {
  const company =
    topicAnalysisByCompany[companyKey] || topicAnalysisByCompany.isbak;
  return company.periods[periodKey] || company.periods["2019-2026"];
}

function buildInitialDrafts(mappings) {
  const initialMap = {};
  mappings.forEach((item) => {
    initialMap[item.id] = item.category;
  });
  return initialMap;
}

export default function TopicAnalysisPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCompany = searchParams.get("company") || "isbak";
  const initialPeriod = "2019-2026";

  const [selectedCompany, setSelectedCompany] = useState(initialCompany);
  const [selectedPeriod, setSelectedPeriod] = useState(initialPeriod);
  const [mappingDrafts, setMappingDrafts] = useState(() =>
    buildInitialDrafts(getPeriodData(initialCompany, initialPeriod).mappings),
  );
  const [statusMessage, setStatusMessage] = useState("");

  const companyData = useMemo(
    () =>
      topicAnalysisByCompany[selectedCompany] || topicAnalysisByCompany.isbak,
    [selectedCompany],
  );

  const periodData = useMemo(
    () =>
      companyData.periods[selectedPeriod] || companyData.periods["2019-2026"],
    [companyData, selectedPeriod],
  );

  const maxSharePct = useMemo(
    () => Math.max(1, ...periodData.topics.map((item) => item.sharePct)),
    [periodData.topics],
  );

  const handleCompanyChange = (nextKey) => {
    setSelectedCompany(nextKey);
    setStatusMessage("");
    setMappingDrafts(
      buildInitialDrafts(getPeriodData(nextKey, selectedPeriod).mappings),
    );
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("company", nextKey);
      return next;
    });
  };

  const handlePeriodChange = (nextPeriod) => {
    setSelectedPeriod(nextPeriod);
    setStatusMessage("");
    setMappingDrafts(
      buildInitialDrafts(getPeriodData(selectedCompany, nextPeriod).mappings),
    );
  };

  const handleCategoryChange = (mappingId, nextCategory) => {
    setMappingDrafts((prev) => ({
      ...prev,
      [mappingId]: nextCategory,
    }));
  };

  const handleSaveMappings = () => {
    setStatusMessage(
      `${companyData.name} (${selectedPeriod}) için alt konu kategori eşleştirmeleri kaydedildi.`,
    );
  };

  return (
    <DashboardLayout activePage="topic-analysis">
      <div className="container-fluid px-4 py-4">
        <header className="d-flex flex-column flex-sm-row align-items-sm-start justify-content-between gap-3 mb-4">
          <div>
            <h1 className="h4 fw-bold mb-1 text-dark">Konu analizi</h1>
            <p className="text-muted small mb-0">
              Şikayetlerin konulara dağılımı ve firmalar arası ortak kategori
              eşleştirmesi
            </p>
          </div>
          <Link
            to={`/action-tracking?company=${selectedCompany}&period=${selectedPeriod}`}
            className="btn btn-outline-secondary bg-white text-dark btn-sm fw-semibold px-3 py-2 align-self-start"
          >
            Aksiyon takibine git
          </Link>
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
                    htmlFor="topicCompanySelect"
                    className="form-label small text-muted mb-1"
                  >
                    Firma
                  </label>
                  <select
                    id="topicCompanySelect"
                    className="form-select form-select-sm"
                    style={{ width: "185px" }}
                    value={selectedCompany}
                    onChange={(e) => handleCompanyChange(e.target.value)}
                  >
                    {topicCompanyOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="topicPeriodSelect"
                    className="form-label small text-muted mb-1"
                  >
                    Dönem
                  </label>
                  <select
                    id="topicPeriodSelect"
                    className="form-select form-select-sm"
                    style={{ width: "145px" }}
                    value={selectedPeriod}
                    onChange={(e) => handlePeriodChange(e.target.value)}
                  >
                    {topicPeriodOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="text-muted small">
                Kaynak belge: {companyData.sourceFile}
              </div>
            </div>
          </div>
        </section>

        <div className="row g-3 align-items-start">
          <div className="col-xl-6">
            <section className="card border shadow-none rounded-3 h-100">
              <div className="card-body p-3 p-sm-4 d-flex flex-column">
                <h2 className="h6 fw-bold mb-4 text-dark">
                  {companyData.shortName} şikayetleri: konu payı (toplam{" "}
                  {formatNumberTr(periodData.totalComplaints)})
                </h2>

                <div className="d-flex flex-column gap-3 mb-4">
                  {periodData.topics.map((topic) => {
                    const barFillPct = Math.min(
                      100,
                      Math.max(
                        8,
                        Math.round((topic.sharePct / maxSharePct) * 100),
                      ),
                    );

                    return (
                      <div
                        key={topic.id}
                        className="row align-items-center g-2 small"
                      >
                        <div className="col-5 col-sm-4 text-dark text-truncate">
                          {topic.label}
                        </div>
                        <div className="col-4 col-sm-5">
                          <div
                            className="w-100 rounded-pill overflow-hidden"
                            style={{
                              height: "12px",
                              backgroundColor: "#e5e7eb",
                            }}
                          >
                            <div
                              className="h-100 rounded-pill"
                              style={{
                                width: `${barFillPct}%`,
                                backgroundColor: "#0d6efd",
                              }}
                            />
                          </div>
                        </div>
                        <div className="col-3 text-end text-dark fw-bold text-nowrap">
                          {formatNumberTr(topic.count)} · {topic.shareText}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <p className="text-muted small mb-0 mt-auto">
                  Her firmanın kendi konu ağacı vardır; karşılaştırma için ortak
                  kategorilere eşlenir.
                </p>
              </div>
            </section>
          </div>

          <div className="col-xl-6">
            <section className="card border shadow-none rounded-3 h-100">
              <div className="card-body p-3 p-sm-4 d-flex flex-column">
                <h2 className="h6 fw-bold mb-3 text-dark">
                  Alt konu → ortak kategori eşleştirme
                </h2>

                <div className="d-flex flex-column mb-4">
                  {periodData.mappings.map((item) => (
                    <div
                      key={item.id}
                      className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2 py-3 border-bottom small"
                    >
                      <span className="text-dark">{item.subTopic}</span>
                      <select
                        aria-label={`${item.subTopic} ortak kategori`}
                        className="form-select form-select-sm"
                        style={{ width: "185px" }}
                        value={mappingDrafts[item.id] ?? item.category}
                        onChange={(e) =>
                          handleCategoryChange(item.id, e.target.value)
                        }
                      >
                        {commonCategoryOptions.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>

                <div className="mt-auto">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm fw-semibold px-3 py-2"
                    onClick={handleSaveMappings}
                  >
                    Eşleştirmeyi kaydet
                  </button>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
