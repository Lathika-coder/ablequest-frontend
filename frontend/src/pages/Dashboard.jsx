import React, { useContext } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { FiHome, FiBell, FiUser, FiBriefcase, FiHelpCircle } from "react-icons/fi";
import { JobContext } from "../context/JobContext";
import "../styles/pages.css";

export default function Dashboard() {
  const location = useLocation();
  const { appliedJobs, savedJobs, interviewReminders } = useContext(JobContext);

  const isDashboardPage = location.pathname === "/dashboard";

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <div className="sidebar">
        <nav>
          <NavLink to="/dashboard" end>
            <FiHome />
          </NavLink>
          <NavLink to="/dashboard/explore">
            <FiBriefcase />
          </NavLink>
          <NavLink to="/dashboard/steps">
            <FiUser />
          </NavLink>
          <NavLink to="/dashboard/details">
            <FiBell />
          </NavLink>
          <NavLink to="/dashboard/help">
            <FiHelpCircle />
          </NavLink>
        </nav>
      </div>

      {/* Page Content */}
      <div className="dashboard-content">
        {isDashboardPage ? (
          <div className="dashboard-container">
            <h2 className="dashboard-title" style={{ textAlign: "center" }}>
              Dashboard
            </h2>

            {/* Quick Stats Section */}
            <div className="dashboard-card">
              <h3>Quick Stats</h3>
              <div className="stats-grid">
                <div className="stat-box">
                  <span className="stat-number">{appliedJobs.length}</span>
                  <p>Jobs applied</p>
                </div>
                <div className="stat-box">
                  <span className="stat-number">{savedJobs.length}</span>
                  <p>Jobs saved</p>
                </div>
                <div className="stat-box">
                  <span className="stat-number">{interviewReminders.length}</span>
                  <p>Interview Reminders</p>
                </div>
              </div>
            </div>

            {/* Latest Opportunities Section */}
            <div className="dashboard-card">
              <h3>Latest Opportunities</h3>
              <div className="opportunity-box">
                <h4>Lead UX UI Designer</h4>
                <p>Location</p>
              </div>
            </div>

            {/* Notifications Section */}
            <div className="dashboard-card">
              <h3>Important Notifications</h3>
              <p className="notification">No new notifications right now.</p>
            </div>
          </div>
        ) : (
          <Outlet />
        )}
      </div>
    </div>
  );
}
