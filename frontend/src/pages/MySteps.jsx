import React, { useContext } from "react";
import { JobContext } from "../context/JobContext";

export default function MySteps() {
  const { appliedJobs, savedJobs } = useContext(JobContext);

  return (
    <div className="explore-container">
      <h2 className="explore-title">My Steps</h2>

      <div className="jobs-list">
        {appliedJobs.length > 0 ? (
          appliedJobs.map((job, index) => (
            <div key={index} className="job-card">
              <h3 className="job-title">{job.title}</h3>
              <p className="job-location">{job.location}</p>
              <p style={{ color: "#2563eb", fontWeight: "bold" }}>Status: Applied</p>
            </div>
          ))
        ) : (
          <p>No jobs applied yet.</p>
        )}
      </div>

      <h2 className="explore-title" style={{ marginTop: "30px" }}>
        Saved Jobs
      </h2>
      <div className="jobs-list">
        {savedJobs.length > 0 ? (
          savedJobs.map((job, index) => (
            <div key={index} className="job-card">
              <h3 className="job-title">{job.title}</h3>
              <p className="job-location">{job.location}</p>
              <p style={{ color: "#10b981", fontWeight: "bold" }}>Status: Saved</p>
            </div>
          ))
        ) : (
          <p>No saved jobs yet.</p>
        )}
      </div>
    </div>
  );
}
