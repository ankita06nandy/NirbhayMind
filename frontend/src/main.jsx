import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import { I18nProvider } from "./i18n.jsx";
import { AuthProvider } from "./auth/AuthContext";
import { ProtectedRoute, PublicOnlyRoute } from "./auth/ProtectedRoute";
import ResetPassword from "./auth/ResetPassword";

function RoutedApp() {
  return (
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/login" element={<PublicOnlyRoute><App /></PublicOnlyRoute>} />
      <Route path="/register" element={<PublicOnlyRoute><App /></PublicOnlyRoute>} />
      <Route path="/victim/*" element={<ProtectedRoute allowedRoles={["victim"]}><App /></ProtectedRoute>} />
      <Route path="/counsellor/*" element={<ProtectedRoute allowedRoles={["counsellor"]}><App /></ProtectedRoute>} />
      <Route path="/district-admin/*" element={<ProtectedRoute allowedRoles={["district_admin"]}><App /></ProtectedRoute>} />
      <Route path="/state-admin/*" element={<ProtectedRoute allowedRoles={["state_admin"]}><App /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <I18nProvider>
          <RoutedApp />
        </I18nProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);
