import { useMemo, useState } from "react";
import { ArrowDownUp, Download, SortDown, SortUp } from "react-bootstrap-icons";
import DashboardLayout from "../components/DashboardLayout";
import {
  comparisonDataByPeriod,
  comparisonPeriodOptions,
} from "../data/companyComparisonData";
import "../assets/css/UploadedDocumentsPage.css";

const STATUS_ORDER = {
  Yüklendi: 1,
  Uyarılı: 2,
  Bekliyor: 3,
};

function parseTrNumber(raw) {
  if (typeof raw === "number") return raw;
  const cleaned = String(raw || "")
    .replaceAll("%", "")
    .replaceAll(".", "")
    .replaceAll(",", ".")
    .trim();
  const parsed = Number(cleaned);
  return Number.isNaN(parsed) ? 0 : parsed;
}

const COLUMNS = [
  { key: "company", label: "Firma", align: "start", type: "text" },
  {
    key: "totalApplications",
    label: "Toplam başvuru",
    align: "end",
    type: "number",
  },
  {
    key: "instantResolution",
    label: "Anında çözüm",
    align: "end",
    type: "number",
  },
  {
    key: "complaintsPer100",
    label: "Şikayet / 100 başvuru",
    align: "end",
    type: "number",
  },
  { key: "durationDays", label: "Süre (gün)", align: "end", type: "number" },
  { key: "status", label: "Yükleme durumu", align: "end", type: "status" },
];

export default function CompanyComparisonPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("2019-2026");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [exportMessage, setExportMessage] = useState("");

  const currentPeriod = useMemo(
    () =>
      comparisonDataByPeriod[selectedPeriod] ||
      comparisonDataByPeriod["2019-2026"],
    [selectedPeriod],
  );

  const sortedCompanies = useMemo(() => {
    const list = [...currentPeriod.companies];
    if (!sortConfig.key) return list;

    const column = COLUMNS.find((col) => col.key === sortConfig.key);
    const multiplier = sortConfig.direction === "asc" ? 1 : -1;

    return list.sort((a, b) => {
      if (column?.type === "number") {
        return (
          (parseTrNumber(a[sortConfig.key]) -
            parseTrNumber(b[sortConfig.key])) *
          multiplier
        );
      }

      if (column?.type === "status") {
        const rankA = STATUS_ORDER[a.status] ?? 99;
        const rankB = STATUS_ORDER[b.status] ?? 99;
        if (rankA !== rankB) return (rankA - rankB) * multiplier;
      }

      return (
        String(a[sortConfig.key] || "").localeCompare(
          String(b[sortConfig.key] || ""),
          "tr",
        ) * multiplier
      );
    });
  }, [currentPeriod.companies, sortConfig]);

  const handleSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key !== key) {
        return { key, direction: "asc" };
      }
      if (prev.direction === "asc") {
        return { key, direction: "desc" };
      }
      return { key: null, direction: "asc" };
    });
  };

  const renderSortIcon = (key) => {
    if (sortConfig.key !== key) {
      return (
        <ArrowDownUp size={12} className="opacity-50" aria-hidden="true" />
      );
    }
    return sortConfig.direction === "asc" ? (
      <SortUp size={14} className="text-dark" aria-hidden="true" />
    ) : (
      <SortDown size={14} className="text-dark" aria-hidden="true" />
    );
  };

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

  const handleExportExcel = () => {
    const headers = COLUMNS.map((col) => col.label);
    const rows = sortedCompanies.map((item) => [
      item.company,
      item.totalApplications,
      item.instantResolution,
      item.complaintsPer100,
      item.durationDays,
      item.status,
    ]);

    const csvContent =
      "\uFEFF" +
      [headers, ...rows]
        .map((row) =>
          row
            .map((cell) => `"${String(cell).replaceAll('"', '""')}"`)
            .join(";"),
        )
        .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `firma-karsilastirma-${selectedPeriod}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setExportMessage(
      `${selectedPeriod} dönemi firma karşılaştırma tablosu dışa aktarıldı.`,
    );
  };

  return (
    <DashboardLayout activePage="company-comparison">
      <div className="container-fluid px-4 py-4">
        <header className="d-flex flex-column flex-sm-row align-items-sm-start justify-content-between gap-3 mb-4">
          <div>
            <h1 className="h4 fw-bold mb-1 text-dark">Firma karşılaştırma</h1>
            <p className="text-muted small mb-0">
              Firmaları aynı metriklerle yan yana görün
            </p>
          </div>
          <button
            type="button"
            className="btn btn-outline-secondary bg-white text-dark btn-sm fw-semibold px-3 py-2 d-inline-flex align-items-center gap-2 align-self-start"
            onClick={handleExportExcel}
          >
            <Download size={14} aria-hidden="true" />
            <span>Excel olarak indir</span>
          </button>
        </header>

        {exportMessage && (
          <div
            className="alert alert-success py-2 small d-flex justify-content-between align-items-center mb-4"
            role="status"
          >
            <span>{exportMessage}</span>
            <button
              type="button"
              className="btn-close btn-sm"
              aria-label="Kapat"
              onClick={() => setExportMessage("")}
            />
          </div>
        )}

        <section className="card border shadow-none rounded-3 mb-4">
          <div className="card-body p-3 p-sm-4">
            <div className="d-flex flex-column flex-sm-row align-items-sm-end justify-content-between gap-3">
              <div>
                <label
                  htmlFor="comparisonPeriodSelect"
                  className="form-label small text-muted mb-1"
                >
                  Dönem
                </label>
                <select
                  id="comparisonPeriodSelect"
                  className="form-select form-select-sm"
                  style={{ width: "160px" }}
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                >
                  {comparisonPeriodOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="text-muted small">{currentPeriod.sourceNote}</div>
            </div>
          </div>
        </section>

        <section className="card border shadow-none rounded-3">
          <div className="card-body p-3 p-sm-4">
            <div className="table-responsive">
              <table className="table align-middle mb-0 small">
                <thead>
                  <tr className="text-muted border-bottom">
                    {COLUMNS.map((col) => {
                      const isActive = sortConfig.key === col.key;
                      const ariaSort = isActive
                        ? sortConfig.direction === "asc"
                          ? "ascending"
                          : "descending"
                        : "none";

                      return (
                        <th
                          key={col.key}
                          scope="col"
                          aria-sort={ariaSort}
                          className={`fw-semibold ${
                            col.align === "end" ? "text-end" : ""
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => handleSort(col.key)}
                            className={`btn btn-link btn-sm p-0 text-decoration-none d-inline-flex align-items-center gap-1 fw-semibold ${
                              isActive ? "text-dark" : "text-muted"
                            }`}
                          >
                            <span>{col.label}</span>
                            {renderSortIcon(col.key)}
                          </button>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody>
                  {sortedCompanies.map((row) => {
                    const isWaiting = row.status === "Bekliyor";
                    const rowClass = row.highlighted
                      ? "doc-row-selected"
                      : isWaiting
                        ? "text-muted"
                        : "";

                    return (
                      <tr key={row.id} className={rowClass}>
                        <td
                          className={
                            row.highlighted
                              ? "fw-bold text-dark"
                              : isWaiting
                                ? "text-muted"
                                : "fw-semibold text-dark"
                          }
                        >
                          {row.company}
                        </td>
                        <td
                          className={`text-end ${
                            row.highlighted ? "fw-bold text-dark" : ""
                          }`}
                        >
                          {row.totalApplications}
                        </td>
                        <td
                          className={`text-end ${
                            row.highlighted ? "fw-bold text-dark" : ""
                          }`}
                        >
                          {row.instantResolution}
                        </td>
                        <td
                          className={`text-end ${
                            row.highlighted ? "fw-bold text-dark" : ""
                          }`}
                        >
                          {row.complaintsPer100}
                        </td>
                        <td
                          className={`text-end ${
                            row.highlighted ? "fw-bold text-dark" : ""
                          }`}
                        >
                          {row.durationDays}
                        </td>
                        <td className="text-end">
                          <span
                            className={`badge rounded-pill px-3 py-2 fw-semibold ${getStatusBadgeClass(
                              row.status,
                            )}`}
                          >
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <p className="text-muted small mt-3 mb-0">
              {currentPeriod.footerNote}
            </p>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
