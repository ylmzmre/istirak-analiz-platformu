export const weeklyCompanyOptions = [
  "İSBAK AŞ",
  "Metro İstanbul",
  "İGDAŞ",
  "İSPARK",
  "Ağaç AŞ",
  "Medya AŞ",
  "İSTON",
];

export const weeklyChannelOptions = [
  "Alo 153 Çağrı Merkezi",
  "Mobil Uygulama",
  "Web Portalı",
  "Sosyal Medya",
  "Kurumsal E-posta",
];

const DEFAULT_ROWS_BY_MONTH = {
  "2026-10": [
    {
      id: "2026-10-w1",
      weekLabel: "2026 · 40. Hafta (Eki)",
      incomingCount: 1420,
      instantResolvedCount: 790,
      avgResolutionDays: 11.4,
      complaintCount: 54,
    },
    {
      id: "2026-10-w2",
      weekLabel: "2026 · 41. Hafta (Eki)",
      incomingCount: 1510,
      instantResolvedCount: 835,
      avgResolutionDays: 12.1,
      complaintCount: 49,
    },
    {
      id: "2026-10-w3",
      weekLabel: "2026 · 42. Hafta (Eki)",
      incomingCount: 1385,
      instantResolvedCount: 740,
      avgResolutionDays: 13.0,
      complaintCount: 61,
    },
    {
      id: "2026-10-w4",
      weekLabel: "2026 · 43. Hafta (Eki)",
      incomingCount: 1465,
      instantResolvedCount: 815,
      avgResolutionDays: 10.8,
      complaintCount: 47,
    },
  ],
  "2026-11": [
    {
      id: "2026-11-w1",
      weekLabel: "2026 · 44. Hafta (Kas)",
      incomingCount: 1340,
      instantResolvedCount: 725,
      avgResolutionDays: 12.5,
      complaintCount: 52,
    },
    {
      id: "2026-11-w2",
      weekLabel: "2026 · 45. Hafta (Kas)",
      incomingCount: 1290,
      instantResolvedCount: 700,
      avgResolutionDays: 11.9,
      complaintCount: 48,
    },
    {
      id: "2026-11-w3",
      weekLabel: "2026 · 46. Hafta (Kas)",
      incomingCount: 1410,
      instantResolvedCount: 760,
      avgResolutionDays: 13.2,
      complaintCount: 57,
    },
    {
      id: "2026-11-w4",
      weekLabel: "2026 · 47. Hafta (Kas)",
      incomingCount: 1360,
      instantResolvedCount: 745,
      avgResolutionDays: 11.6,
      complaintCount: 45,
    },
  ],
  "2026-12": [
    {
      id: "2026-12-w1",
      weekLabel: "2026 · 48. Hafta (Ara)",
      incomingCount: 1210,
      instantResolvedCount: 660,
      avgResolutionDays: 10.9,
      complaintCount: 41,
    },
    {
      id: "2026-12-w2",
      weekLabel: "2026 · 49. Hafta (Ara)",
      incomingCount: 1180,
      instantResolvedCount: 645,
      avgResolutionDays: 11.2,
      complaintCount: 39,
    },
    {
      id: "2026-12-w3",
      weekLabel: "2026 · 50. Hafta (Ara)",
      incomingCount: 0,
      instantResolvedCount: 0,
      avgResolutionDays: 0,
      complaintCount: 0,
    },
    {
      id: "2026-12-w4",
      weekLabel: "2026 · 51. Hafta (Ara)",
      incomingCount: 0,
      instantResolvedCount: 0,
      avgResolutionDays: 0,
      complaintCount: 0,
    },
  ],
};

const PRESETS = {
  "2026-10": {
    key: "2026-10",
    monthValue: "2026-10",
    label: "Ekim 2026",
    subtitle: "Ekim 2026 haftalık başvuru, çözüm ve şikayet verilerini girin",
    defaultCompany: "İSBAK AŞ",
    defaultChannel: "Alo 153 Çağrı Merkezi",
    rows: DEFAULT_ROWS_BY_MONTH["2026-10"],
  },
  "2026-11": {
    key: "2026-11",
    monthValue: "2026-11",
    label: "Kasım 2026",
    subtitle: "Kasım 2026 haftalık başvuru, çözüm ve şikayet verilerini girin",
    defaultCompany: "İSBAK AŞ",
    defaultChannel: "Alo 153 Çağrı Merkezi",
    rows: DEFAULT_ROWS_BY_MONTH["2026-11"],
  },
  "2026-12": {
    key: "2026-12",
    monthValue: "2026-12",
    label: "Aralık 2026",
    subtitle: "Aralık 2026 haftalık başvuru, çözüm ve şikayet verilerini girin",
    defaultCompany: "İSBAK AŞ",
    defaultChannel: "Alo 153 Çağrı Merkezi",
    rows: DEFAULT_ROWS_BY_MONTH["2026-12"],
  },
};

const MONTH_NAMES_TR = {
  "01": "Ocak",
  "02": "Şubat",
  "03": "Mart",
  "04": "Nisan",
  "05": "Mayıs",
  "06": "Haziran",
  "07": "Temmuz",
  "08": "Ağustos",
  "09": "Eylül",
  10: "Ekim",
  11: "Kasım",
  12: "Aralık",
};

export function getWeeklyEntryPreset(monthParam) {
  const normalized = typeof monthParam === "string" ? monthParam.trim() : "";

  if (PRESETS[normalized]) {
    return {
      ...PRESETS[normalized],
      rows: PRESETS[normalized].rows.map((row) => ({ ...row })),
    };
  }

  const match = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(normalized);
  if (match) {
    const [, year, month] = match;
    const monthName = MONTH_NAMES_TR[month] || month;
    return {
      key: `${year}-${month}`,
      monthValue: `${year}-${month}`,
      label: `${monthName} ${year}`,
      subtitle: `${monthName} ${year} haftalık başvuru, çözüm ve şikayet verilerini girin`,
      defaultCompany: "İSBAK AŞ",
      defaultChannel: "Alo 153 Çağrı Merkezi",
      rows: [
        {
          id: `${year}-${month}-w1`,
          weekLabel: `${year} · 1. Hafta (${monthName.slice(0, 3)})`,
          incomingCount: 0,
          instantResolvedCount: 0,
          avgResolutionDays: 0,
          complaintCount: 0,
        },
        {
          id: `${year}-${month}-w2`,
          weekLabel: `${year} · 2. Hafta (${monthName.slice(0, 3)})`,
          incomingCount: 0,
          instantResolvedCount: 0,
          avgResolutionDays: 0,
          complaintCount: 0,
        },
        {
          id: `${year}-${month}-w3`,
          weekLabel: `${year} · 3. Hafta (${monthName.slice(0, 3)})`,
          incomingCount: 0,
          instantResolvedCount: 0,
          avgResolutionDays: 0,
          complaintCount: 0,
        },
        {
          id: `${year}-${month}-w4`,
          weekLabel: `${year} · 4. Hafta (${monthName.slice(0, 3)})`,
          incomingCount: 0,
          instantResolvedCount: 0,
          avgResolutionDays: 0,
          complaintCount: 0,
        },
      ],
    };
  }

  return {
    ...PRESETS["2026-10"],
    rows: PRESETS["2026-10"].rows.map((row) => ({ ...row })),
  };
}
