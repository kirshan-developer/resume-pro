import React from 'react';

export default function CreativeTemplate({ data }) {
  const { personal, skills, experience, education, projects } = data;

  return (
    <div className="w-[210mm] min-h-[297mm] bg-white text-gray-800 flex print:shadow-none print:w-full print:p-0 font-sans">
      {/* Left Sidebar */}
      <div className="w-1/3 bg-slate-900 text-slate-100 p-8 flex flex-col justify-between">
        <div className="space-y-8">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-white">{personal.fullName}</h1>
            <p className="text-xs font-medium text-teal-400 mt-1 uppercase tracking-wider">{personal.title}</p>
          </div>

          <div className="space-y-3 text-xs text-slate-300">
            <div>
              <span className="block font-bold text-slate-400 uppercase text-[10px]">Email</span>
              <span className="break-all">{personal.email}</span>
            </div>
            <div>
              <span className="block font-bold text-slate-400 uppercase text-[10px]">Phone</span>
              <span>{personal.phone}</span>
            </div>
            <div>
              <span className="block font-bold text-slate-400 uppercase text-[10px]">Location</span>
              <span>{personal.location}</span>
            </div>
            {personal.website && (
              <div>
                <span className="block font-bold text-slate-400 uppercase text-[10px]">Website</span>
                <span className="break-all">{personal.website}</span>
              </div>
            )}
          </div>

          {skills && skills.length > 0 && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-teal-400 border-b border-slate-700 pb-1 mb-3">
                Expertise
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((skill, index) => (
                  <span key={index} className="bg-slate-800 text-slate-200 text-[10px] px-2.5 py-1 rounded font-medium border border-slate-700">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="text-[9px] text-slate-500 pt-6 border-t border-slate-800">
          Pro Creative Resume
        </div>
      </div>

      {/* Right Main Content */}
      <div className="w-2/3 p-10 flex flex-col justify-between bg-white">
        <div className="space-y-6">
          {personal.summary && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b-2 border-slate-900 pb-1 mb-2">
                About Me
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">{personal.summary}</p>
            </div>
          )}

          {experience && experience.length > 0 && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b-2 border-slate-900 pb-1 mb-3">
                Work Experience
              </h3>
              <div className="space-y-4">
                {experience.map((exp, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-baseline text-xs font-bold text-slate-900">
                      <span>{exp.role}</span>
                      <span className="text-[10px] text-slate-500 font-medium">{exp.duration}</span>
                    </div>
                    <p className="text-xs font-semibold text-teal-600 mb-1">{exp.company}</p>
                    <p className="text-xs text-slate-600 leading-normal">{exp.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {projects && projects.length > 0 && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b-2 border-slate-900 pb-1 mb-3">
                Projects
              </h3>
              <div className="space-y-3">
                {projects.map((proj, index) => (
                  <div key={index} className="text-xs">
                    <div className="flex justify-between font-bold text-slate-900">
                      <span>{proj.name}</span>
                      <span className="text-[10px] text-teal-600 font-medium">{proj.link}</span>
                    </div>
                    <p className="text-slate-600 mt-0.5">{proj.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {education && education.length > 0 && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b-2 border-slate-900 pb-1 mb-3">
                Education
              </h3>
              <div className="space-y-3">
                {education.map((edu, index) => (
                  <div key={index} className="text-xs">
                    <div className="flex justify-between font-bold text-slate-900">
                      <span>{edu.degree}</span>
                      <span className="text-[10px] text-slate-500 font-medium">{edu.year}</span>
                    </div>
                    <p className="text-slate-600">{edu.institute}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="text-right text-[9px] text-slate-400 border-t pt-3">
          Built with Lightning Resume Builder
        </div>
      </div>
    </div>
  );
}