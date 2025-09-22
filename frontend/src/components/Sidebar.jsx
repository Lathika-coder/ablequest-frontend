import React from "react";
import { Link } from "react-router-dom";
import { FaHome, FaBriefcase, FaTasks, FaUser, FaQuestionCircle } from "react-icons/fa";
import "./Sidebar.css";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2 className="logo">AbleQuest</h2>
      <ul className="sidebar-links">
        <li>
          <Link to="/dashboard">
            <FaHome className="icon" /> Dashboard
          </Link>
        </li>
        <li>
          <Link to="/explore">
            <FaBriefcase className="icon" /> Explore Jobs
          </Link>
        </li>
        <li>
          <Link to="/steps">
            <FaTasks className="icon" /> My Steps
          </Link>
        </li>
        <li>
          <Link to="/details">
            <FaUser className="icon" /> My Details
          </Link>
        </li>
        <li>
          <Link to="/help">
            <FaQuestionCircle className="icon" /> Need Help
          </Link>
        </li>
      </ul>
    </div>
  );
}
