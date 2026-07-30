import { Routes, Route, Navigate } from "react-router-dom";

import Layout from "../components/layout/Layout";

import Dashboard from "../pages/Dashboard";
import Simulation from "../pages/Simulation";
import Analytics from "../pages/Analytics";
import Reports from "../pages/Reports";
import Dataset from "../pages/Dataset";
import Settings from "../pages/Settings";
import NotFound from "../pages/NotFound";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/simulation" element={<Simulation />} />

        <Route path="/analytics" element={<Analytics />} />

        <Route path="/reports" element={<Reports />} />

        <Route path="/dataset" element={<Dataset />} />

        <Route path="/settings" element={<Settings />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}