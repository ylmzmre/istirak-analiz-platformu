import { useRef, useState } from "react";
import {
  ArrowCounterclockwise,
  ArrowRight,
  Check2Circle,
  CheckCircleFill,
  CloudUpload,
  Download,
  ExclamationTriangleFill,
  FileEarmarkExcel,
  FileEarmarkSpreadsheet,
} from "react-bootstrap-icons";
import DashboardLayout from "../components/DashboardLayout";
import "../assets/css/ExcelUploadPage.css";

const validationResults = [
  {
    type: "valid",
    text: "Toplam = Anlık + Birime iletilen (14.696 = 8.409 + 6.287)",
  },
  { type: "valid", text: "Birime iletilen = 4 türün toplamı (6.287)" },
  {
    type: "valid",
    text: "Diğer kanallar (CİMER vb.) toplama dahil değil",
  },
  { type: "warning", text: "2026: 45–48. haftalar boş" },
  {
    type: "warning",
    text: "Konu toplamı 5.577, şikayet 5.829; 2026 hiyerarşisi eksik",
  },
  {
    type: "warning",
    text: "Aksiyon sayfasında #NAME? formül hataları var",
  },
  {
    type: "warning",
    text: "Vatandaşa yansıyan süre 0; kurum içi süre kullanıldı",
  },
];

const pageMappings = [
  ["Ham Veri Girişi + 2026 Haftalık", "Genel bakış, Firma detayı"],
  ["Yıllık Dağılım ve Şikayet Oranı", "Firma detayı"],
  ["Öne Çıkan Başvurular ve Aksiyon", "Konu analizi, Aksiyon takibi"],
  ["Yıllık Çözüm Süresi", "Süre analizi"],
];

function downloadTemplate() {
  const headers = [
    "İştirak Adı",
    "Sektör",
    "Pay Oranı",
    "Portföy Değeri",
    "Durum",
  ];
  const csv = `\uFEFF${headers.join(";")}\r\n`;
  const url = URL.createObjectURL(
    new Blob([csv], { type: "text/csv;charset=utf-8" }),
  );
  const downloadLink = document.createElement("a");
  downloadLink.href = url;
  downloadLink.download = "istirak-yukleme-sablonu.csv";
  downloadLink.click();
  URL.revokeObjectURL(url);
}

export default function ExcelUploadPage() {
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [message, setMessage] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const processFile = (file) => {
    if (!file) return;

    if (!/\.(xlsx|xls|xlsm)$/i.test(file.name)) {
      setSelectedFile(null);
      setMessage("Lütfen .xlsx, .xls veya .xlsm uzantılı bir dosya seçin.");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    setSelectedFile(file);
    setMessage("Dosya seçildi. İçerik henüz sunucuya gönderilmedi.");
  };

  const handleFileChange = (event) => {
    processFile(event.target.files?.[0]);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    processFile(event.dataTransfer.files?.[0]);
  };

  const resetUpload = () => {
    setSelectedFile(null);
    setMessage("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleComplete = () => {
    if (!selectedFile) {
      setMessage("Devam etmek için önce bir Excel dosyası seçin.");
      return;
    }

    setMessage(
      "Dosya seçildi ancak kalıcı yükleme için sunucu bağlantısı henüz yapılandırılmadı.",
    );
  };

  return (
    <DashboardLayout activePage="excel-upload">
      <div className="container-fluid px-4 py-4 excel-upload-page">
        <header className="mb-3">
          <h1 className="h4 fw-bold mb-1">Excel&apos;den veri yükle</h1>
          <p className="text-muted small mb-0">
            Dosyayı yükleyin, doğrulama sonucunu inceleyin, yüklemeyi tamamlayın
          </p>
        </header>

        <nav
          className="excel-upload-tabs d-flex flex-wrap gap-2 mb-3"
          aria-label="Veri giriş yöntemleri"
        >
          <button
            className="btn btn-primary btn-sm fw-semibold"
            type="button"
            aria-current="page"
          >
            Excel&apos;den yükle
          </button>
          <button
            className="btn btn-outline-secondary btn-sm fw-semibold"
            type="button"
            disabled
          >
            Haftalık tablo
          </button>
          <button
            className="btn btn-outline-secondary btn-sm fw-semibold"
            type="button"
            disabled
          >
            Tek kayıt formu
          </button>
        </nav>

        <div className="row g-3">
          <div className="col-lg-6">
            <section className="card border-0 shadow-sm rounded-3 mb-3">
              <div className="card-body p-3 p-sm-4">
                <h2 className="h6 fw-bold mb-3 d-flex align-items-center gap-2">
                  <FileEarmarkSpreadsheet
                    size={16}
                    className="text-primary flex-shrink-0"
                    aria-hidden="true"
                  />
                  <span>1 · Çalışma kitabı</span>
                </h2>

                <div
                  className={`excel-file-dropzone d-flex flex-column align-items-center justify-content-center p-3 text-center mb-2 ${
                    isDragging
                      ? "border-primary bg-primary bg-opacity-10"
                      : "bg-light"
                  }`}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                >
                  <input
                    ref={fileInputRef}
                    className="visually-hidden"
                    type="file"
                    accept=".xlsx,.xls,.xlsm"
                    onChange={handleFileChange}
                    aria-label="Excel dosyası seç"
                  />

                  <div className="mb-2 text-primary">
                    {selectedFile ? (
                      <FileEarmarkExcel size={28} aria-hidden="true" />
                    ) : (
                      <CloudUpload size={28} aria-hidden="true" />
                    )}
                  </div>

                  <strong className="small d-block">
                    {selectedFile ? selectedFile.name : "Henüz dosya seçilmedi"}
                  </strong>
                  <p className="text-muted small my-2">
                    {selectedFile
                      ? `${(selectedFile.size / 1024 / 1024).toFixed(2)} MB · Analiz bekliyor`
                      : "Dosyayı buraya sürükleyin veya seçin (.xlsx, .xls, .xlsm)"}
                  </p>

                  <div className="d-flex flex-wrap justify-content-center gap-2">
                    <button
                      className="btn btn-primary btn-sm fw-semibold d-inline-flex align-items-center gap-2"
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <CloudUpload size={15} aria-hidden="true" />
                      <span>Dosya seç</span>
                    </button>
                    <button
                      className="btn btn-outline-secondary btn-sm fw-semibold d-inline-flex align-items-center gap-2"
                      type="button"
                      onClick={downloadTemplate}
                    >
                      <Download size={15} aria-hidden="true" />
                      <span>Şablonu indir</span>
                    </button>
                  </div>
                </div>

                <small className="text-muted">
                  Şablon, Excel ile açılabilen CSV biçiminde indirilir.
                </small>
              </div>
            </section>

            <section className="card border-0 shadow-sm rounded-3">
              <div className="card-body p-3 p-sm-4">
                <h2 className="h6 fw-bold mb-3">
                  Excel sayfası → platform ekranı
                </h2>
                <ul className="list-group list-group-flush">
                  {pageMappings.map(([sheet, destination], index) => (
                    <li
                      className={`list-group-item px-0 py-2 d-flex flex-column flex-sm-row justify-content-sm-between align-items-sm-center gap-1 small ${
                        index === pageMappings.length - 1
                          ? "border-bottom-0 pb-0"
                          : ""
                      }`}
                      key={sheet}
                    >
                      <span className="text-muted">{sheet}</span>
                      <strong className="d-inline-flex align-items-center gap-1">
                        <ArrowRight
                          size={13}
                          className="text-primary flex-shrink-0"
                          aria-hidden="true"
                        />
                        <span>{destination}</span>
                      </strong>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

          <div className="col-lg-6">
            <section className="card border-0 shadow-sm rounded-3 h-100">
              <div className="card-body p-3 p-sm-4 d-flex flex-column">
                <h2 className="h6 fw-bold mb-3">2 · Doğrulama sonucu</h2>

                <ul className="list-unstyled d-flex flex-column gap-2 mb-3">
                  {validationResults.map((result) => {
                    const isValid = result.type === "valid";
                    return (
                      <li
                        className={`d-flex align-items-start gap-2 p-2 rounded-2 small ${
                          isValid
                            ? "bg-success bg-opacity-10 text-success-emphasis"
                            : "bg-warning bg-opacity-10 text-warning-emphasis"
                        }`}
                        key={result.text}
                      >
                        {isValid ? (
                          <CheckCircleFill
                            size={15}
                            className="text-success mt-1 flex-shrink-0"
                            aria-hidden="true"
                          />
                        ) : (
                          <ExclamationTriangleFill
                            size={15}
                            className="text-warning mt-1 flex-shrink-0"
                            aria-hidden="true"
                          />
                        )}
                        <span>{result.text}</span>
                      </li>
                    );
                  })}
                </ul>

                <p className="text-muted small mb-3">
                  Aynı döneme elle girilmiş veri varsa kayıt çakışır;
                  kaydetmeden önce hangisinin geçerli olacağı sorulur. Dosya
                  seçimi şu an yalnızca arayüz önizlemesidir; sunucuya yükleme
                  ve doğrulama servisi bağlı değildir.
                </p>

                {message && (
                  <div className="alert alert-info py-2 small" role="status">
                    {message}
                  </div>
                )}

                <div className="d-flex flex-wrap gap-2 mt-auto pt-2">
                  <button
                    className="btn btn-primary btn-sm fw-semibold d-inline-flex align-items-center gap-2"
                    type="button"
                    onClick={handleComplete}
                    disabled={!selectedFile}
                  >
                    <Check2Circle size={15} aria-hidden="true" />
                    <span>Yüklemeyi tamamla</span>
                  </button>
                  <button
                    className="btn btn-outline-secondary btn-sm fw-semibold d-inline-flex align-items-center gap-2"
                    type="button"
                    onClick={resetUpload}
                  >
                    <ArrowCounterclockwise size={15} aria-hidden="true" />
                    <span>Düzelt ve yeniden yükle</span>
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
