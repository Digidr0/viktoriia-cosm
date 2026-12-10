import { Suspense, lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { Spin } from "antd";

// The dashboard pulls in Supabase auth, forms, tables and drag-and-drop,
// so it stays behind a lazy boundary together with the auth provider.
const AdminLogin = lazy(() => import("./pages/admin/AdminLogin"));
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));

function AdminApp() {
  return (
    <AuthProvider>
      <Suspense
        fallback={
          <div
            style={{
              display: "grid",
              placeItems: "center",
              minHeight: "60vh",
            }}
          >
            <Spin size="large" />
          </div>
        }
      >
        <Routes>
          <Route path="login" element={<AdminLogin />} />
          <Route index element={<AdminDashboard />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Routes>
      </Suspense>
    </AuthProvider>
  );
}

export default AdminApp;
