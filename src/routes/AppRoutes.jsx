import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import ForgotPasswordPage from "../pages/ForgotPasswordPage";
import DashboardPage from "../pages/DashboardPage";
import NotFoundPage from "../pages/NotFoundPage";
import TablesPage from "../pages/TablesPage";
import ExcelUploadPage from "../pages/ExcelUploadPage";

export default function AppRoutes() {
  const navigate = useNavigate();

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/tables" element={<TablesPage />} />
      <Route path="/excel-upload" element={<ExcelUploadPage />} />
      <Route
        path="/login"
        element={
          <LoginPage
            onSwitchToRegister={() => navigate("/register")}
            onSwitchToForgot={() => navigate("/forgot-password")}
          />
        }
      />
      <Route
        path="/register"
        element={<RegisterPage onSwitchToLogin={() => navigate("/login")} />}
      />
      <Route
        path="/forgot-password"
        element={
          <ForgotPasswordPage onSwitchToLogin={() => navigate("/login")} />
        }
      />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
