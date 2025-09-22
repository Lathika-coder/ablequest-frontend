import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/pages.css";

export default function ExploreJobs() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    // Fetch jobs from backend
    axios
      .get("http://localhost:5000/api/jobs")
      .then((res) => setJobs(res.data))
      .catch((err) => console.error("Error fetching jobs:", err));
  }, []);

  return (
    <div className="explore-container">
      <h1 className="explore-title">Explore Jobs</h1>
      <div className="job-list">
        {jobs.length === 0 ? (
          <p>No jobs available right now.</p>
        ) : (
          jobs.map((job) => (
            <div key={job._id} className="job-card">
              <h3>{job.title}</h3>
              <p>{job.description}</p>
              <p>
                <strong>Location:</strong> {job.location}
              </p>
              <button className="apply-btn">I'm Interested</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

