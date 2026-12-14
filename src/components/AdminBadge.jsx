export default function AdminBadge({ title = "Yalnızca Admin" }) {
  return (
    <span
      className="ms-auto d-inline-flex align-items-center justify-content-center rounded-circle fw-bold flex-shrink-0"
      style={{
        width: "18px",
        height: "18px",
        fontSize: "10px",
        lineHeight: 1,
        backgroundColor: "rgba(255, 255, 255, 0.16)",
        color: "#ffffff",
        border: "1px solid rgba(255, 255, 255, 0.35)",
      }}
      title={title}
      aria-label={title}
    >
      A
    </span>
  );
}
