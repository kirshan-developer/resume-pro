import React, { createContext, useContext, useState, useEffect } from "react";
import {
  initialData,
  emptyExperience,
  emptyEducation,
  emptyProject,
} from "../data/InitialData";

const ResumeContext = createContext();

export function ResumeProvider({ children }) {
  // LocalStorage se instant data load karna
  const [resumeData, setResumeData] = useState(() => {
    try {
      const saved = localStorage.getItem("lightning_resume_v1");
      return saved ? JSON.parse(saved) : initialData;
    } catch (err) {
      console.error("Failed to load resume data:", err);
      return initialData;
    }
  });

  // Har change par auto-save
  useEffect(() => {
    try {
      localStorage.setItem("lightning_resume_v1", JSON.stringify(resumeData));
    } catch (err) {
      console.error("Failed to save resume data:", err);
    }
  }, [resumeData]);

  // 1. Personal Info Update
  const updatePersonal = (field, value) => {
    setResumeData((prev) => ({
      ...prev,
      personal: { ...prev.personal, [field]: value },
    }));
  };

  // 2. Skills Management
  const addSkill = (skill) => {
    const trimmed = skill.trim();
    if (!trimmed || resumeData.skills.includes(trimmed)) return;
    setResumeData((prev) => ({
      ...prev,
      skills: [...prev.skills, trimmed],
    }));
  };

  const removeSkill = (index) => {
    setResumeData((prev) => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index),
    }));
  };

  // 3. Generic Array Item Handlers (Experience, Education, Projects ke liye ek hi smart logic)
  const addItem = (section) => {
    const templates = {
      experience: { ...emptyExperience, id: `exp-${Date.now()}` },
      education: { ...emptyEducation, id: `edu-${Date.now()}` },
      projects: { ...emptyProject, id: `proj-${Date.now()}` },
    };

    setResumeData((prev) => ({
      ...prev,
      [section]: [...(prev[section] || []), templates[section]],
    }));
  };

  const updateItem = (section, index, field, value) => {
    setResumeData((prev) => {
      const updatedList = [...prev[section]];
      updatedList[index] = { ...updatedList[index], [field]: value };
      return { ...prev, [section]: updatedList };
    });
  };

  const removeItem = (section, index) => {
    setResumeData((prev) => ({
      ...prev,
      [section]: prev[section].filter((_, i) => i !== index),
    }));
  };

  // 4. Reset to Default Sample Data
  const resetResume = () => {
    setResumeData(initialData);
    localStorage.removeItem("lightning_resume_v1");
  };

  return (
    <ResumeContext.Provider
      value={{
        resumeData,
        updatePersonal,
        addSkill,
        removeSkill,
        addItem,
        updateItem,
        removeItem,
        resetResume,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error("useResume must be used within a ResumeProvider");
  }
  return context;
}