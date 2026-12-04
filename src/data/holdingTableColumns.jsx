export const holdingTableColumns = [
  { key: "name", label: "İştirak" },
  { key: "sector", label: "Sektör" },
  {
    key: "share",
    label: "Pay Oranı",
    sortValue: (value) => Number(String(value).replace(/[^\d-]/g, "")),
  },
  {
    key: "value",
    label: "Portföy Değeri",
    sortValue: (value) => Number(String(value).replace(/[^\d-]/g, "")),
  },
  {
    key: "status",
    label: "Durum",
    render: (status) => (
      <span
        className={`badge ${
          status === "Aktif" ? "text-bg-success" : "text-bg-warning"
        }`}
      >
        {status}
      </span>
    ),
  },
];
