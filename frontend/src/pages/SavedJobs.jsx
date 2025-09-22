import React from "react";

export default function SavedJobs({ savedJobs, removeSaved }) {
  return (
    <main className="page saved" aria-labelledby="saved-heading">
      <h2 id="saved-heading">Saved Jobs</h2>
      
      {savedJobs.length === 0 ? (
        <p className="empty">No saved jobs yet. Explore and add some!</p>
      ) : (
        <div className="jobs-list">
          {savedJobs.map(job => (
            <div className="job-card" key={job.id}>
              <div className="job-info">
                <h3>{job.title}</h3>
                <p className="meta">
                  {job.company} • {job.location}
                </p>
              </div>
              <button 
                className="ghost danger" 
                onClick={() => removeSaved(job.id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
