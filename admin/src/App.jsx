// src/App.jsx
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import "./styles/Admin.css"; 

export default function App() {
  return (
    <Routes>
      {/* root -> redirect to login */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* public login page */}
      <Route path="/login" element={<AdminLogin />} />

      {/* protected dashboard (and any nested admin routes if you add them later) */}
      <Route
        path="/dashboard/*"
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      {/* fallback */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
