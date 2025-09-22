import React from "react";

const JobList = ({ jobs, onEdit, onDelete }) => {
  if (jobs.length === 0) return <p className="text-gray-300">No jobs posted yet.</p>;

  return (
    <ul className="mt-4 space-y-2">
      {jobs.map((job) => (
        <li
          key={job._id}
          className="p-4 bg-gray-800 rounded-lg flex justify-between items-center"
        >
          <div>
            <h3 className="text-lg font-semibold">{job.title}</h3>
            <p>{job.description}</p>
            <p className="text-sm text-gray-400">
              {job.location} | {job.type}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => onEdit(job)}
              className="bg-yellow-500 px-3 py-1 rounded text-white"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(job._id)}
              className="bg-red-600 px-3 py-1 rounded text-white"
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default JobList;
