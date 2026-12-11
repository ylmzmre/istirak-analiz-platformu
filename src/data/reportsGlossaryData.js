export const reportCompanyOptions = [
  { value: "isbak", label: "İSBAK AŞ" },
  { value: "metro", label: "Metro İstanbul" },
  { value: "igdas", label: "İGDAŞ" },
];

export const reportPeriodOptions = [
  { value: "2019-2026", label: "2019–2026" },
  { value: "2023-2026", label: "2023–2026" },
];

export const metricGlossaryItems = [
  {
    term: "Anında çözüm oranı",
    formula: "Anında çözülen ÷ toplam başvuru",
  },
  {
    term: "Birime iletilen",
    formula: "Toplam başvuru − anında çözülen",
  },
  {
    term: "Şikayet / 100 başvuru",
    formula: "Şikayet ÷ toplam başvuru × 100",
  },
  {
    term: "Şikayet oranı",
    formula: "Şikayet ÷ birime iletilen geri bildirim",
  },
  {
    term: "Ort. kurum içi süre",
    formula: "Yıllık ortalama çözüm süresi (gün)",
  },
  {
    term: "Diğer kanallar",
    formula: "CİMER, sosyal medya, infomail, santral; toplama dahil değil",
  },
];

export const reportsByCompany = {
  isbak: {
    name: "İSBAK AŞ",
    sourceFile: "İSBAK_AŞ_153_Takip_Sistemi.xlsx",
    periods: {
      "2019-2026": {
        reportTitle: "İSBAK AŞ · 153 Geri Bildirim Raporu",
        dateRangeSubtext: "2019 – Ekim 2026 · 2026 kısmi yıl (44 / 52 hafta)",
        kpis: {
          totalApplications: "14.696",
          instantResolution: "%57,2",
          complaints: "5.829",
          internalDuration: "18,3 gün",
        },
        highlights: [
          "Başvuru 2024'te 4.945'e çıktı, 2026'da 1.125'e indi",
          "Anında çözüm oranı 2023'te %73,5'e çıktı, 2026'da %35,8",
          "Kurum içi süre 2025'te 75 güne çıktı (aykırı değer)",
          "Şikayetin en büyük payı İTakside (%24,5) ve İstanbulkart (%23,7)",
        ],
        dataNote:
          "2026 kısmi yıl (44/52 hafta); konu toplamı 5.577, şikayet 5.829",
      },
      "2023-2026": {
        reportTitle: "İSBAK AŞ · 153 Geri Bildirim Raporu",
        dateRangeSubtext: "2023 – Ekim 2026 · 2026 kısmi yıl (44 / 52 hafta)",
        kpis: {
          totalApplications: "10.745",
          instantResolution: "%64,1",
          complaints: "3.912",
          internalDuration: "15,4 gün",
        },
        highlights: [
          "2023–2026 döneminde zirve 4.945 başvuru ile 2024'te görüldü",
          "Anında çözüm oranı 2023–2026 döneminde %64,1 seviyesinde",
          "Kurum içi süre 2025'te 75 güne çıktı (aykırı değer)",
          "2026 yılı ilk 10 ayında toplam 1.125 başvuru kaydedildi",
        ],
        dataNote: "2026 kısmi yıl (44/52 hafta); 2023–2026 alt kümesi özeti",
      },
    },
  },
  metro: {
    name: "Metro İstanbul",
    sourceFile: "METRO_ANALIZ_2019-2026.xlsx",
    periods: {
      "2019-2026": {
        reportTitle: "Metro İstanbul · 153 Geri Bildirim Raporu",
        dateRangeSubtext: "2019 – Ekim 2026 · 2026 kısmi yıl (44 / 52 hafta)",
        kpis: {
          totalApplications: "38.420",
          instantResolution: "%61,3",
          complaints: "12.717",
          internalDuration: "9,4 gün",
        },
        highlights: [
          "Başvuru hacmi 2025'te 8.950 ile dönem zirvesine ulaştı",
          "Anında çözüm oranı %61,3 ile genel ortalamanın üzerinde",
          "Ortalama kurum içi çözüm süresi 9,4 gün seviyesinde",
          "Şikayetlerde sefer sıklığı ve istasyon erişim başlıkları öne çıkıyor",
        ],
        dataNote: "2026 kısmi yıl (44/52 hafta); doğrulanmış dönem verisi",
      },
      "2023-2026": {
        reportTitle: "Metro İstanbul · 153 Geri Bildirim Raporu",
        dateRangeSubtext: "2023 – Ekim 2026 · 2026 kısmi yıl (44 / 52 hafta)",
        kpis: {
          totalApplications: "27.300",
          instantResolution: "%63,1",
          complaints: "8.940",
          internalDuration: "8,7 gün",
        },
        highlights: [
          "2023–2026 döneminde anında çözüm oranı %63,1 olarak gerçekleşti",
          "Ortalama kurum içi süre 8,7 güne geriledi",
          "2026 ilk 10 ayda 3.410 başvuru işlendi",
        ],
        dataNote: "2026 kısmi yıl (44/52 hafta); 2023–2026 alt kümesi özeti",
      },
    },
  },
  igdas: {
    name: "İGDAŞ",
    sourceFile: "IGDAS_ANALIZ_2019-2026.xlsx",
    periods: {
      "2019-2026": {
        reportTitle: "İGDAŞ · 153 Geri Bildirim Raporu",
        dateRangeSubtext: "2019 – Ekim 2026 · 2026 kısmi yıl (44 / 52 hafta)",
        kpis: {
          totalApplications: "27.910",
          instantResolution: "%66,8",
          complaints: "6.250",
          internalDuration: "7,2 gün",
        },
        highlights: [
          "Anında çözüm oranı %66,8 ile yüksek performans sergiliyor",
          "Ortalama kurum içi çözüm süresi 7,2 gün",
          "Abonelik/sözleşme ve fatura/sayaç konuları en yüksek paya sahip",
        ],
        dataNote: "2026 kısmi yıl (44/52 hafta); doğrulanmış dönem verisi",
      },
      "2023-2026": {
        reportTitle: "İGDAŞ · 153 Geri Bildirim Raporu",
        dateRangeSubtext: "2023 – Ekim 2026 · 2026 kısmi yıl (44 / 52 hafta)",
        kpis: {
          totalApplications: "21.460",
          instantResolution: "%69,2",
          complaints: "4.310",
          internalDuration: "6,8 gün",
        },
        highlights: [
          "2023–2026 döneminde anında çözüm oranı %69,2'ye yükseldi",
          "Ortalama kurum içi süre 6,8 gün olarak ölçüldü",
        ],
        dataNote: "2026 kısmi yıl (44/52 hafta); 2023–2026 alt kümesi özeti",
      },
    },
  },
};
