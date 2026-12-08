import { useRef, useState } from "react";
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

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!/\.(xlsx|xls|xlsm)$/i.test(file.name)) {
      setSelectedFile(null);
      setMessage("Lütfen .xlsx, .xls veya .xlsm uzantılı bir dosya seçin.");
      event.target.value = "";
      return;
    }

    setSelectedFile(file);
    setMessage("Dosya seçildi. İçerik henüz sunucuya gönderilmedi.");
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
      <div className="container-fluid px-4 excel-upload-page">
        <header className="excel-upload-heading">
          <h1>Excel&apos;den veri yükle</h1>
          <p>Dosyayı yükleyin, doğrulama sonucunu inceleyin, yüklemeyi tamamlayın</p>
        </header>

        <nav className="excel-upload-tabs" aria-label="Veri giriş yöntemleri">
          <button className="btn btn-primary" type="button" aria-current="page">
            Excel&apos;den yükle
          </button>
          <button className="btn btn-outline-secondary" type="button" disabled>
            Haftalık tablo
          </button>
          <button className="btn btn-outline-secondary" type="button" disabled>
            Tek kayıt formu
          </button>
        </nav>

        <div className="row g-3">
          <div className="col-lg-6">
            <section className="card excel-upload-card mb-3">
              <div className="card-body">
                <h2>1 · Çalışma kitabı</h2>
                <div className="excel-file-dropzone">
                  <input
                    ref={fileInputRef}
                    className="visually-hidden"
                    type="file"
                    accept=".xlsx,.xls,.xlsm"
                    onChange={handleFileChange}
                    aria-label="Excel dosyası seç"
                  />
                  <strong>
                    {selectedFile ? selectedFile.name : "Henüz dosya seçilmedi"}
                  </strong>
                  <p>
                    {selectedFile
                      ? `${(selectedFile.size / 1024 / 1024).toFixed(2)} MB · Analiz bekliyor`
                      : "Excel çalışma kitabınızı seçin (.xlsx, .xls, .xlsm)"}
                  </p>
                  <div className="excel-file-actions">
                    <button
                      className="btn btn-primary"
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      Dosya seç
                    </button>
                    <button
                      className="btn btn-outline-secondary"
                      type="button"
                      onClick={downloadTemplate}
                    >
                      Şablonu indir
                    </button>
                  </div>
                </div>
                <small className="text-muted">
                  Şablon, Excel ile açılabilen CSV biçiminde indirilir.
                </small>
              </div>
            </section>

            <section className="card excel-upload-card">
              <div className="card-body">
                <h2>Excel sayfası → platform ekranı</h2>
                <div className="excel-page-mappings">
                  {pageMappings.map(([sheet, destination]) => (
                    <div className="excel-page-mapping" key={sheet}>
                      <span>{sheet}</span>
                      <strong>{destination}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>

          <div className="col-lg-6">
            <section className="card excel-upload-card excel-validation-card">
              <div className="card-body">
                <div className="excel-validation-heading">
                  <h2>2 · Doğrulama sonucu</h2>
                  <span className="badge text-bg-light border">Örnek rapor</span>
                </div>
                <ul className="excel-validation-list">
                  {validationResults.map((result) => (
                    <li
                      className={`excel-validation-item ${result.type}`}
                      key={result.text}
                    >
                      <span aria-hidden="true">
                        {result.type === "valid" ? "✓" : "!"}
                      </span>
                      {result.text}
                    </li>
                  ))}
                </ul>
                <p className="excel-validation-note">
                  Aynı döneme elle girilmiş veri varsa kayıt çakışır; kaydetmeden
                  önce hangisinin geçerli olacağı sorulur. Dosya seçimi şu an
                  yalnızca arayüz önizlemesidir; sunucuya yükleme ve doğrulama
                  servisi bağlı değildir.
                </p>
                {message && (
                  <div className="alert alert-info py-2" role="status">
                    {message}
                  </div>
                )}
                <div className="excel-completion-actions">
                  <button
                    className="btn btn-primary"
                    type="button"
                    onClick={handleComplete}
                    disabled={!selectedFile}
                  >
                    Yüklemeyi tamamla
                  </button>
                  <button
                    className="btn btn-outline-secondary"
                    type="button"
                    onClick={resetUpload}
                  >
                    Düzelt ve yeniden yükle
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
