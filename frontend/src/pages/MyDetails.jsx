import React from "react";
import { FaUser, FaPhone } from "react-icons/fa";
import { MdLocationOn } from "react-icons/md";
import "../styles/pages.css";

export default function MyDetails() {
  return (
    <div className="mydetails-page">
      <div className="mydetails-wrapper">
        <h1 className="mydetails-title">My Details</h1>

        {/* Card: Name */}
        <div className="mydetails-card">
          <div className="mydetails-card-left">
            <p className="mydetails-card-heading">Name</p>
            <p className="mydetails-card-value">
              <FaUser style={{ marginRight: "8px" }} /> John Doe
            </p>
          </div>
          <div className="mydetails-card-icon">
            <FaUser />
          </div>
        </div>

        {/* Card: Address */}
        <div className="mydetails-card">
          <div className="mydetails-card-left">
            <p className="mydetails-card-heading">Address</p>
            <p className="mydetails-card-value">
              <MdLocationOn style={{ marginRight: "8px" }} /> 1234 Main St, Springfield, USA
            </p>
          </div>
          <div className="mydetails-card-icon">
            <a
            href="https://www.google.com/maps?q=Coimbatore,+Tamil+Nadu,+India"
            target="_blank"
            rel="noopener noreferrer"><MdLocationOn /></a>
          </div>
        </div>

        {/* Card: Phone */}
        <div className="mydetails-card">
          <div className="mydetails-card-left">
            <p className="mydetails-card-heading">Phone</p>
            <p className="mydetails-card-value">
              <FaPhone style={{ marginRight: "8px" }} /> 12345678
            </p>
          </div>
          <div className="mydetails-card-icon">
            <a href="tel:+919025473352"> <FaPhone /></a>
          </div>
        </div>
      </div>
    </div>
  );
}
