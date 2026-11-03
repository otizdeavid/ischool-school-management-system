import { Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "../layouts/DashBoardLayout";
import Dashboard from "../pages/DashBoard";

function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/dashboard"
        element={
          <DashboardLayout>
            <Dashboard />
          </DashboardLayout>
        }
      />
      <Route
        path="/"
        element={<Navigate to="/dashboard" replace />}
      />
    </Routes>
  );
}

export default AppRoutes;