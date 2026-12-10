import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  FileEarmarkExcel,
  PlusCircle,
  Table,
  Trash,
} from "react-bootstrap-icons";
import DashboardLayout from "../components/DashboardLayout";
import {
  getWeeklyEntryPreset,
  weeklyChannelOptions,
  weeklyCompanyOptions,
} from "../data/weeklyEntryData";

function WeeklyEntryWorkspace({ preset }) {
  const [company, setCompany] = useState(preset.defaultCompany);
  const [channel, setChannel] = useState(preset.defaultChannel);
  const [monthValue, setMonthValue] = useState(preset.monthValue);
  const [rows, setRows] = useState(preset.rows);

  const [singleWeekLabel, setSingleWeekLabel] = useState("");
  const [singleIncoming, setSingleIncoming] = useState("");
  const [singleResolved, setSingleResolved] = useState("");
  const [singleAvgDays, setSingleAvgDays] = useState("");
  const [singleComplaints, setSingleComplaints] = useState("");

  const [feedback, setFeedback] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const totals = useMemo(() => {
    const incomingSum = rows.reduce(
      (acc, r) => acc + (Number(r.incomingCount) || 0),
      0,
    );
    const resolvedSum = rows.reduce(
      (acc, r) => acc + (Number(r.instantResolvedCount) || 0),
      0,
    );
    const complaintSum = rows.reduce(
      (acc, r) => acc + (Number(r.complaintCount) || 0),
      0,
    );
    const avgDays =
      rows.length > 0
        ? (
            rows.reduce(
              (acc, r) => acc + (Number(r.avgResolutionDays) || 0),
              0,
            ) / rows.length
          ).toFixed(1)
        : "0.0";
    const resolutionRate =
      incomingSum > 0 ? ((resolvedSum / incomingSum) * 100).toFixed(1) : "0.0";

    return {
      incomingSum,
      resolvedSum,
      complaintSum,
      avgDays,
      resolutionRate,
    };
  }, [rows]);

  const handleRowChange = (id, field, rawValue) => {
    const numericValue =
      rawValue === "" ? 0 : Math.max(0, Number(rawValue) || 0);
    setRows((prev) =>
      prev.map((row) =>
        row.id === id ? { ...row, [field]: numericValue } : row,
      ),
    );
  };

  const handleAddRow = () => {
    const nextIndex = rows.length + 1;
    setRows((prev) => [
      ...prev,
      {
        id: `${monthValue}-w${nextIndex}-${Date.now()}`,
        weekLabel: `${monthValue} · ${nextIndex}. Hafta`,
        incomingCount: 0,
        instantResolvedCount: 0,
        avgResolutionDays: 0,
        complaintCount: 0,
      },
    ]);
  };

  const handleRemoveRow = (id) => {
    if (rows.length <= 1) {
      setErrorMsg("En az bir haftalık satır bulunmalıdır.");
      return;
    }
    setErrorMsg("");
    setRows((prev) => prev.filter((row) => row.id !== id));
  };

  const handleSaveTable = (e) => {
    e.preventDefault();
    setErrorMsg("");
    setFeedback(
      `${company} (${monthValue}) için ${rows.length} haftalık kayıt taslağı kaydedildi.`,
    );
  };

  const handleSingleRecordSubmit = (e) => {
    e.preventDefault();
    const trimmedLabel = singleWeekLabel.trim();
    if (!trimmedLabel) {
      setErrorMsg("Lütfen tek kayıt için hafta etiketi girin.");
      return;
    }

    const incoming = Math.max(0, Number(singleIncoming) || 0);
    const resolved = Math.max(0, Number(singleResolved) || 0);
    const avgDays = Math.max(0, Number(singleAvgDays) || 0);
    const complaints = Math.max(0, Number(singleComplaints) || 0);

    setRows((prev) => [
      ...prev,
      {
        id: `single-${Date.now()}`,
        weekLabel: trimmedLabel,
        incomingCount: incoming,
        instantResolvedCount: resolved,
        avgResolutionDays: avgDays,
        complaintCount: complaints,
      },
    ]);

    setSingleWeekLabel("");
    setSingleIncoming("");
    setSingleResolved("");
    setSingleAvgDays("");
    setSingleComplaints("");
    setErrorMsg("");
    setFeedback(
      `"${trimmedLabel}" kaydı ${company} (${channel}) haftalık tablosuna eklendi.`,
    );
  };

  return (
    <div className="container-fluid px-4 py-4">
      <header className="mb-4">
        <h1 className="h4 fw-bold mb-1 text-dark">Haftalık giriş</h1>
        <p className="text-muted small mb-0">{preset.subtitle}</p>
      </header>

      <nav
        className="d-flex flex-wrap gap-2 mb-3"
        aria-label="Veri giriş yöntemleri"
      >
        <Link
          to="/excel-upload"
          className="btn btn-outline-secondary bg-white text-dark btn-sm fw-semibold px-3 py-2 d-inline-flex align-items-center gap-2"
        >
          <FileEarmarkExcel size={14} aria-hidden="true" />
          <span>Excel&apos;den yükle</span>
        </Link>
        <button
          type="button"
          aria-current="page"
          className="btn btn-primary btn-sm fw-semibold px-3 py-2 d-inline-flex align-items-center gap-2"
        >
          <Table size={14} aria-hidden="true" />
          <span>Haftalık tablo</span>
        </button>
        <a
          href="#tek-kayit-ekle"
          className="btn btn-outline-secondary bg-white text-dark btn-sm fw-semibold px-3 py-2"
        >
          Tek kayıt formu
        </a>
      </nav>

      {errorMsg && (
        <div
          className="alert alert-danger py-2 small d-flex justify-content-between align-items-center mb-4"
          role="alert"
        >
          <span>{errorMsg}</span>
          <button
            type="button"
            className="btn-close btn-sm"
            aria-label="Kapat"
            onClick={() => setErrorMsg("")}
          />
        </div>
      )}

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

      <form
        onSubmit={handleSaveTable}
        className="card border shadow-none rounded-3 mb-4"
      >
        <div className="card-body p-3 p-sm-4">
          <div className="row g-3 mb-4">
            <div className="col-md-4">
              <label
                htmlFor="weeklyCompanySelect"
                className="form-label small fw-semibold text-dark"
              >
                İştirak / Firma
              </label>
              <select
                id="weeklyCompanySelect"
                className="form-select form-select-sm"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              >
                {weeklyCompanyOptions.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-4">
              <label
                htmlFor="weeklyChannelSelect"
                className="form-label small fw-semibold text-dark"
              >
                Kanal
              </label>
              <select
                id="weeklyChannelSelect"
                className="form-select form-select-sm"
                value={channel}
                onChange={(e) => setChannel(e.target.value)}
              >
                {weeklyChannelOptions.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-4">
              <label
                htmlFor="weeklyMonthInput"
                className="form-label small fw-semibold text-dark"
              >
                Ay ({preset.label})
              </label>
              <input
                id="weeklyMonthInput"
                type="month"
                className="form-control form-control-sm"
                value={monthValue}
                onChange={(e) => setMonthValue(e.target.value)}
              />
            </div>
          </div>

          <div className="table-responsive mb-3">
            <table className="table align-middle mb-0 small">
              <thead>
                <tr className="text-muted border-bottom">
                  <th scope="col" className="fw-semibold">
                    Hafta
                  </th>
                  <th scope="col" className="fw-semibold">
                    Gelen başvuru
                  </th>
                  <th scope="col" className="fw-semibold">
                    Anında çözülen
                  </th>
                  <th scope="col" className="fw-semibold">
                    Ort. süre (gün)
                  </th>
                  <th scope="col" className="fw-semibold">
                    Şikayet
                  </th>
                  <th scope="col" className="text-end fw-semibold">
                    İşlem
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id}>
                    <td className="fw-semibold text-dark">{row.weekLabel}</td>
                    <td>
                      <input
                        type="number"
                        min="0"
                        className="form-control form-control-sm"
                        style={{ maxWidth: "130px" }}
                        value={row.incomingCount}
                        onChange={(e) =>
                          handleRowChange(
                            row.id,
                            "incomingCount",
                            e.target.value,
                          )
                        }
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        min="0"
                        className="form-control form-control-sm"
                        style={{ maxWidth: "130px" }}
                        value={row.instantResolvedCount}
                        onChange={(e) =>
                          handleRowChange(
                            row.id,
                            "instantResolvedCount",
                            e.target.value,
                          )
                        }
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        step="0.1"
                        min="0"
                        className="form-control form-control-sm"
                        style={{ maxWidth: "110px" }}
                        value={row.avgResolutionDays}
                        onChange={(e) =>
                          handleRowChange(
                            row.id,
                            "avgResolutionDays",
                            e.target.value,
                          )
                        }
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        min="0"
                        className="form-control form-control-sm"
                        style={{ maxWidth: "110px" }}
                        value={row.complaintCount}
                        onChange={(e) =>
                          handleRowChange(
                            row.id,
                            "complaintCount",
                            e.target.value,
                          )
                        }
                      />
                    </td>
                    <td className="text-end">
                      <button
                        type="button"
                        className="btn btn-outline-secondary bg-white text-dark btn-sm d-inline-flex align-items-center justify-content-center"
                        aria-label={`${row.weekLabel} satırını sil`}
                        onClick={() => handleRemoveRow(row.id)}
                      >
                        <Trash size={14} aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="table-light fw-semibold text-dark">
                  <td>Toplam / Ortalama</td>
                  <td>{totals.incomingSum}</td>
                  <td>
                    {totals.resolvedSum} (%{totals.resolutionRate})
                  </td>
                  <td>{totals.avgDays} gün</td>
                  <td>{totals.complaintSum}</td>
                  <td />
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
            <button
              type="button"
              className="btn btn-outline-secondary bg-white text-dark btn-sm fw-semibold px-3 py-2 d-inline-flex align-items-center gap-2"
              onClick={handleAddRow}
            >
              <PlusCircle size={14} aria-hidden="true" />
              <span>Hafta satırı ekle</span>
            </button>

            <button
              type="submit"
              className="btn btn-primary btn-sm fw-semibold px-4 py-2"
            >
              Haftalık verileri kaydet
            </button>
          </div>
        </div>
      </form>

      <section
        id="tek-kayit-ekle"
        className="card border shadow-none rounded-3"
      >
        <div className="card-body p-3 p-sm-4">
          <h2 className="h6 fw-bold mb-3 text-dark">Tek kayıt ekle</h2>
          <form
            onSubmit={handleSingleRecordSubmit}
            className="row g-3 align-items-end"
          >
            <div className="col-md-4 col-xl-3">
              <label
                htmlFor="singleWeekLabelInput"
                className="form-label small fw-semibold text-dark"
              >
                Hafta etiketi
              </label>
              <input
                id="singleWeekLabelInput"
                type="text"
                className="form-control form-control-sm"
                placeholder="Örn: 2026 · 52. Hafta"
                value={singleWeekLabel}
                onChange={(e) => setSingleWeekLabel(e.target.value)}
              />
            </div>

            <div className="col-6 col-md-2 col-xl-2">
              <label
                htmlFor="singleIncomingInput"
                className="form-label small fw-semibold text-dark"
              >
                Gelen başvuru
              </label>
              <input
                id="singleIncomingInput"
                type="number"
                min="0"
                className="form-control form-control-sm"
                value={singleIncoming}
                onChange={(e) => setSingleIncoming(e.target.value)}
              />
            </div>

            <div className="col-6 col-md-2 col-xl-2">
              <label
                htmlFor="singleResolvedInput"
                className="form-label small fw-semibold text-dark"
              >
                Anında çözülen
              </label>
              <input
                id="singleResolvedInput"
                type="number"
                min="0"
                className="form-control form-control-sm"
                value={singleResolved}
                onChange={(e) => setSingleResolved(e.target.value)}
              />
            </div>

            <div className="col-6 col-md-2 col-xl-2">
              <label
                htmlFor="singleAvgDaysInput"
                className="form-label small fw-semibold text-dark"
              >
                Ort. süre (gün)
              </label>
              <input
                id="singleAvgDaysInput"
                type="number"
                step="0.1"
                min="0"
                className="form-control form-control-sm"
                value={singleAvgDays}
                onChange={(e) => setSingleAvgDays(e.target.value)}
              />
            </div>

            <div className="col-6 col-md-2 col-xl-1">
              <label
                htmlFor="singleComplaintsInput"
                className="form-label small fw-semibold text-dark"
              >
                Şikayet
              </label>
              <input
                id="singleComplaintsInput"
                type="number"
                min="0"
                className="form-control form-control-sm"
                value={singleComplaints}
                onChange={(e) => setSingleComplaints(e.target.value)}
              />
            </div>

            <div className="col-12 col-xl-2 d-grid">
              <button
                type="submit"
                className="btn btn-outline-secondary bg-white text-dark btn-sm fw-semibold py-2"
              >
                Tabloya ekle
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

export default function WeeklyEntryPage() {
  const [searchParams] = useSearchParams();
  const preset = useMemo(
    () => getWeeklyEntryPreset(searchParams.get("month")),
    [searchParams],
  );

  return (
    <DashboardLayout activePage="weekly-entry">
      <WeeklyEntryWorkspace key={preset.key} preset={preset} />
    </DashboardLayout>
  );
}
