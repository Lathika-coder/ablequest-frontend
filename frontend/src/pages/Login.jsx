import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ onLogin }) {
  const nav = useNavigate();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const userObj = { name: name || "Guest", phone: phone || "" };
    if (onLogin) onLogin(userObj);
    localStorage.setItem("aq_user", JSON.stringify(userObj));

    // ✅ Go to Dashboard
    nav("/dashboard");
  };

  return (
    <main className="login-container">
      <div className="login-card">
        <h2 className="login-title">Login</h2>

        <form onSubmit={submit} className="login-form">
          <label className="login-label">
            Full name
            <input
              className="login-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              aria-label="Full name"
            />
          </label>

          <label className="login-label">
            Phone
            <input
              className="login-input"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone (optional)"
              aria-label="Phone"
            />
          </label>

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>

        <div className="assist-row">
          <button
            className="assist-btn"
            onClick={() => {
              if ("speechSynthesis" in window) {
                const u = new SpeechSynthesisUtterance(
                  "Voice login demo placeholder"
                );
                window.speechSynthesis.cancel();
                window.speechSynthesis.speak(u);
              } else alert("No speech support");
            }}
          >
            🔊 Voice Login
          </button>

          <button
            className="assist-btn"
            onClick={() =>
              alert("Assisted login: contact support@ablequest.org")
            }
          >
            ♿ Need Assistance
          </button>
        </div>
      </div>
    </main>
  );
}
