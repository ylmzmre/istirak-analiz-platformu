import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import ForgotPasswordPage from "../pages/ForgotPasswordPage";
import DashboardPage from "../pages/DashboardPage";
import NotFoundPage from "../pages/NotFoundPage";
import ExcelUploadPage from "../pages/ExcelUploadPage";
import UploadCalendarPage from "../pages/UploadCalendarPage";
import WeeklyEntryPage from "../pages/WeeklyEntryPage";
import UploadedDocumentsPage from "../pages/UploadedDocumentsPage";
import AdminRoute from "../components/AdminRoute";
import CompanyComparisonPage from "../pages/CompanyComparisonPage";
import CompanyDetailPage from "../pages/CompanyDetailPage";
import TopicAnalysisPage from "../pages/TopicAnalysisPage";
import DurationAnalysisPage from "../pages/DurationAnalysisPage";
import ActionTrackingPage from "../pages/ActionTrackingPage";
import ReportsGlossaryPage from "../pages/ReportsGlossaryPage";

export default function AppRoutes() {
  const navigate = useNavigate();

  const handleLoginSuccess = () => {
    navigate("/dashboard", { replace: true });
  };

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/excel-upload" element={<ExcelUploadPage />} />
      <Route path="/upload-calendar" element={<UploadCalendarPage />} />
      <Route path="/weekly-entry" element={<WeeklyEntryPage />} />
      <Route path="/company-comparison" element={<CompanyComparisonPage />} />
      <Route path="/company-detail" element={<CompanyDetailPage />} />
      <Route path="/topic-analysis" element={<TopicAnalysisPage />} />
      <Route path="/duration-analysis" element={<DurationAnalysisPage />} />
      <Route path="/action-tracking" element={<ActionTrackingPage />} />
      <Route path="/reports-and-glossary" element={<ReportsGlossaryPage />} />
      <Route
        path="/uploaded-documents"
        element={
          <AdminRoute>
            <UploadedDocumentsPage />
          </AdminRoute>
        }
      />
      <Route
        path="/login"
        element={
          <LoginPage
            onSwitchToRegister={() => navigate("/register")}
            onSwitchToForgot={() => navigate("/forgot-password")}
            onLoginSuccess={handleLoginSuccess}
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
