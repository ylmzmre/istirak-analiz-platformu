export const durationCompanyOptions = [
  { value: "isbak", label: "İSBAK AŞ" },
  { value: "metro", label: "Metro İstanbul" },
  { value: "igdas", label: "İGDAŞ" },
];

export const durationPeriodOptions = [
  { value: "2019-2026", label: "2019–2026" },
  { value: "2023-2026", label: "2023–2026" },
];

export const durationAnalysisByCompany = {
  isbak: {
    name: "İSBAK AŞ",
    shortName: "İSBAK",
    sourceFile: "İSBAK_AŞ_153_Takip_Sistemi.xlsx",
    targetDays: 15,
    periods: {
      "2019-2026": {
        yearlySeries: [
          { year: "2019", days: 5, label: "5", status: "normal" },
          { year: "2020", days: 7, label: "7", status: "normal" },
          { year: "2021", days: 6, label: "6", status: "normal" },
          { year: "2022", days: 6, label: "6", status: "normal" },
          { year: "2023", days: 10, label: "10", status: "normal" },
          { year: "2024", days: 23, label: "23", status: "alert" },
          { year: "2025", days: 75, label: "75", status: "alert" },
          { year: "2026", days: 14.3, label: "14,3", status: "normal" },
        ],
        chartFootnote:
          "Süre hacimle zayıf ilişkili (r = 0,29); 2025 aykırı değer. Kırmızı: hedefin üstünde veya aykırı.",
        companyBenchmarks: [
          {
            id: "metro",
            company: "Metro İstanbul",
            days: 9.4,
            label: "9,4",
            withinTarget: true,
          },
          {
            id: "igdas",
            company: "İGDAŞ",
            days: 7.2,
            label: "7,2",
            withinTarget: true,
          },
          {
            id: "isbak",
            company: "İSBAK AŞ",
            days: 18.3,
            label: "18,3",
            withinTarget: false,
          },
          {
            id: "ispark",
            company: "İSPARK",
            days: 21.6,
            label: "21,6",
            withinTarget: false,
          },
          {
            id: "isfalt",
            company: "İSFALT",
            days: 31.0,
            label: "31,0",
            withinTarget: false,
          },
        ],
        priorityActions: [
          { id: 1, title: "İSBAK · İTaksi", badge: "şikayetin %24,5'i" },
          { id: 2, title: "İSBAK · süre sıçraması", badge: "2025: 75 gün" },
          { id: 3, title: "İSPARK · süre", badge: "hedef 15 günü aştı" },
          { id: 4, title: "İSFALT · süre", badge: "hedefin 2 katı" },
        ],
        actionsNote: "İSBAK maddeleri Excel'den; diğerleri örnektir.",
      },
      "2023-2026": {
        yearlySeries: [
          { year: "2023", days: 10, label: "10", status: "normal" },
          { year: "2024", days: 23, label: "23", status: "alert" },
          { year: "2025", days: 75, label: "75", status: "alert" },
          { year: "2026", days: 14.3, label: "14,3", status: "normal" },
        ],
        chartFootnote:
          "2023–2026 görünümü: 2024 ve 2025 yıllarında hedef süre aşıldı; 2026'da 14,3 güne indi.",
        companyBenchmarks: [
          {
            id: "metro",
            company: "Metro İstanbul",
            days: 8.7,
            label: "8,7",
            withinTarget: true,
          },
          {
            id: "igdas",
            company: "İGDAŞ",
            days: 6.8,
            label: "6,8",
            withinTarget: true,
          },
          {
            id: "isbak",
            company: "İSBAK AŞ",
            days: 15.4,
            label: "15,4",
            withinTarget: false,
          },
          {
            id: "ispark",
            company: "İSPARK",
            days: 19.9,
            label: "19,9",
            withinTarget: false,
          },
          {
            id: "isfalt",
            company: "İSFALT",
            days: 28.4,
            label: "28,4",
            withinTarget: false,
          },
        ],
        priorityActions: [
          { id: 1, title: "İSBAK · süre sıçraması", badge: "2025: 75 gün" },
          {
            id: 2,
            title: "İSBAK · 2026 hedef takibi",
            badge: "14,3 gün (sınırda)",
          },
          { id: 3, title: "İSPARK · süre", badge: "hedef 15 günü aştı" },
          { id: 4, title: "İSFALT · süre", badge: "hedefin 2 katı" },
        ],
        actionsNote: "İSBAK maddeleri Excel'den; diğerleri örnektir.",
      },
    },
  },
  metro: {
    name: "Metro İstanbul",
    shortName: "Metro İstanbul",
    sourceFile: "METRO_ANALIZ_2019-2026.xlsx",
    targetDays: 15,
    periods: {
      "2019-2026": {
        yearlySeries: [
          { year: "2019", days: 11.2, label: "11,2", status: "normal" },
          { year: "2020", days: 10.4, label: "10,4", status: "normal" },
          { year: "2021", days: 9.8, label: "9,8", status: "normal" },
          { year: "2022", days: 9.5, label: "9,5", status: "normal" },
          { year: "2023", days: 8.9, label: "8,9", status: "normal" },
          { year: "2024", days: 9.1, label: "9,1", status: "normal" },
          { year: "2025", days: 9.6, label: "9,6", status: "normal" },
          { year: "2026", days: 8.7, label: "8,7", status: "normal" },
        ],
        chartFootnote:
          "Tüm yıllarda 15 günlük hedefin altında seyrediyor; en düşük süre 2026'da (8,7 gün).",
        companyBenchmarks: [
          {
            id: "metro",
            company: "Metro İstanbul",
            days: 9.4,
            label: "9,4",
            withinTarget: true,
          },
          {
            id: "igdas",
            company: "İGDAŞ",
            days: 7.2,
            label: "7,2",
            withinTarget: true,
          },
          {
            id: "isbak",
            company: "İSBAK AŞ",
            days: 18.3,
            label: "18,3",
            withinTarget: false,
          },
          {
            id: "ispark",
            company: "İSPARK",
            days: 21.6,
            label: "21,6",
            withinTarget: false,
          },
          {
            id: "isfalt",
            company: "İSFALT",
            days: 31.0,
            label: "31,0",
            withinTarget: false,
          },
        ],
        priorityActions: [
          {
            id: 1,
            title: "Metro · sefer gecikmeleri",
            badge: "şikayetin %30,6'sı",
          },
          {
            id: 2,
            title: "Metro · yürüyen merdiven",
            badge: "saha bakım planı",
          },
          { id: 3, title: "İSPARK · süre", badge: "hedef 15 günü aştı" },
        ],
        actionsNote: "Öne çıkan başlıklar ve karşılaştırma örnekleri.",
      },
      "2023-2026": {
        yearlySeries: [
          { year: "2023", days: 8.9, label: "8,9", status: "normal" },
          { year: "2024", days: 9.1, label: "9,1", status: "normal" },
          { year: "2025", days: 9.6, label: "9,6", status: "normal" },
          { year: "2026", days: 8.7, label: "8,7", status: "normal" },
        ],
        chartFootnote:
          "2023–2026 döneminde kurum içi süre 8,7–9,6 gün aralığında istikrarlı.",
        companyBenchmarks: [
          {
            id: "metro",
            company: "Metro İstanbul",
            days: 8.7,
            label: "8,7",
            withinTarget: true,
          },
          {
            id: "igdas",
            company: "İGDAŞ",
            days: 6.8,
            label: "6,8",
            withinTarget: true,
          },
          {
            id: "isbak",
            company: "İSBAK AŞ",
            days: 15.4,
            label: "15,4",
            withinTarget: false,
          },
          {
            id: "ispark",
            company: "İSPARK",
            days: 19.9,
            label: "19,9",
            withinTarget: false,
          },
          {
            id: "isfalt",
            company: "İSFALT",
            days: 28.4,
            label: "28,4",
            withinTarget: false,
          },
        ],
        priorityActions: [
          {
            id: 1,
            title: "Metro · yoğun saat sıklığı",
            badge: "operasyon takibi",
          },
          { id: 2, title: "İSFALT · süre", badge: "hedefin 2 katı" },
        ],
        actionsNote: "Öne çıkan başlıklar ve karşılaştırma örnekleri.",
      },
    },
  },
  igdas: {
    name: "İGDAŞ",
    shortName: "İGDAŞ",
    sourceFile: "IGDAS_ANALIZ_2019-2026.xlsx",
    targetDays: 15,
    periods: {
      "2019-2026": {
        yearlySeries: [
          { year: "2019", days: 8.1, label: "8,1", status: "normal" },
          { year: "2020", days: 7.9, label: "7,9", status: "normal" },
          { year: "2021", days: 7.5, label: "7,5", status: "normal" },
          { year: "2022", days: 7.4, label: "7,4", status: "normal" },
          { year: "2023", days: 7.1, label: "7,1", status: "normal" },
          { year: "2024", days: 6.9, label: "6,9", status: "normal" },
          { year: "2025", days: 7.0, label: "7,0", status: "normal" },
          { year: "2026", days: 6.8, label: "6,8", status: "normal" },
        ],
        chartFootnote:
          "İGDAŞ kurum içi süresi tüm yıllarda 15 gün hedefinin belirgin şekilde altında.",
        companyBenchmarks: [
          {
            id: "metro",
            company: "Metro İstanbul",
            days: 9.4,
            label: "9,4",
            withinTarget: true,
          },
          {
            id: "igdas",
            company: "İGDAŞ",
            days: 7.2,
            label: "7,2",
            withinTarget: true,
          },
          {
            id: "isbak",
            company: "İSBAK AŞ",
            days: 18.3,
            label: "18,3",
            withinTarget: false,
          },
          {
            id: "ispark",
            company: "İSPARK",
            days: 21.6,
            label: "21,6",
            withinTarget: false,
          },
          {
            id: "isfalt",
            company: "İSFALT",
            days: 31.0,
            label: "31,0",
            withinTarget: false,
          },
        ],
        priorityActions: [
          {
            id: 1,
            title: "İGDAŞ · abonelik ve sözleşme",
            badge: "şikayetin %30,0'u",
          },
          {
            id: 2,
            title: "İGDAŞ · randevu penceresi",
            badge: "süreç iyileştirme",
          },
          { id: 3, title: "İSFALT · süre", badge: "hedefin 2 katı" },
        ],
        actionsNote: "Öne çıkan başlıklar ve karşılaştırma örnekleri.",
      },
      "2023-2026": {
        yearlySeries: [
          { year: "2023", days: 7.1, label: "7,1", status: "normal" },
          { year: "2024", days: 6.9, label: "6,9", status: "normal" },
          { year: "2025", days: 7.0, label: "7,0", status: "normal" },
          { year: "2026", days: 6.8, label: "6,8", status: "normal" },
        ],
        chartFootnote:
          "2023–2026 döneminde ortalama süre 6,8–7,1 gün bandında.",
        companyBenchmarks: [
          {
            id: "metro",
            company: "Metro İstanbul",
            days: 8.7,
            label: "8,7",
            withinTarget: true,
          },
          {
            id: "igdas",
            company: "İGDAŞ",
            days: 6.8,
            label: "6,8",
            withinTarget: true,
          },
          {
            id: "isbak",
            company: "İSBAK AŞ",
            days: 15.4,
            label: "15,4",
            withinTarget: false,
          },
          {
            id: "ispark",
            company: "İSPARK",
            days: 19.9,
            label: "19,9",
            withinTarget: false,
          },
          {
            id: "isfalt",
            company: "İSFALT",
            days: 28.4,
            label: "28,4",
            withinTarget: false,
          },
        ],
        priorityActions: [
          {
            id: 1,
            title: "İGDAŞ · sayaç endeks bildirimi",
            badge: "teknik takip",
          },
          { id: 2, title: "İSFALT · süre", badge: "hedefin 2 katı" },
        ],
        actionsNote: "Öne çıkan başlıklar ve karşılaştırma örnekleri.",
      },
    },
  },
};
