export const ACCEPTED_EXCEL_EXTENSIONS = [".xlsx", ".xls"];

export const excelCompanyOptions = [
  "İSBAK AŞ",
  "Metro İstanbul",
  "İGDAŞ",
  "İSPARK",
  "Ağaç AŞ",
  "Medya AŞ",
  "İSTON",
];

export const excelPeriodOptions = [
  "2026-12 (Aralık)",
  "2026-11 (Kasım)",
  "2026-10 (Ekim)",
  "2026 Yılı Geneli",
  "2019–2026 Dönemi",
];

export const defaultCompanySelection = excelCompanyOptions[0];
export const defaultPeriodSelection = excelPeriodOptions[0];

export const excelTemplateColumns = [
  {
    name: "Hafta",
    description: "Hafta bilgisi veya tarih aralığı (örn. 2026 · 50. Hafta)",
    required: true,
  },
  {
    name: "Gelen başvuru",
    description: "İlgili haftada sisteme düşen toplam başvuru adedi",
    required: true,
  },
  {
    name: "Anında çözülen",
    description: "İlk temas veya anında yanıtlanan başvuru sayısı",
    required: true,
  },
  {
    name: "Ort. süre (gün)",
    description: "Kurum içi ortalama çözüm süresi (gün cinsinden)",
    required: false,
  },
  {
    name: "Şikayet",
    description: "İlgili döneme ait şikayet kaydı adedi",
    required: false,
  },
];

export const excelUploadGuidelines = [
  "Yalnızca .xlsx veya .xls uzantılı şablon dosyaları kabul edilir.",
  "Sayısal alanlarda metin veya özel karakter yerine düz sayı kullanın.",
  "Eksik haftalar boş bırakılabilir; yükleme sonrası önizlemede görünür.",
];

export const excelChecklistItems = [
  "İştirak / Firma seçiminin doğru olduğunu kontrol edin",
  "Dönem bilgisinin yüklenen dosya ile eşleştiğini doğrulayın",
  "Formül hatası (#NAME?, #VALUE?, #REF!) içermeyen sayfaları yükleyin",
];
