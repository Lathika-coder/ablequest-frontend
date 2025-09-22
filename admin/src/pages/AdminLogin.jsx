import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // 👈 use same style file as frontend (dark theme)

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // 🔒 Temporary authentication (later replace with backend API call)
    if (email === "Lathika@gmail.com" && password === "Lathu14") {
      localStorage.setItem("adminToken", "fake-jwt-token");
      navigate("/dashboard");
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="admin-login-container">
      <div className="admin-login-card">
        <h2 className="admin-title">Admin Login</h2>
        <form onSubmit={handleLogin} className="admin-form">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="admin-input"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="admin-input"
          />
          {error && <p className="admin-error">{error}</p>}
          <button type="submit" className="admin-btn">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
