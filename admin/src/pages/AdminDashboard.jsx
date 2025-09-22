import React, { useEffect, useState } from "react";
import axios from "axios";
import JobForm from "../components/JobForm";
import JobList from "../components/JobList";
import "../styles/admin.css";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("jobs");

  // States
  const [jobs, setJobs] = useState([]);
  const [users, setUsers] = useState([]);
  const [applications, setApplications] = useState([]);
  const [messages, setMessages] = useState([]);

  const [editingJob, setEditingJob] = useState(null);
  const [showJobForm, setShowJobForm] = useState(false);
  const [notifications, setNotifications] = useState({
    users: 0,
    applications: 0,
    messages: 0,
  });

  // Fetch notifications on load
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/notifications")
      .then((res) => setNotifications(res.data))
      .catch((err) => console.error("Error fetching notifications:", err));
  }, []);

  // Fetch Data when tab changes
  useEffect(() => {
    if (activeTab === "jobs") fetchJobs();
    if (activeTab === "users") fetchUsers();
    if (activeTab === "applications") fetchApplications();
    if (activeTab === "support") fetchMessages();
  }, [activeTab]);

  // API Calls
  const fetchJobs = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/jobs");
      setJobs(res.data);
    } catch (err) {
      console.error("Error fetching jobs:", err);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/users");
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  const fetchApplications = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/applications");
      setApplications(res.data);
    } catch (err) {
      console.error("Error fetching applications:", err);
    }
  };

  const fetchMessages = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/support");
      setMessages(res.data);
    } catch (err) {
      console.error("Error fetching support messages:", err);
    }
  };

  // Job Handlers
  const handleAddJob = () => {
    setEditingJob(null);
    setShowJobForm(true);
  };

  const handleEditJob = (job) => {
    setEditingJob(job);
    setShowJobForm(true);
  };

  const handleDeleteJob = async (id) => {
    await axios.delete(`http://localhost:5000/api/jobs/${id}`);
    fetchJobs();
  };

  return (
    <div className="admin-container">
      <h1 className="admin-title">Admin Dashboard</h1>

      {/* Tabs */}
      <div className="admin-tabs">
        <button
          className={activeTab === "jobs" ? "active" : ""}
          onClick={() => setActiveTab("jobs")}
        >
          Manage Jobs
        </button>
        <button
          className={activeTab === "users" ? "active" : ""}
          onClick={() => setActiveTab("users")}
        >
          Manage Users{" "}
          {notifications.users > 0 && (
            <span className="badge">{notifications.users}</span>
          )}
        </button>
        <button
          className={activeTab === "applications" ? "active" : ""}
          onClick={() => setActiveTab("applications")}
        >
          Applications{" "}
          {notifications.applications > 0 && (
            <span className="badge">{notifications.applications}</span>
          )}
        </button>
        <button
          className={activeTab === "support" ? "active" : ""}
          onClick={() => setActiveTab("support")}
        >
          Support Messages{" "}
          {notifications.messages > 0 && (
            <span className="badge">{notifications.messages}</span>
          )}
        </button>
      </div>

      {/* Tab Content */}
      <div className="admin-content">
        {/* JOBS TAB */}
        {activeTab === "jobs" && (
          <div>
            <h2>Manage Jobs</h2>
            <button className="admin-add-btn" onClick={handleAddJob}>
              + Add New Job
            </button>

            {showJobForm && (
              <JobForm
                existingJob={editingJob}
                onSuccess={() => {
                  setShowJobForm(false);
                  fetchJobs();
                }}
                onCancel={() => setShowJobForm(false)}
              />
            )}

            <JobList
              jobs={jobs}
              onEdit={handleEditJob}
              onDelete={handleDeleteJob}
            />
          </div>
        )}

        {/* USERS TAB */}
        {activeTab === "users" && (
          <div>
            <h2>Manage Users</h2>
            {users.length === 0 ? (
              <p>No users registered yet.</p>
            ) : (
              <ul>
                {users.map((u) => (
                  <li key={u._id}>
                    {u.name} ({u.email})
                    <button
                      onClick={async () => {
                        await axios.delete(
                          `http://localhost:5000/api/users/${u._id}`
                        );
                        fetchUsers();
                      }}
                    >
                      Delete
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* APPLICATIONS TAB */}
        {activeTab === "applications" && (
          <div>
            <h2>Applications</h2>
            {applications.length === 0 ? (
              <p>No applications submitted yet.</p>
            ) : (
              <ul>
                {applications.map((a) => (
                  <li key={a._id}>
                    <b>{a.userName}</b> applied for <b>{a.jobTitle}</b> on{" "}
                    {new Date(a.createdAt).toLocaleDateString()}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* SUPPORT TAB */}
        {activeTab === "support" && (
          <div>
            <h2>Support Notifications</h2>
            {messages.length === 0 ? (
              <p>No support requests yet.</p>
            ) : (
              <ul>
                {messages.map((req) => (
                  <li key={req._id}>
                    {req.type.toUpperCase()} request from: {req.contact}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}


