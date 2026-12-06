import React, { createContext, useState, useEffect, useContext } from "react";
import {
  initialData,
  emptyExperience,
  emptyEducation,
  emptyProject,
} from "../data/InitialData";

export const ResumeContext = createContext(null);

export function ResumeProvider({ children }) {
  const [resumeData, setResumeData] = useState(() => {
    if (typeof window === "undefined") return initialData;
    try {
      const saved = window.localStorage.getItem("lightning_resume_v1");
      return saved ? JSON.parse(saved) : initialData;
    } catch (err) {
      console.error("Failed to load resume data:", err);
      return initialData;
    }
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem("lightning_resume_v1", JSON.stringify(resumeData));
    } catch (err) {
      console.error("Failed to save resume data:", err);
    }
  }, [resumeData]);

  const updatePersonal = (field, value) => {
    setResumeData((prev) => ({
      ...prev,
      personal: { ...prev.personal, [field]: value },
    }));
  };

  const addSkill = (skill) => {
    const trimmed = skill.trim();
    if (!trimmed) return;

    setResumeData((prev) => {
      const currentSkills = prev.skills || [];
      if (currentSkills.includes(trimmed)) return prev;
      return { ...prev, skills: [...currentSkills, trimmed] };
    });
  };

  const removeSkill = (index) => {
    setResumeData((prev) => ({
      ...prev,
      skills: (prev.skills || []).filter((_, i) => i !== index),
    }));
  };

  const addItem = (section) => {
    const templates = {
      experience: { ...emptyExperience, id: `exp-${Date.now()}` },
      education: { ...emptyEducation, id: `edu-${Date.now()}` },
      projects: { ...emptyProject, id: `proj-${Date.now()}` },
    };

    if (!templates[section]) return;

    setResumeData((prev) => ({
      ...prev,
      [section]: [...(prev[section] || []), templates[section]],
    }));
  };

  const updateItem = (section, index, field, value) => {
    setResumeData((prev) => {
      const updatedList = [...(prev[section] || [])];
      if (!updatedList[index]) return prev;
      updatedList[index] = { ...updatedList[index], [field]: value };
      return { ...prev, [section]: updatedList };
    });
  };

  const removeItem = (section, index) => {
    setResumeData((prev) => ({
      ...prev,
      [section]: (prev[section] || []).filter((_, i) => i !== index),
    }));
  };

  // NEW: ek hi baar me sab kuch khali kar deta hai
  const clearAll = () => {
    setResumeData((prev) => ({
      ...prev,
      personal: Object.fromEntries(
        Object.keys(prev.personal || {}).map((key) => [key, ""])
      ),
      skills: [],
      experience: [],
      education: [],
      projects: [],
    }));
  };

  const resetResume = () => {
    setResumeData(initialData);
    if (typeof window !== "undefined") {
      window.localStorage.removeItem("lightning_resume_v1");
    }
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
        clearAll,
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
    throw new Error("useResume must be used inside ResumeProvider");
  }
  return context;
}