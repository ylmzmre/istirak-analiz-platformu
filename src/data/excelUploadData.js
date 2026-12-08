export const validationResults = [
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

export const pageMappings = [
  ["Ham Veri Girişi + 2026 Haftalık", "Genel bakış, Firma detayı"],
  ["Yıllık Dağılım ve Şikayet Oranı", "Firma detayı"],
  ["Öne Çıkan Başvurular ve Aksiyon", "Konu analizi, Aksiyon takibi"],
  ["Yıllık Çözüm Süresi", "Süre analizi"],
];

export const templateHeaders = [
  "İştirak Adı",
  "Sektör",
  "Pay Oranı",
  "Portföy Değeri",
  "Durum",
];
