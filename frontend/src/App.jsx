import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ExploreJobs from "./pages/ExploreJobs";
import MySteps from "./pages/MySteps";
import MyDetails from "./pages/MyDetails";
import NeedHelp from "./pages/NeedHelp";
import "./styles/pages.css";
import "./styles/navbar.css";
import "./styles/sidebar.css";
import "./styles/login.css";
import "./styles/footer.css";

export default function App() {
  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem("aq_user")) || null;
  });

  return (
    <Routes>
      {/* Login */}
      <Route path="/" element={<Login onLogin={setUser} />} />

      {/* Dashboard with nested routes */}
      <Route
        path="/dashboard/*"
        element={user ? <Dashboard /> : <Navigate to="/" />}
      >
        <Route index element={<h2>Welcome to Dashboard</h2>} />
        <Route path="explore" element={<ExploreJobs />} />
        <Route path="steps" element={<MySteps />} />
        <Route path="details" element={<MyDetails />} />
        <Route path="help" element={<NeedHelp />} />
      </Route>
    </Routes>
  );
}
