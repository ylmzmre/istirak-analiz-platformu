import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircleFill,
  FileEarmarkExcel,
  InfoCircleFill,
  Upload,
} from "react-bootstrap-icons";
import DashboardLayout from "../components/DashboardLayout";
import {
  ACCEPTED_EXCEL_EXTENSIONS,
  defaultCompanySelection,
  defaultPeriodSelection,
  excelChecklistItems,
  excelCompanyOptions,
  excelPeriodOptions,
  excelTemplateColumns,
  excelUploadGuidelines,
} from "../data/excelUploadData";

export default function ExcelUploadPage() {
  const fileInputRef = useRef(null);

  const [selectedCompany, setSelectedCompany] = useState(
    defaultCompanySelection,
  );
  const [selectedPeriod, setSelectedPeriod] = useState(defaultPeriodSelection);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [recentUploads, setRecentUploads] = useState([]);

  const handleFileSelection = (file) => {
    if (!file) return;

    const fileName = file.name.toLowerCase();
    const isValidExtension = ACCEPTED_EXCEL_EXTENSIONS.some((ext) =>
      fileName.endsWith(ext),
    );

    if (!isValidExtension) {
      setErrorMessage(
        "Yalnızca .xlsx veya .xls uzantılı Excel dosyaları seçilebilir.",
      );
      setStatusMessage("");
      return;
    }

    setErrorMessage("");
    setSelectedFile(file);
    setStatusMessage(`${file.name} dosyası yükleme için hazır.`);
  };

  const handleFileInputChange = (e) => {
    const file = e.target.files?.[0];
    handleFileSelection(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    handleFileSelection(file);
  };

  const handleUploadSubmit = (e) => {
    e.preventDefault();

    if (!selectedFile) {
      setErrorMessage("Lütfen önce bir Excel dosyası seçin.");
      setStatusMessage("");
      return;
    }

    const nowLabel = new Date().toLocaleTimeString("tr-TR", {
      hour: "2-digit",
      minute: "2-digit",
    });

    const newRecord = {
      id: `${Date.now()}-${selectedFile.name}`,
      company: selectedCompany,
      period: selectedPeriod,
      fileName: selectedFile.name,
      sizeKb: Math.max(1, Math.round(selectedFile.size / 1024)),
      time: nowLabel,
      status: "Önizleme hazır",
    };

    setRecentUploads((prev) => [newRecord, ...prev]);
    setErrorMessage("");
    setStatusMessage(
      `${selectedCompany} (${selectedPeriod}) için "${selectedFile.name}" dosyası kuyruğa alındı.`,
    );
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleResetForm = () => {
    setSelectedCompany(defaultCompanySelection);
    setSelectedPeriod(defaultPeriodSelection);
    setSelectedFile(null);
    setErrorMessage("");
    setStatusMessage("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <DashboardLayout activePage="excel-upload">
      <div className="container-fluid px-4 py-4">
        <header className="mb-4">
          <h1 className="h4 fw-bold mb-1 text-dark">Excel&apos;den yükle</h1>
          <p className="text-muted small mb-0">
            Şablon Excel dosyalarını seçerek dönem bazlı verileri sisteme
            aktarın
          </p>
        </header>

        <nav
          className="excel-upload-tabs d-flex flex-wrap gap-2 mb-3"
          aria-label="Veri giriş yöntemleri"
        >
          <button
            className="btn btn-primary btn-sm fw-semibold px-3 py-2 d-inline-flex align-items-center gap-2"
            type="button"
            aria-current="page"
          >
            <FileEarmarkExcel size={14} aria-hidden="true" />
            <span>Excel&apos;den yükle</span>
          </button>
          <Link
            to="/weekly-entry"
            className="btn btn-outline-secondary bg-white text-dark btn-sm fw-semibold px-3 py-2"
          >
            Haftalık tablo
          </Link>
          <Link
            to="/weekly-entry#tek-kayit-ekle"
            className="btn btn-outline-secondary bg-white text-dark btn-sm fw-semibold px-3 py-2"
          >
            Tek kayıt formu
          </Link>
        </nav>

        {errorMessage && (
          <div
            className="alert alert-danger py-2 small d-flex justify-content-between align-items-center mb-4"
            role="alert"
          >
            <span>{errorMessage}</span>
            <button
              type="button"
              className="btn-close btn-sm"
              aria-label="Kapat"
              onClick={() => setErrorMessage("")}
            />
          </div>
        )}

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

        <div className="row g-3 align-items-start">
          <div className="col-xl-8">
            <form
              onSubmit={handleUploadSubmit}
              className="card border shadow-none rounded-3 mb-3"
            >
              <div className="card-body p-3 p-sm-4">
                <h2 className="h6 fw-bold mb-3 text-dark">Dosya yükleme</h2>

                <div className="row g-3 mb-3">
                  <div className="col-md-6">
                    <label
                      htmlFor="excelCompanySelect"
                      className="form-label small fw-semibold text-dark"
                    >
                      İştirak / Firma
                    </label>
                    <select
                      id="excelCompanySelect"
                      className="form-select form-select-sm"
                      value={selectedCompany}
                      onChange={(e) => setSelectedCompany(e.target.value)}
                    >
                      {excelCompanyOptions.map((company) => (
                        <option key={company} value={company}>
                          {company}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label
                      htmlFor="excelPeriodSelect"
                      className="form-label small fw-semibold text-dark"
                    >
                      Dönem
                    </label>
                    <select
                      id="excelPeriodSelect"
                      className="form-select form-select-sm"
                      value={selectedPeriod}
                      onChange={(e) => setSelectedPeriod(e.target.value)}
                    >
                      {excelPeriodOptions.map((period) => (
                        <option key={period} value={period}>
                          {period}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div
                  className={`border border-2 border-dashed rounded-3 p-4 text-center mb-3 ${
                    isDragging
                      ? "border-primary bg-primary bg-opacity-10"
                      : "border-secondary-subtle bg-light"
                  }`}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                >
                  <Upload
                    size={24}
                    className="text-primary mb-2"
                    aria-hidden="true"
                  />
                  <div className="fw-semibold small text-dark mb-1">
                    Excel dosyasını buraya sürükleyin veya bilgisayarınızdan
                    seçin
                  </div>
                  <div className="text-muted small mb-3">
                    Desteklenen formatlar: .xlsx, .xls
                  </div>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".xlsx,.xls"
                    className="d-none"
                    id="excelFileInput"
                    onChange={handleFileInputChange}
                  />
                  <button
                    type="button"
                    className="btn btn-outline-secondary bg-white text-dark btn-sm fw-semibold px-3 py-2 d-inline-flex align-items-center gap-2"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <FileEarmarkExcel size={14} aria-hidden="true" />
                    <span>Dosya seç</span>
                  </button>

                  {selectedFile && (
                    <div className="mt-3 small fw-semibold text-dark">
                      Seçili dosya: {selectedFile.name} (
                      {Math.max(1, Math.round(selectedFile.size / 1024))} KB)
                    </div>
                  )}
                </div>

                <div className="d-flex flex-wrap gap-2">
                  <button
                    type="submit"
                    className="btn btn-primary btn-sm fw-semibold px-3 py-2 d-inline-flex align-items-center gap-2"
                  >
                    <Upload size={14} aria-hidden="true" />
                    <span>Yüklemeyi başlat</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-secondary bg-white text-dark btn-sm fw-semibold px-3 py-2"
                    onClick={handleResetForm}
                  >
                    Temizle
                  </button>
                </div>
              </div>
            </form>

            <section className="card border shadow-none rounded-3">
              <div className="card-body p-3 p-sm-4">
                <h2 className="h6 fw-bold mb-3 text-dark">
                  Beklenen şablon sütunları
                </h2>
                <div className="table-responsive">
                  <table className="table align-middle mb-0 small">
                    <thead>
                      <tr className="text-muted border-bottom">
                        <th scope="col" className="fw-semibold">
                          Sütun adı
                        </th>
                        <th scope="col" className="fw-semibold">
                          Açıklama
                        </th>
                        <th scope="col" className="fw-semibold">
                          Zorunluluk
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {excelTemplateColumns.map((col) => (
                        <tr key={col.name}>
                          <td className="fw-semibold text-dark">{col.name}</td>
                          <td className="text-muted">{col.description}</td>
                          <td>
                            <span
                              className={`badge rounded-pill px-2 py-1 ${
                                col.required
                                  ? "bg-primary-subtle text-primary"
                                  : "bg-secondary-subtle text-secondary"
                              }`}
                            >
                              {col.required ? "Zorunlu" : "Opsiyonel"}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          </div>

          <div className="col-xl-4">
            <section className="card border shadow-none rounded-3 mb-3">
              <div className="card-body p-3 p-sm-4">
                <h2 className="h6 fw-bold mb-3 text-dark d-flex align-items-center gap-2">
                  <InfoCircleFill size={15} aria-hidden="true" />
                  <span>Yükleme kuralları</span>
                </h2>
                <ul className="list-unstyled small text-muted mb-3">
                  {excelUploadGuidelines.map((rule) => (
                    <li
                      key={rule}
                      className="d-flex align-items-start gap-2 mb-2"
                    >
                      <CheckCircleFill
                        size={14}
                        className="text-success mt-1 flex-shrink-0"
                        aria-hidden="true"
                      />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>

                <div className="border-top pt-3">
                  <div className="small fw-semibold text-dark mb-2">
                    Kontrol listesi
                  </div>
                  {excelChecklistItems.map((item) => (
                    <div key={item} className="small text-muted mb-1">
                      • {item}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {recentUploads.length > 0 && (
              <section className="card border shadow-none rounded-3">
                <div className="card-body p-3 p-sm-4">
                  <h2 className="h6 fw-bold mb-3 text-dark">
                    Oturum yüklemeleri
                  </h2>
                  <ul className="list-group list-group-flush small">
                    {recentUploads.map((item) => (
                      <li
                        key={item.id}
                        className="list-group-item px-0 d-flex justify-content-between align-items-start gap-2"
                      >
                        <div>
                          <div className="fw-semibold text-dark">
                            {item.fileName}
                          </div>
                          <div className="text-muted">
                            {item.company} · {item.period} · {item.sizeKb} KB
                          </div>
                        </div>
                        <span className="badge bg-success-subtle text-success">
                          {item.time}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
