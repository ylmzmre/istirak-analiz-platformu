export const summaryCards = [
  {
    label: "Girilen hafta",
    value: "44 / 52",
    subtext: "2026",
  },
  {
    label: "Yüklenen ay",
    value: "8",
    subtext: "Ocak–Nisan, Haziran, Temmuz, Eylül, Ekim",
  },
  {
    label: "Veri notlu ay",
    value: "2",
    subtext: "Mayıs, Ağustos",
  },
  {
    label: "Giriş bekleyen",
    value: "Kasım",
    subtext: "0 / 4 hafta",
  },
];

export const months2026 = [
  {
    id: "ocak",
    name: "Ocak",
    weeks: ["filled", "filled", "filled", "filled", "filled"],
    badgeText: "Yüklendi",
    status: "uploaded",
  },
  {
    id: "subat",
    name: "Şubat",
    weeks: ["filled", "filled", "filled", "filled"],
    badgeText: "Yüklendi",
    status: "uploaded",
  },
  {
    id: "mart",
    name: "Mart",
    weeks: ["filled", "filled", "filled", "filled"],
    badgeText: "Yüklendi",
    status: "uploaded",
  },
  {
    id: "nisan",
    name: "Nisan",
    weeks: ["filled", "filled", "filled", "filled", "filled"],
    badgeText: "Yüklendi",
    status: "uploaded",
  },
  {
    id: "mayis",
    name: "Mayıs",
    weeks: ["filled", "filled", "filled", "warning"],
    badgeText: "Uyarılı",
    status: "warning",
  },
  {
    id: "haziran",
    name: "Haziran",
    weeks: ["filled", "filled", "filled", "filled"],
    badgeText: "Yüklendi",
    status: "uploaded",
  },
  {
    id: "temmuz",
    name: "Temmuz",
    weeks: ["filled", "filled", "filled", "filled", "filled"],
    badgeText: "Yüklendi",
    status: "uploaded",
  },
  {
    id: "agustos",
    name: "Ağustos",
    weeks: ["warning", "filled", "filled", "filled"],
    badgeText: "Uyarılı",
    status: "warning",
  },
  {
    id: "eylul",
    name: "Eylül",
    weeks: ["filled", "filled", "filled", "filled"],
    badgeText: "Yüklendi",
    status: "uploaded",
  },
  {
    id: "ekim",
    name: "Ekim",
    weeks: ["filled", "filled", "filled", "filled", "filled"],
    badgeText: "Yüklendi",
    status: "uploaded",
  },
  {
    id: "kasim",
    name: "Kasım",
    weeks: ["empty", "empty", "empty", "empty"],
    badgeText: "Giriş açık · 0/4",
    status: "open",
  },
  {
    id: "aralik",
    name: "Aralık",
    weeks: ["locked", "locked", "locked", "locked"],
    badgeText: "Dönem açılmadı",
    status: "locked",
  },
];

export const nextSteps = [
  {
    id: "mayis-note",
    text: "Mayıs · 22. hafta için açıklama ekleyin (isteğe bağlı)",
    actionType: "button",
    actionLabel: "Haftalık girişe git",
    monthId: "mayis",
  },
  {
    id: "kasim-entry",
    text: "Kasım · 45–48. haftalar boş",
    actionType: "button",
    actionLabel: "Veri gir",
    monthId: "kasim",
  },
  {
    id: "ekim-done",
    text: "Ekim · yüklendi, analize dahil",
    actionType: "badge",
    actionLabel: "Yüklendi",
    monthId: "ekim",
  },
];

export const historicalYears = [
  "2019",
  "2020",
  "2021",
  "2022",
  "2023",
  "2024",
  "2025",
];
