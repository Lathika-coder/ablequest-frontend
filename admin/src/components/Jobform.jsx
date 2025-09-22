import React, { useState, useEffect } from "react";

const JobForm = ({ onSave, selectedJob, onCancel }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    type: "",
  });

  useEffect(() => {
    if (selectedJob) {
      setFormData(selectedJob);
    }
  }, [selectedJob]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    setFormData({ title: "", description: "", location: "", type: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-gray-900 rounded-lg shadow-md">
      <input
        type="text"
        name="title"
        placeholder="Job Title"
        value={formData.title}
        onChange={handleChange}
        className="w-full mb-2 p-2 rounded"
      />
      <textarea
        name="description"
        placeholder="Job Description"
        value={formData.description}
        onChange={handleChange}
        className="w-full mb-2 p-2 rounded"
      />
      <input
        type="text"
        name="location"
        placeholder="Location"
        value={formData.location}
        onChange={handleChange}
        className="w-full mb-2 p-2 rounded"
      />
      <input
        type="text"
        name="type"
        placeholder="Job Type (Full-time/Part-time)"
        value={formData.type}
        onChange={handleChange}
        className="w-full mb-2 p-2 rounded"
      />
      <div className="flex gap-2">
        <button type="submit" className="bg-green-600 px-4 py-2 rounded text-white">
          {selectedJob ? "Update Job" : "Add Job"}
        </button>
        {selectedJob && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-500 px-4 py-2 rounded text-white"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default JobForm;
