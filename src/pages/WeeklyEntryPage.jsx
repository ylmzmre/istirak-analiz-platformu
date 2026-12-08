import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Check2Circle,
  ExclamationCircleFill,
  FileEarmarkExcel,
  Save,
} from "react-bootstrap-icons";
import DashboardLayout from "../components/DashboardLayout";
import { monthlyWeeklyData, periodOptions } from "../data/weeklyEntryData";
import "../assets/css/WeeklyEntryPage.css";

const WEEKLY_AVERAGE_2026 = 25.6;

const monthKeyMap = {
  ocak: "Ocak",
  subat: "Şubat",
  mart: "Mart",
  nisan: "Nisan",
  mayis: "Mayıs",
  haziran: "Haziran",
  temmuz: "Temmuz",
  agustos: "Ağustos",
  eylul: "Eylül",
  ekim: "Ekim",
  kasim: "Kasım",
  aralik: "Aralık",
};

function getMonthPreset(monthParam) {
  const normalized = (monthParam || "mayis").toLowerCase();
  if (monthlyWeeklyData[normalized]) {
    return { key: normalized, ...monthlyWeeklyData[normalized] };
  }

  const fallback = monthlyWeeklyData.mayis;
  return {
    key: normalized,
    monthLabel: monthKeyMap[normalized] || fallback.monthLabel,
    defaultUploadStatus: fallback.defaultUploadStatus,
    rows: fallback.rows,
    history: fallback.history,
  };
}

function WeeklyEntryContent({ preset }) {
  const [rows, setRows] = useState(preset.rows);
  const [uploadStatus, setUploadStatus] = useState(preset.defaultUploadStatus);
  const [warningNote, setWarningNote] = useState("");
  const [history, setHistory] = useState(preset.history);
  const [statusMessage, setStatusMessage] = useState("");

  const [singleForm, setSingleForm] = useState({
    periodType: "Haftalık",
    periodValue: periodOptions[0],
    total: "",
    resolvedInstant: "",
    complaint: "",
    durationDays: "",
  });

  const selectedMonth = preset.monthLabel;

  const computedRows = useMemo(() => {
    return rows.map((row) => {
      const forwarded = Math.max(0, row.total - row.resolvedInstant);
      const instantRatio =
        row.total > 0
          ? ((row.resolvedInstant / row.total) * 100).toFixed(1)
          : "0.0";
      const hasWarning = row.isWarning || row.total < 10;

      return {
        ...row,
        forwarded,
        instantRatio: instantRatio.replace(".", ","),
        hasWarning,
      };
    });
  }, [rows]);

  const warningRow = useMemo(
    () =>
      computedRows.find((row) => row.hasWarning) ||
      computedRows[computedRows.length - 1],
    [computedRows],
  );

  const handleCellChange = (rowId, field, rawValue) => {
    const parsedValue = Math.max(0, Number.parseInt(rawValue || "0", 10) || 0);
    setRows((prev) =>
      prev.map((row) => {
        if (row.id !== rowId) return row;
        const updated = { ...row, [field]: parsedValue };
        if (field === "total") {
          updated.isWarning = parsedValue < 10;
        }
        return updated;
      }),
    );
  };

  const handleSaveMonth = (targetStatus) => {
    setUploadStatus(targetStatus);
    const nowLabel = new Date().toLocaleDateString("tr-TR", {
      day: "2-digit",
      month: "2-digit",
      year: "2-digit",
    });

    setHistory((prev) => [
      {
        id: `h-${Date.now()}`,
        title:
          targetStatus === "Yüklendi"
            ? `${selectedMonth} · dönem yüklendi`
            : `${selectedMonth} · taslak kaydedildi`,
        date: `[${nowLabel}]`,
      },
      ...prev,
    ]);

    setStatusMessage(
      targetStatus === "Yüklendi"
        ? `${selectedMonth} 2026 verileri analize dahil edilmek üzere yüklendi.`
        : `${selectedMonth} 2026 verileri taslak olarak saklandı.`,
    );
  };

  const handleSingleChange = (e) => {
    const { name, value } = e.target;
    setSingleForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSingleSubmit = (e) => {
    e.preventDefault();
    const totalNum = Number.parseInt(singleForm.total || "0", 10) || 0;
    const instantNum =
      Number.parseInt(singleForm.resolvedInstant || "0", 10) || 0;
    const complaintNum = Number.parseInt(singleForm.complaint || "0", 10) || 0;
    const durationNum =
      Number.parseInt(singleForm.durationDays || "0", 10) || 0;

    setStatusMessage(
      `${singleForm.periodValue} kaydı hazırlandı (Toplam: ${totalNum}, Anında: ${instantNum}, Şikayet: ${complaintNum}, Süre: ${durationNum} gün).`,
    );

    setSingleForm((prev) => ({
      ...prev,
      total: "",
      resolvedInstant: "",
      complaint: "",
      durationDays: "",
    }));
  };

  return (
    <div className="container-fluid px-4 py-4 weekly-entry-page">
      <header className="mb-3">
        <h1 className="h4 fw-bold mb-1">Haftalık veri girişi</h1>
        <p className="text-muted small mb-0">
          Haftalık değerleri girin; toplamlar ve oranlar otomatik hesaplanır,
          sapmalar anında işaretlenir
        </p>
      </header>

      <nav
        className="d-flex flex-wrap gap-2 mb-4"
        aria-label="Veri giriş yöntemleri"
      >
        <Link
          to="/excel-upload"
          className="btn btn-outline-secondary bg-white text-dark btn-sm fw-semibold px-3 py-2 d-inline-flex align-items-center gap-2"
        >
          <FileEarmarkExcel size={15} aria-hidden="true" />
          <span>Excel&apos;den yükle</span>
        </Link>
        <a
          href="#haftalik-tablo"
          className="btn btn-primary btn-sm fw-semibold px-3 py-2"
          aria-current="page"
        >
          Haftalık tablo
        </a>
        <a
          href="#tek-kayit-ekle"
          className="btn btn-outline-secondary bg-white text-dark btn-sm fw-semibold px-3 py-2"
        >
          Tek kayıt formu
        </a>
      </nav>

      {statusMessage && (
        <div
          className="alert alert-info py-2 small d-flex justify-content-between align-items-center mb-4"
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

      <div className="row g-3 mb-4" id="haftalik-tablo">
        <div className="col-xl-9">
          <section className="card border shadow-none rounded-3">
            <div className="card-body p-3 p-sm-4">
              <h2 className="h6 fw-bold mb-3">
                {selectedMonth} 2026 · haftalık giriş
              </h2>

              <div className="table-responsive mb-3">
                <table className="table align-middle mb-0 small">
                  <thead>
                    <tr className="text-muted border-bottom">
                      <th scope="col" className="fw-semibold">
                        Hafta
                      </th>
                      <th scope="col" className="fw-semibold">
                        Toplam
                      </th>
                      <th scope="col" className="fw-semibold">
                        Anında çözülen
                      </th>
                      <th scope="col" className="fw-semibold">
                        Birime iletilen
                      </th>
                      <th scope="col" className="fw-semibold">
                        Şikayet
                      </th>
                      <th scope="col" className="fw-semibold">
                        Talep
                      </th>
                      <th scope="col" className="fw-semibold">
                        Teşekkür
                      </th>
                      <th scope="col" className="fw-semibold">
                        Bilgi
                      </th>
                      <th scope="col" className="fw-semibold">
                        Süre (gün)
                      </th>
                      <th scope="col" className="fw-semibold">
                        Anında çözüm
                      </th>
                      <th scope="col" className="fw-semibold">
                        Durum
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {computedRows.map((row) => (
                      <tr
                        key={row.id}
                        className={row.hasWarning ? "weekly-warning-row" : ""}
                      >
                        <td className="text-muted">{row.weekLabel}</td>
                        <td>
                          <input
                            type="number"
                            min="0"
                            aria-label={`${row.weekLabel} Toplam`}
                            className="form-control form-control-sm weekly-num-input"
                            value={row.total}
                            onChange={(e) =>
                              handleCellChange(row.id, "total", e.target.value)
                            }
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            min="0"
                            aria-label={`${row.weekLabel} Anında çözülen`}
                            className="form-control form-control-sm weekly-num-input"
                            value={row.resolvedInstant}
                            onChange={(e) =>
                              handleCellChange(
                                row.id,
                                "resolvedInstant",
                                e.target.value,
                              )
                            }
                          />
                        </td>
                        <td className="fw-medium">{row.forwarded}</td>
                        <td>
                          <input
                            type="number"
                            min="0"
                            aria-label={`${row.weekLabel} Şikayet`}
                            className="form-control form-control-sm weekly-num-input"
                            value={row.complaint}
                            onChange={(e) =>
                              handleCellChange(
                                row.id,
                                "complaint",
                                e.target.value,
                              )
                            }
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            min="0"
                            aria-label={`${row.weekLabel} Talep`}
                            className="form-control form-control-sm weekly-num-input"
                            value={row.request}
                            onChange={(e) =>
                              handleCellChange(
                                row.id,
                                "request",
                                e.target.value,
                              )
                            }
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            min="0"
                            aria-label={`${row.weekLabel} Teşekkür`}
                            className="form-control form-control-sm weekly-num-input"
                            value={row.thanks}
                            onChange={(e) =>
                              handleCellChange(row.id, "thanks", e.target.value)
                            }
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            min="0"
                            aria-label={`${row.weekLabel} Bilgi`}
                            className="form-control form-control-sm weekly-num-input"
                            value={row.info}
                            onChange={(e) =>
                              handleCellChange(row.id, "info", e.target.value)
                            }
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            min="0"
                            aria-label={`${row.weekLabel} Süre (gün)`}
                            className="form-control form-control-sm weekly-num-input"
                            value={row.durationDays}
                            onChange={(e) =>
                              handleCellChange(
                                row.id,
                                "durationDays",
                                e.target.value,
                              )
                            }
                          />
                        </td>
                        <td className="fw-medium">%{row.instantRatio}</td>
                        <td>
                          <span
                            className={`badge rounded-pill px-3 py-2 fw-semibold ${
                              row.hasWarning
                                ? "weekly-badge-warning"
                                : "weekly-badge-done"
                            }`}
                          >
                            {row.hasWarning ? "Uyarı" : "Tamam"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {warningRow && (
                <div className="weekly-warning-box p-3 mb-3">
                  <div className="d-flex align-items-center gap-2 fw-bold small text-dark mb-2">
                    <ExclamationCircleFill
                      size={15}
                      className="text-warning flex-shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      {warningRow.weekLabel.split("·")[0].trim()}:{" "}
                      {warningRow.total} başvuru, 2026 haftalık ortalaması{" "}
                      {WEEKLY_AVERAGE_2026.toString().replace(".", ",")}
                    </span>
                  </div>
                  <label
                    htmlFor="weeklyWarningNote"
                    className="form-label small text-muted mb-1"
                  >
                    Açıklama (isteğe bağlı, raporda veri notu olarak görünür)
                  </label>
                  <input
                    id="weeklyWarningNote"
                    type="text"
                    className="form-control form-control-sm bg-white"
                    placeholder="Örn. resmi tatil haftası..."
                    value={warningNote}
                    onChange={(e) => setWarningNote(e.target.value)}
                  />
                </div>
              )}

              <div className="d-flex flex-wrap gap-2">
                <button
                  type="button"
                  className="btn btn-primary btn-sm fw-semibold px-3 py-2 d-inline-flex align-items-center gap-2"
                  onClick={() => handleSaveMonth("Yüklendi")}
                >
                  <Check2Circle size={15} aria-hidden="true" />
                  <span>{selectedMonth}&apos;ı yükle</span>
                </button>
                <button
                  type="button"
                  className="btn btn-outline-secondary bg-white text-dark btn-sm fw-semibold px-3 py-2 d-inline-flex align-items-center gap-2"
                  onClick={() => handleSaveMonth("Taslak")}
                >
                  <Save size={15} aria-hidden="true" />
                  <span>Taslak olarak sakla</span>
                </button>
              </div>
            </div>
          </section>
        </div>

        <div className="col-xl-3 d-flex flex-column gap-3">
          <section className="card border shadow-none rounded-3">
            <div className="card-body p-3 p-sm-4">
              <h2 className="h6 fw-bold mb-1">Yükleme durumu</h2>
              <p className="text-muted small mb-3">{selectedMonth}</p>

              <div className="d-flex flex-wrap gap-2 mb-3">
                {["Taslak", "Uyarılı", "Yüklendi"].map((stateLabel) => {
                  const isActive = uploadStatus === stateLabel;
                  const activeClass =
                    stateLabel === "Uyarılı"
                      ? "weekly-badge-warning border-0"
                      : stateLabel === "Yüklendi"
                        ? "weekly-badge-done border-0"
                        : "btn-secondary";

                  return (
                    <button
                      key={stateLabel}
                      type="button"
                      onClick={() => setUploadStatus(stateLabel)}
                      className={`btn btn-sm fw-semibold px-3 py-1 rounded-3 ${
                        isActive
                          ? activeClass
                          : "btn-outline-secondary text-dark bg-white"
                      }`}
                    >
                      {stateLabel}
                    </button>
                  );
                })}
              </div>

              <p className="text-muted small mb-0">
                Yüklenen dönem analizlere ve raporlara dahil olur. Değişiklik
                yaparsanız yeni sürüm olarak kaydedilir; önceki sürüm geçmişte
                kalır.
              </p>
            </div>
          </section>

          <section className="card border shadow-none rounded-3 flex-grow-1">
            <div className="card-body p-3 p-sm-4">
              <h2 className="h6 fw-bold mb-3">Değişiklik geçmişi</h2>
              <ul className="list-group list-group-flush">
                {history.map((item, idx) => (
                  <li
                    key={item.id}
                    className={`list-group-item px-0 py-3 d-flex justify-content-between align-items-start gap-2 small ${
                      idx === history.length - 1 ? "border-bottom-0 pb-0" : ""
                    }`}
                  >
                    <span className="text-muted">{item.title}</span>
                    <span className="text-muted flex-shrink-0">
                      {item.date}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </div>

      <section
        className="card border shadow-none rounded-3"
        id="tek-kayit-ekle"
      >
        <div className="card-body p-3 p-sm-4">
          <h2 className="h6 fw-bold mb-3">Tek kayıt ekle</h2>
          <form onSubmit={handleSingleSubmit}>
            <div className="row g-3 mb-3">
              <div className="col-md-4">
                <label
                  htmlFor="periodType"
                  className="form-label small text-muted"
                >
                  Dönem tipi
                </label>
                <select
                  id="periodType"
                  name="periodType"
                  className="form-select form-select-sm"
                  value={singleForm.periodType}
                  onChange={handleSingleChange}
                >
                  <option value="Haftalık">Haftalık</option>
                  <option value="Aylık">Aylık</option>
                  <option value="Yıllık">Yıllık</option>
                </select>
              </div>

              <div className="col-md-4">
                <label
                  htmlFor="periodValue"
                  className="form-label small text-muted"
                >
                  Hafta / Ay
                </label>
                <select
                  id="periodValue"
                  name="periodValue"
                  className="form-select form-select-sm"
                  value={singleForm.periodValue}
                  onChange={handleSingleChange}
                >
                  {periodOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-4">
                <label
                  htmlFor="singleTotal"
                  className="form-label small text-muted"
                >
                  Toplam başvuru
                </label>
                <input
                  id="singleTotal"
                  name="total"
                  type="number"
                  min="0"
                  placeholder="0"
                  className="form-control form-control-sm"
                  value={singleForm.total}
                  onChange={handleSingleChange}
                />
              </div>

              <div className="col-md-4">
                <label
                  htmlFor="singleInstant"
                  className="form-label small text-muted"
                >
                  Anında çözülen
                </label>
                <input
                  id="singleInstant"
                  name="resolvedInstant"
                  type="number"
                  min="0"
                  placeholder="0"
                  className="form-control form-control-sm"
                  value={singleForm.resolvedInstant}
                  onChange={handleSingleChange}
                />
              </div>

              <div className="col-md-4">
                <label
                  htmlFor="singleComplaint"
                  className="form-label small text-muted"
                >
                  Şikayet
                </label>
                <input
                  id="singleComplaint"
                  name="complaint"
                  type="number"
                  min="0"
                  placeholder="0"
                  className="form-control form-control-sm"
                  value={singleForm.complaint}
                  onChange={handleSingleChange}
                />
              </div>

              <div className="col-md-4">
                <label
                  htmlFor="singleDuration"
                  className="form-label small text-muted"
                >
                  Kurum içi süre (gün)
                </label>
                <input
                  id="singleDuration"
                  name="durationDays"
                  type="number"
                  min="0"
                  placeholder="0"
                  className="form-control form-control-sm"
                  value={singleForm.durationDays}
                  onChange={handleSingleChange}
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-sm fw-semibold px-3 py-2"
            >
              Kaydet
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default function WeeklyEntryPage() {
  const [searchParams] = useSearchParams();
  const monthParam = searchParams.get("month") || "mayis";
  const preset = useMemo(() => getMonthPreset(monthParam), [monthParam]);

  return (
    <DashboardLayout activePage="weekly-entry">
      <WeeklyEntryContent key={preset.key} preset={preset} />
    </DashboardLayout>
  );
}
