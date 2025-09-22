// src/context/JobContext.jsx
import React, { createContext, useState, useEffect } from "react";

export const JobContext = createContext();

export const JobProvider = ({ children }) => {
  // Load initial state from localStorage (or fallback to empty arrays)
  const [appliedJobs, setAppliedJobs] = useState(() => {
    return JSON.parse(localStorage.getItem("appliedJobs")) || [];
  });
  const [savedJobs, setSavedJobs] = useState(() => {
    return JSON.parse(localStorage.getItem("savedJobs")) || [];
  });
  const [interviewReminders, setInterviewReminders] = useState(() => {
    return JSON.parse(localStorage.getItem("interviewReminders")) || [];
  });

  // Save state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("appliedJobs", JSON.stringify(appliedJobs));
  }, [appliedJobs]);

  useEffect(() => {
    localStorage.setItem("savedJobs", JSON.stringify(savedJobs));
  }, [savedJobs]);

  useEffect(() => {
    localStorage.setItem("interviewReminders", JSON.stringify(interviewReminders));
  }, [interviewReminders]);

  // Apply Job
  const applyJob = (job) => {
    if (!appliedJobs.find((j) => j.id === job.id)) {
      setAppliedJobs([...appliedJobs, job]);
    }
  };

  // Save Job
  const saveJob = (job) => {
    if (!savedJobs.find((j) => j.id === job.id)) {
      setSavedJobs([...savedJobs, job]);
    }
  };

  // Add Interview Reminder
  const addInterviewReminder = (job) => {
    if (!interviewReminders.find((j) => j.id === job.id)) {
      setInterviewReminders([...interviewReminders, job]);
    }
  };

  return (
    <JobContext.Provider
      value={{
        appliedJobs,
        savedJobs,
        interviewReminders,
        applyJob,
        saveJob,
        addInterviewReminder,
      }}
    >
      {children}
    </JobContext.Provider>
  );
};
