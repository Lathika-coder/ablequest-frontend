import React from "react";

export default function PersonalAssistant({ user }) {
  return (
    <main className="page assistant" aria-labelledby="assistant-heading">
      <h2 id="assistant-heading">Personal Assistant</h2>
      <div className="assistant-box">
        <p>
          Hi <strong>{user?.name || "Guest"}</strong>, I can help you find jobs 
          based on your history. <em>(Demo)</em>
        </p>
        <p className="hint">Try: <span>"Show me remote jobs"</span> (demo only)</p>
      </div>
    </main>
  );
}
