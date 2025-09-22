import React, { useState } from "react";

export default function AccessibilitySettings() {
  const [speed, setSpeed] = useState(1);
  const [highContrast, setHighContrast] = useState(false);

  return (
    <main className="page accessibility" aria-labelledby="accessibility-heading">
      <h2 id="accessibility-heading">Accessibility Settings</h2>
      <label>Voice speed: {speed}x
        <input type="range" min="0.5" max="2" step="0.1" value={speed} onChange={e => setSpeed(e.target.value)} />
      </label>
      <label><input type="checkbox" checked={highContrast} onChange={e => setHighContrast(e.target.checked)} /> High contrast mode</label>
      <p>Demo settings only (saved in localStorage in full app).</p>
    </main>
  );
}
