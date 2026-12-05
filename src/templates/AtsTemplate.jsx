import React from 'react';

export default function AtsTemplate({ data }) {
  const { personal, skills, experience, education, projects } = data;

  return (
    <div className="w-[210mm] min-h-[297mm] bg-white p-12 text-gray-900 flex flex-col justify-between font-sans print:shadow-none print:w-full print:p-0">
      <div>
        <div className="border-b-2 border-gray-900 pb-4 mb-6 text-center">
          <h1 className="text-3xl font-extrabold uppercase tracking-wider">{personal.fullName}</h1>
          <p className="text-lg font-semibold text-gray-700 mt-1">{personal.title}</p>
          <div className="text-xs text-gray-600 flex flex-wrap justify-center gap-4 mt-2 font-medium">
            <span>{personal.email}</span>
            <span>•</span>
            <span>{personal.phone}</span>
            <span>•</span>
            <span>{personal.location}</span>
            {personal.website && (
              <>
                <span>•</span>
                <span>{personal.website}</span>
              </>
            )}
          </div>
        </div>

        {personal.summary && (
          <div className="mb-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-900 border-b border-gray-300 pb-1 mb-2">
              Professional Summary
            </h3>
            <p className="text-xs text-gray-700 leading-relaxed">{personal.summary}</p>
          </div>
        )}

        {experience && experience.length > 0 && (
          <div className="mb-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-900 border-b border-gray-300 pb-1 mb-3">
              Work Experience
            </h3>
            <div className="space-y-4">
              {experience.map((exp, index) => (
                <div key={index}>
                  <div className="flex justify-between items-baseline font-bold text-xs text-gray-900">
                    <span>{exp.role} — <span className="text-gray-700 font-semibold">{exp.company}</span></span>
                    <span className="text-gray-600 italic">{exp.duration}</span>
                  </div>
                  <p className="text-xs text-gray-700 mt-1 leading-normal">{exp.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {projects && projects.length > 0 && (
          <div className="mb-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-900 border-b border-gray-300 pb-1 mb-3">
              Projects
            </h3>
            <div className="space-y-3">
              {projects.map((proj, index) => (
                <div key={index} className="text-xs">
                  <div className="flex justify-between items-baseline font-bold text-gray-900">
                    <span>{proj.name}</span>
                    <span className="text-gray-600 italic">{proj.link}</span>
                  </div>
                  <p className="text-xs text-gray-700 mt-0.5">{proj.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {education && education.length > 0 && (
          <div className="mb-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-900 border-b border-gray-300 pb-1 mb-3">
              Education
            </h3>
            <div className="space-y-3">
              {education.map((edu, index) => (
                <div key={index} className="flex justify-between items-baseline text-xs">
                  <div>
                    <span className="font-bold text-gray-900">{edu.degree}</span>
                    <p className="text-gray-700">{edu.institute}</p>
                  </div>
                  <span className="text-gray-600 italic">{edu.year}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {skills && skills.length > 0 && (
          <div className="mb-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-900 border-b border-gray-300 pb-1 mb-2">
              Skills
            </h3>
            <p className="text-xs text-gray-700 leading-relaxed">
              {skills.join(' • ')}
            </p>
          </div>
        )}
      </div>

      <div className="text-center text-[9px] text-gray-400 border-t pt-3">
        ATS Optimized Resume • Built with Lightning Resume Builder
      </div>
    </div>
  );
}