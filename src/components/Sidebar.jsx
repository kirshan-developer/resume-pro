import React, { useEffect, useRef, useState } from 'react';
import { useResume } from '../context/ResumeContext';

export default function Sidebar() {
  const { resumeData, updatePersonal, addSkill, removeSkill, addItem, updateItem, removeItem } = useResume();
  const [activeTab, setActiveTab] = useState('personal');
  const [skillInput, setSkillInput] = useState('');

  const [photoError, setPhotoError] = useState('');
  const scrollRef = useRef(null);

  const [clearing, setClearing] = useState(false);

  // Ek render mein ek cheez hatata hai, jab tak sab khali na ho jaye
  useEffect(() => {
    if (!clearing) return;
    const key = Object.keys(resumeData.personal).find((k) => resumeData.personal[k]);
    if (key) return updatePersonal(key, '');
    if (resumeData.skills.length) return removeSkill(resumeData.skills.length - 1);
    const section = ['experience', 'education', 'projects'].find((n) => resumeData[n]?.length);
    if (section) return removeItem(section, resumeData[section].length - 1);
    setClearing(false);
  }, [clearing, resumeData]);

  const clearAll = () => {
    if (window.confirm('Saara data aur photo mita dein? Ye wapas nahi aayega.')) {
      setSkillInput('');
      setClearing(true);
    }
  };

  const changeTab = (id) => {
    setActiveTab(id);
    scrollRef.current?.scrollTo({ top: 0 });
  };

  // Photo ko beech se square crop karke 400px ka banata hai, taake halki rahe
  const handlePhoto = (e) => {
    const file = e.target.files?.[0];
    e.target.value = ''; // same photo dobara select ho sake
    if (!file) return;

    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const side = Math.min(img.width, img.height);
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 400;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, 400, 400);
      ctx.drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, 400, 400);
      updatePersonal('photo', canvas.toDataURL('image/jpeg', 0.85));
      setPhotoError('');
      URL.revokeObjectURL(url);
    };
    img.onerror = () => {
      setPhotoError('Ye photo nahi khul saki. JPG ya PNG try karein.');
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  const handleSkillSubmit = (e) => {
    if (e.key === 'Enter' && skillInput.trim()) {
      e.preventDefault();
      addSkill(skillInput);
      setSkillInput('');
    }
  };

  return (
    <div className="bg-gray-800 rounded-2xl shadow-xl flex flex-col h-[82vh] overflow-hidden border border-gray-700 print:hidden text-gray-200">
      {/* Custom scrollbar */}
      <style>{`
        .side-scroll::-webkit-scrollbar { width: 10px; }
        .side-scroll::-webkit-scrollbar-track { background: transparent; }
        .side-scroll::-webkit-scrollbar-thumb { background: rgba(45,212,191,.35); border-radius: 99px; border: 3px solid transparent; background-clip: padding-box; }
        .side-scroll::-webkit-scrollbar-thumb:hover { background-color: rgba(45,212,191,.8); }
        @supports not selector(::-webkit-scrollbar) {
          .side-scroll { scrollbar-width: thin; scrollbar-color: rgba(45,212,191,.5) transparent; }
        }
        .tabs-scroll { scrollbar-width: none; }
        .tabs-scroll::-webkit-scrollbar { display: none; }
      `}</style>

      {/* Tabs Navigation Bar */}
      <div className="flex border-b border-gray-700 bg-gray-900 shrink-0 overflow-x-auto tabs-scroll">
        {[
          { id: 'personal', label: '👤 Personal' },
          { id: 'skills', label: '⚡ Skills' },
          { id: 'experience', label: '💼 Experience' },
          { id: 'education', label: '🎓 Education' },
          { id: 'projects', label: '🚀 Projects' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => changeTab(tab.id)}
            className={`flex-1 px-4 py-3 text-xs font-bold transition whitespace-nowrap cursor-pointer ${
              activeTab === tab.id
                ? 'bg-gray-800 text-teal-400 border-b-2 border-teal-400'
                : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Contents */}
      <div ref={scrollRef} className="side-scroll p-4 sm:p-6 overflow-y-auto overscroll-contain scroll-smooth flex-1 min-h-0 space-y-6">
        
        {/* 1. PERSONAL TAB */}
        {activeTab === 'personal' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-extrabold text-teal-400 uppercase tracking-wider">Personal Information</h3>
              <button 
                type="button"
                onClick={clearAll} 
                className="text-[10px] bg-red-500/10 text-red-400 border border-red-500/30 px-2 py-1 rounded hover:bg-red-500/20 transition cursor-pointer"
              >
                🧹 Clear All
              </button>
            </div>

            {/* Profile Photo */}
            <div className="flex items-center gap-4 p-3 bg-gray-900 border border-gray-700 rounded-xl">
              <div className="w-20 h-20 shrink-0 rounded-full overflow-hidden bg-gray-800 border-2 border-teal-400 flex items-center justify-center text-2xl">
                {resumeData.personal.photo ? (
                  <img src={resumeData.personal.photo} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  '👤'
                )}
              </div>
              <div className="space-y-2">
                <div className="flex flex-wrap gap-2">
                  <label className="bg-teal-500 hover:bg-teal-400 text-gray-900 text-xs font-bold px-3 py-2 rounded-lg transition cursor-pointer">
                    {resumeData.personal.photo ? 'Change Photo' : 'Upload Photo'}
                    <input type="file" accept="image/*" onChange={handlePhoto} className="sr-only" />
                  </label>
                  {resumeData.personal.photo && (
                    <button
                      type="button"
                      onClick={() => updatePersonal('photo', '')}
                      className="text-xs font-bold text-red-400 border border-red-500/30 px-3 py-2 rounded-lg hover:bg-red-500/10 transition cursor-pointer"
                    >
                      Remove
                    </button>
                  )}
                </div>
                <p className="text-[10px] text-gray-400">{photoError || 'JPG ya PNG, square crop ho jayegi'}</p>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Full Name</label>
              <input
                type="text"
                placeholder="e.g. Ali Ahmed"
                value={resumeData.personal.fullName}
                onChange={(e) => updatePersonal('fullName', e.target.value)}
                className="w-full p-2.5 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-teal-400 outline-none text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Job Title / Role</label>
              <input
                type="text"
                placeholder="e.g. Web Developer"
                value={resumeData.personal.title}
                onChange={(e) => updatePersonal('title', e.target.value)}
                className="w-full p-2.5 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-teal-400 outline-none text-sm text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Email</label>
                <input
                  type="email"
                  placeholder="e.g. you@email.com"
                  value={resumeData.personal.email}
                  onChange={(e) => updatePersonal('email', e.target.value)}
                  className="w-full p-2.5 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-teal-400 outline-none text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Phone</label>
                <input
                  type="text"
                  placeholder="e.g. 03XX-XXXXXXX"
                  value={resumeData.personal.phone}
                  onChange={(e) => updatePersonal('phone', e.target.value)}
                  className="w-full p-2.5 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-teal-400 outline-none text-sm text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Location</label>
                <input
                  type="text"
                  placeholder="e.g. Karachi, Pakistan"
                  value={resumeData.personal.location}
                  onChange={(e) => updatePersonal('location', e.target.value)}
                  className="w-full p-2.5 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-teal-400 outline-none text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Website / GitHub</label>
                <input
                  type="text"
                  placeholder="e.g. github.com/username"
                  value={resumeData.personal.website || ''}
                  onChange={(e) => updatePersonal('website', e.target.value)}
                  className="w-full p-2.5 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-teal-400 outline-none text-sm text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Professional Summary</label>
              <textarea
                rows="4"
                placeholder="Apne baare mein 2-3 lines likhein"
                value={resumeData.personal.summary}
                onChange={(e) => updatePersonal('summary', e.target.value)}
                className="w-full p-2.5 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-teal-400 outline-none text-sm text-white"
              />
            </div>
          </div>
        )}

        {/* 2. SKILLS TAB */}
        {activeTab === 'skills' && (
          <div className="space-y-4">
            <h3 className="text-sm font-extrabold text-teal-400 uppercase tracking-wider">Expertise & Skills</h3>
            <p className="text-xs text-gray-400">Type a skill and press <b className="text-teal-300">Enter</b> to add.</p>
            
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="e.g. React, Node.js, UI Design"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={handleSkillSubmit}
                className="flex-1 p-2.5 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-teal-400 outline-none text-sm text-white"
              />
              <button
                onClick={() => {
                  if (skillInput.trim()) {
                    addSkill(skillInput);
                    setSkillInput('');
                  }
                }}
                className="bg-teal-500 hover:bg-teal-600 text-gray-900 px-4 py-2.5 rounded-lg font-bold text-sm transition cursor-pointer"
              >
                Add
              </button>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {resumeData.skills.map((skill, index) => (
                <span key={index} className="bg-gray-900 text-teal-300 border border-gray-700 text-xs px-3 py-1.5 rounded-lg font-medium flex items-center gap-2">
                  {skill}
                  <button onClick={() => removeSkill(index)} className="hover:text-red-400 font-bold cursor-pointer">×</button>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* 3. EXPERIENCE TAB */}
        {activeTab === 'experience' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-extrabold text-teal-400 uppercase tracking-wider">Work Experience</h3>
              <button
                onClick={() => addItem('experience')}
                className="bg-teal-500/10 hover:bg-teal-500/20 text-teal-400 border border-teal-500/30 text-xs px-3 py-1.5 rounded-lg font-bold transition cursor-pointer"
              >
                + Add Experience
              </button>
            </div>

            {resumeData.experience.map((exp, index) => (
              <div key={exp.id || index} className="p-4 bg-gray-900 border border-gray-700 rounded-xl space-y-3 relative group">
                <button
                  onClick={() => removeItem('experience', index)}
                  className="absolute top-3 right-3 text-gray-500 hover:text-red-400 text-xs font-bold cursor-pointer"
                >
                  Delete 🗑️
                </button>

                <div className="grid grid-cols-2 gap-3 pr-10">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Company</label>
                    <input
                      type="text"
                      placeholder="e.g. Company ka naam"
                      value={exp.company}
                      onChange={(e) => updateItem('experience', index, 'company', e.target.value)}
                      className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Role</label>
                    <input
                      type="text"
                      placeholder="e.g. Frontend Developer"
                      value={exp.role}
                      onChange={(e) => updateItem('experience', index, 'role', e.target.value)}
                      className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-xs text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Duration</label>
                  <input
                    type="text"
                    value={exp.duration}
                    onChange={(e) => updateItem('experience', index, 'duration', e.target.value)}
                    className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-xs text-white"
                    placeholder="e.g. Jan 2023 - Present"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Description / Achievements</label>
                  <textarea
                    rows="2"
                    placeholder="Aap ne kya kaam kiya"
                    value={exp.desc}
                    onChange={(e) => updateItem('experience', index, 'desc', e.target.value)}
                    className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-xs text-white"
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 4. EDUCATION TAB */}
        {activeTab === 'education' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-extrabold text-teal-400 uppercase tracking-wider">Education</h3>
              <button
                onClick={() => addItem('education')}
                className="bg-teal-500/10 hover:bg-teal-500/20 text-teal-400 border border-teal-500/30 text-xs px-3 py-1.5 rounded-lg font-bold transition cursor-pointer"
              >
                + Add Education
              </button>
            </div>

            {resumeData.education.map((edu, index) => (
              <div key={edu.id || index} className="p-4 bg-gray-900 border border-gray-700 rounded-xl space-y-3 relative">
                <button
                  onClick={() => removeItem('education', index)}
                  className="absolute top-3 right-3 text-gray-500 hover:text-red-400 text-xs font-bold cursor-pointer"
                >
                  Delete 🗑️
                </button>

                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Institute Name</label>
                  <input
                    type="text"
                    placeholder="e.g. University ka naam"
                    value={edu.institute}
                    onChange={(e) => updateItem('education', index, 'institute', e.target.value)}
                    className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-xs text-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Degree / Certificate</label>
                    <input
                      type="text"
                      placeholder="e.g. BS Computer Science"
                      value={edu.degree}
                      onChange={(e) => updateItem('education', index, 'degree', e.target.value)}
                      className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Year</label>
                    <input
                      type="text"
                      value={edu.year}
                      onChange={(e) => updateItem('education', index, 'year', e.target.value)}
                      className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-xs text-white"
                      placeholder="e.g. 2019 - 2023"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 5. PROJECTS TAB */}
        {activeTab === 'projects' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-extrabold text-teal-400 uppercase tracking-wider">Projects</h3>
              <button
                onClick={() => addItem('projects')}
                className="bg-teal-500/10 hover:bg-teal-500/20 text-teal-400 border border-teal-500/30 text-xs px-3 py-1.5 rounded-lg font-bold transition cursor-pointer"
              >
                + Add Project
              </button>
            </div>

            {resumeData.projects && resumeData.projects.map((proj, index) => (
              <div key={proj.id || index} className="p-4 bg-gray-900 border border-gray-700 rounded-xl space-y-3 relative">
                <button
                  onClick={() => removeItem('projects', index)}
                  className="absolute top-3 right-3 text-gray-500 hover:text-red-400 text-xs font-bold cursor-pointer"
                >
                  Delete 🗑️
                </button>

                <div className="grid grid-cols-2 gap-3 pr-10">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Project Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Resume Builder"
                      value={proj.name}
                      onChange={(e) => updateItem('projects', index, 'name', e.target.value)}
                      className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Link / URL</label>
                    <input
                      type="text"
                      placeholder="e.g. myproject.vercel.app"
                      value={proj.link}
                      onChange={(e) => updateItem('projects', index, 'link', e.target.value)}
                      className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-xs text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Short Description</label>
                  <textarea
                    rows="2"
                    placeholder="Project kya karta hai"
                    value={proj.desc}
                    onChange={(e) => updateItem('projects', index, 'desc', e.target.value)}
                    className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-xs text-white"
                  />
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}