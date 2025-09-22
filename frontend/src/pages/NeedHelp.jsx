import React from "react";
import axios from "axios";
import { FiPhone, FiMail } from "react-icons/fi";
import "../styles/pages.css";

export default function NeedHelp() {
  const handleSupport = async (type, contact) => {
    try {
      await axios.post("http://localhost:5000/api/support", { type, contact });

      // still allow direct call/email
      if (type === "call") {
        window.location.href = `tel:${contact}`;
      } else if (type === "email") {
        window.location.href = `mailto:${contact}`;
      }
    } catch (err) {
      console.error("Error sending support request", err);
    }
  };

  return (
    <main className="needhelp-page">
      <div className="needhelp-wrapper">
        <h1 className="needhelp-title">Need Help?</h1>

        <div className="needhelp-cards">
          {/* Call */}
          <article className="needhelp-card" onClick={() => handleSupport("call", "+919025473352")}>
            <h3>Call Support</h3>
            <p>+919025473352</p>
            <FiPhone />
          </article>

          {/* Email */}
          <article className="needhelp-card" onClick={() => handleSupport("email", "lathikamurali14@gmail.com")}>
            <h3>Email Support</h3>
            <p>lathikamurali14@gmail.com</p>
            <FiMail />
          </article>
        </div>
      </div>
    </main>
  );
}
