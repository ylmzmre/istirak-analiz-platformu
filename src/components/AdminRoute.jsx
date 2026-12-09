import { Navigate } from "react-router-dom";

function getCurrentUserRole() {
  try {
    const rawUser = localStorage.getItem("user");
    if (rawUser) {
      const parsed = JSON.parse(rawUser);
      if (parsed?.role) return String(parsed.role).toLowerCase();
    }
    const directRole = localStorage.getItem("role");
    return directRole ? directRole.toLowerCase() : "user";
  } catch {
    return "user";
  }
}

export default function AdminRoute({ children }) {
  const role = getCurrentUserRole();
  if (role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
}
