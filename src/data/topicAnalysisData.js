export const topicCompanyOptions = [
  { value: "isbak", label: "İSBAK AŞ" },
  { value: "metro", label: "Metro İstanbul" },
  { value: "igdas", label: "İGDAŞ" },
];

export const topicPeriodOptions = [
  { value: "2019-2026", label: "2019–2026" },
  { value: "2023-2026", label: "2023–2026" },
];

export const commonCategoryOptions = [
  "Kart / bilet sistemi",
  "Teknik ekipman",
  "Saha bakım",
  "Personel davranışı",
  "Operasyon ve planlama",
  "Diğer",
];

export const topicAnalysisByCompany = {
  isbak: {
    name: "İSBAK AŞ",
    shortName: "İSBAK",
    sourceFile: "İSBAK_AŞ_153_Takip_Sistemi.xlsx",
    periods: {
      "2019-2026": {
        totalComplaints: 5577,
        topics: [
          {
            id: "itaksi",
            label: "İTakside",
            count: 1366,
            shareText: "%24,5",
            sharePct: 24.5,
          },
          {
            id: "istanbulkart",
            label: "İstanbulkart",
            count: 1322,
            shareText: "%23,7",
            sharePct: 23.7,
          },
          {
            id: "ulasim-planlama",
            label: "Ulaşım Planlama",
            count: 1156,
            shareText: "%20,7",
            sharePct: 20.7,
          },
          {
            id: "bakim-onarim",
            label: "Bakım Onarım",
            count: 703,
            shareText: "%12,6",
            sharePct: 12.6,
          },
          {
            id: "personel-arac",
            label: "Personel/Hizmet Aracı",
            count: 616,
            shareText: "%11,0",
            sharePct: 11.0,
          },
          {
            id: "diger",
            label: "Diğer konular",
            count: 414,
            shareText: "%7,4",
            sharePct: 7.4,
          },
        ],
        mappings: [
          {
            id: "talimat-noktasi-ariza",
            subTopic: "Talimat Noktası Arıza",
            category: "Kart / bilet sistemi",
          },
          {
            id: "arac-kamerasi",
            subTopic: "Araç Kamerası",
            category: "Teknik ekipman",
          },
          {
            id: "montaj-islemleri-itaksi",
            subTopic: "Montaj İşlemleri (İTakside)",
            category: "Teknik ekipman",
          },
          {
            id: "akilli-geri-donusum",
            subTopic: "Akıllı Geri Dönüşüm Konteyneri",
            category: "Saha bakım",
          },
          {
            id: "personel-davranisi",
            subTopic: "Personel Davranışı",
            category: "Personel davranışı",
          },
        ],
      },
      "2023-2026": {
        totalComplaints: 3840,
        topics: [
          {
            id: "istanbulkart",
            label: "İstanbulkart",
            count: 1020,
            shareText: "%26,6",
            sharePct: 26.6,
          },
          {
            id: "itaksi",
            label: "İTakside",
            count: 910,
            shareText: "%23,7",
            sharePct: 23.7,
          },
          {
            id: "ulasim-planlama",
            label: "Ulaşım Planlama",
            count: 745,
            shareText: "%19,4",
            sharePct: 19.4,
          },
          {
            id: "bakim-onarim",
            label: "Bakım Onarım",
            count: 480,
            shareText: "%12,5",
            sharePct: 12.5,
          },
          {
            id: "personel-arac",
            label: "Personel/Hizmet Aracı",
            count: 365,
            shareText: "%9,5",
            sharePct: 9.5,
          },
          {
            id: "diger",
            label: "Diğer konular",
            count: 290,
            shareText: "%7,6",
            sharePct: 7.6,
          },
        ],
        mappings: [
          {
            id: "talimat-noktasi-ariza",
            subTopic: "Talimat Noktası Arıza",
            category: "Kart / bilet sistemi",
          },
          {
            id: "arac-kamerasi",
            subTopic: "Araç Kamerası",
            category: "Teknik ekipman",
          },
          {
            id: "montaj-islemleri-itaksi",
            subTopic: "Montaj İşlemleri (İTakside)",
            category: "Teknik ekipman",
          },
          {
            id: "akilli-geri-donusum",
            subTopic: "Akıllı Geri Dönüşüm Konteyneri",
            category: "Saha bakım",
          },
          {
            id: "personel-davranisi",
            subTopic: "Personel Davranışı",
            category: "Personel davranışı",
          },
        ],
      },
    },
  },
  metro: {
    name: "Metro İstanbul",
    shortName: "Metro İstanbul",
    sourceFile: "METRO_ANALIZ_2019-2026.xlsx",
    periods: {
      "2019-2026": {
        totalComplaints: 12717,
        topics: [
          {
            id: "sefer-sikligi",
            label: "Sefer Sıklığı ve Gecikme",
            count: 3890,
            shareText: "%30,6",
            sharePct: 30.6,
          },
          {
            id: "istasyon-erisim",
            label: "İstasyon ve Asansör/Yürüyen Merdiven",
            count: 2940,
            shareText: "%23,1",
            sharePct: 23.1,
          },
          {
            id: "guvenlik-anons",
            label: "Güvenlik ve Bilgilendirme",
            count: 2210,
            shareText: "%17,4",
            sharePct: 17.4,
          },
          {
            id: "iklimlendirme",
            label: "İklimlendirme ve Konfor",
            count: 1680,
            shareText: "%13,2",
            sharePct: 13.2,
          },
          {
            id: "personel",
            label: "Personel İletişimi",
            count: 1120,
            shareText: "%8,8",
            sharePct: 8.8,
          },
          {
            id: "diger",
            label: "Diğer konular",
            count: 877,
            shareText: "%6,9",
            sharePct: 6.9,
          },
        ],
        mappings: [
          {
            id: "sefer-araligi",
            subTopic: "Yoğun Saat Sefer Aralığı",
            category: "Operasyon ve planlama",
          },
          {
            id: "yuruyen-merdiven",
            subTopic: "Yürüyen Merdiven Bakım",
            category: "Saha bakım",
          },
          {
            id: "istasyon-ekran",
            subTopic: "Peron Bilgi Ekranları",
            category: "Teknik ekipman",
          },
          {
            id: "personel-davranisi",
            subTopic: "Personel Davranışı",
            category: "Personel davranışı",
          },
        ],
      },
      "2023-2026": {
        totalComplaints: 8940,
        topics: [
          {
            id: "sefer-sikligi",
            label: "Sefer Sıklığı ve Gecikme",
            count: 2710,
            shareText: "%30,3",
            sharePct: 30.3,
          },
          {
            id: "istasyon-erisim",
            label: "İstasyon ve Asansör/Yürüyen Merdiven",
            count: 2120,
            shareText: "%23,7",
            sharePct: 23.7,
          },
          {
            id: "guvenlik-anons",
            label: "Güvenlik ve Bilgilendirme",
            count: 1580,
            shareText: "%17,7",
            sharePct: 17.7,
          },
          {
            id: "iklimlendirme",
            label: "İklimlendirme ve Konfor",
            count: 1150,
            shareText: "%12,9",
            sharePct: 12.9,
          },
          {
            id: "personel",
            label: "Personel İletişimi",
            count: 780,
            shareText: "%8,7",
            sharePct: 8.7,
          },
          {
            id: "diger",
            label: "Diğer konular",
            count: 600,
            shareText: "%6,7",
            sharePct: 6.7,
          },
        ],
        mappings: [
          {
            id: "sefer-araligi",
            subTopic: "Yoğun Saat Sefer Aralığı",
            category: "Operasyon ve planlama",
          },
          {
            id: "yuruyen-merdiven",
            subTopic: "Yürüyen Merdiven Bakım",
            category: "Saha bakım",
          },
          {
            id: "istasyon-ekran",
            subTopic: "Peron Bilgi Ekranları",
            category: "Teknik ekipman",
          },
          {
            id: "personel-davranisi",
            subTopic: "Personel Davranışı",
            category: "Personel davranışı",
          },
        ],
      },
    },
  },
  igdas: {
    name: "İGDAŞ",
    shortName: "İGDAŞ",
    sourceFile: "IGDAS_ANALIZ_2019-2026.xlsx",
    periods: {
      "2019-2026": {
        totalComplaints: 6250,
        topics: [
          {
            id: "abonelik-sozlesme",
            label: "Abonelik ve Sözleşme",
            count: 1875,
            shareText: "%30,0",
            sharePct: 30.0,
          },
          {
            id: "fatura-sayac",
            label: "Fatura ve Sayaç Okuma",
            count: 1560,
            shareText: "%25,0",
            sharePct: 25.0,
          },
          {
            id: "acma-kapama",
            label: "Gaz Açma / Kapama Randevu",
            count: 1190,
            shareText: "%19,0",
            sharePct: 19.0,
          },
          {
            id: "proje-tesisat",
            label: "İç Tesisat ve Proje Onayı",
            count: 875,
            shareText: "%14,0",
            sharePct: 14.0,
          },
          {
            id: "saha-ekip",
            label: "Saha Ekip Bilgilendirme",
            count: 450,
            shareText: "%7,2",
            sharePct: 7.2,
          },
          {
            id: "diger",
            label: "Diğer konular",
            count: 300,
            shareText: "%4,8",
            sharePct: 4.8,
          },
        ],
        mappings: [
          {
            id: "sayac-okuma",
            subTopic: "Sayaç Endeks Bildirimi",
            category: "Teknik ekipman",
          },
          {
            id: "randevu-planlama",
            subTopic: "Randevu Saat Penceresi",
            category: "Operasyon ve planlama",
          },
          {
            id: "saha-kontrol",
            subTopic: "Saha Hat Kontrolü",
            category: "Saha bakım",
          },
        ],
      },
      "2023-2026": {
        totalComplaints: 4310,
        topics: [
          {
            id: "abonelik-sozlesme",
            label: "Abonelik ve Sözleşme",
            count: 1290,
            shareText: "%29,9",
            sharePct: 29.9,
          },
          {
            id: "fatura-sayac",
            label: "Fatura ve Sayaç Okuma",
            count: 1080,
            shareText: "%25,1",
            sharePct: 25.1,
          },
          {
            id: "acma-kapama",
            label: "Gaz Açma / Kapama Randevu",
            count: 820,
            shareText: "%19,0",
            sharePct: 19.0,
          },
          {
            id: "proje-tesisat",
            label: "İç Tesisat ve Proje Onayı",
            count: 590,
            shareText: "%13,7",
            sharePct: 13.7,
          },
          {
            id: "saha-ekip",
            label: "Saha Ekip Bilgilendirme",
            count: 320,
            shareText: "%7,4",
            sharePct: 7.4,
          },
          {
            id: "diger",
            label: "Diğer konular",
            count: 210,
            shareText: "%4,9",
            sharePct: 4.9,
          },
        ],
        mappings: [
          {
            id: "sayac-okuma",
            subTopic: "Sayaç Endeks Bildirimi",
            category: "Teknik ekipman",
          },
          {
            id: "randevu-planlama",
            subTopic: "Randevu Saat Penceresi",
            category: "Operasyon ve planlama",
          },
          {
            id: "saha-kontrol",
            subTopic: "Saha Hat Kontrolü",
            category: "Saha bakım",
          },
        ],
      },
    },
  },
};
