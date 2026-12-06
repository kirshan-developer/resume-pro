import React, { useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useResume } from '../Context/ResumeContext';
import AtsTemplate from '../templates/AtsTemplate';

// Heading + content ka ek section~
function Section({ title, children }) {
  return (
    <section className="mt-7 first:mt-0">
      <h2 className="flex items-center gap-3 mb-3 text-[12px] font-extrabold uppercase tracking-[0.2em] text-slate-900">
        {title}
        <span className="h-px flex-1 bg-gradient-to-r from-teal-500 to-transparent" />
      </h2>
      {children}
    </section>
  );
}

// Premium design: photo ke saath do column wala resume
function PremiumTemplate({ data }) {
  const { personal = {}, skills = [], experience = [], education = [], projects = [] } = data;
  const initials = (personal.fullName || '').trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
  const contacts = [
    ['Email', personal.email],
    ['Phone', personal.phone],
    ['Location', personal.location],
    ['Website', personal.website],
  ].filter(([, value]) => value);

  return (
    <div className="flex w-[794px] min-h-[1122px] bg-white text-left text-slate-700 break-words">
      {/* Left column */}
      <aside className="w-[260px] shrink-0 bg-slate-900 text-slate-200 px-7 py-10">
        <div className="mx-auto w-40 h-40 rounded-full p-1 bg-gradient-to-br from-teal-300 to-blue-500">
          <div className="w-full h-full rounded-full overflow-hidden border-4 border-slate-900 bg-slate-800 flex items-center justify-center text-4xl font-bold text-teal-300">
            {personal.photo ? <img src={personal.photo} alt="Profile" className="w-full h-full object-cover" /> : initials}
          </div>
        </div>

        {contacts.length > 0 && (
          <div className="mt-9">
            <h2 className="mb-3 pb-2 border-b border-slate-700 text-[12px] font-extrabold uppercase tracking-[0.2em] text-teal-300">Contact</h2>
            {contacts.map(([label, value]) => (
              <div key={label} className="mb-3">
                <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400">{label}</p>
                <p className="text-[12px] break-all">{value}</p>
              </div>
            ))}
          </div>
        )}

        {skills.length > 0 && (
          <div className="mt-7">
            <h2 className="mb-3 pb-2 border-b border-slate-700 text-[12px] font-extrabold uppercase tracking-[0.2em] text-teal-300">Skills</h2>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill, i) => (
                <span key={i} className="rounded-md border border-teal-400/30 bg-teal-400/10 px-2 py-1 text-[11px] font-medium">{skill}</span>
              ))}
            </div>
          </div>
        )}
      </aside>

      {/* Right column */}
      <div className="flex-1 min-w-0 px-9 py-10">
        <div className="mb-8">
          <h1 className="text-[34px] leading-tight font-black tracking-tight text-slate-900">{personal.fullName}</h1>
          <p className="mt-1 text-[14px] font-bold uppercase tracking-[0.18em] text-teal-600">{personal.title}</p>
          <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-teal-400 to-blue-500" />
        </div>

        {personal.summary && (
          <Section title="Profile">
            <p className="text-[12.5px] leading-relaxed">{personal.summary}</p>
          </Section>
        )}

        {experience.length > 0 && (
          <Section title="Experience">
            {experience.map((exp, i) => (
              <div key={exp.id || i} className="relative break-inside-avoid border-l-2 border-slate-200 pl-4 pb-4 last:pb-0">
                <span className="absolute -left-[6px] top-1 w-2.5 h-2.5 rounded-full bg-teal-500" />
                <h3 className="text-[14px] font-bold text-slate-900">{exp.role}</h3>
                <p className="text-[12px] font-semibold text-teal-700">{exp.company}</p>
                <p className="text-[11px] text-slate-500">{exp.duration}</p>
                <p className="mt-1 text-[12px] leading-relaxed whitespace-pre-line">{exp.desc}</p>
              </div>
            ))}
          </Section>
        )}

        {projects.length > 0 && (
          <Section title="Projects">
            {projects.map((proj, i) => (
              <div key={proj.id || i} className="break-inside-avoid mb-3 last:mb-0">
                <h3 className="text-[13px] font-bold text-slate-900">{proj.name}</h3>
                <p className="text-[11px] text-blue-600 break-all">{proj.link}</p>
                <p className="mt-0.5 text-[12px] leading-relaxed whitespace-pre-line">{proj.desc}</p>
              </div>
            ))}
          </Section>
        )}

        {education.length > 0 && (
          <Section title="Education">
            {education.map((edu, i) => (
              <div key={edu.id || i} className="break-inside-avoid mb-3 last:mb-0">
                <h3 className="text-[13px] font-bold text-slate-900">{edu.degree}</h3>
                <p className="text-[12px]">{edu.institute}</p>
                <p className="text-[11px] text-slate-500">{edu.year}</p>
              </div>
            ))}
          </Section>
        )}
      </div>
    </div>
  );
}

const TEMPLATES = [
  { id: 'creative', label: '✨ Premium Creative', Component: PremiumTemplate, pill: 'bg-teal-400', text: 'text-gray-900' },
  { id: 'ats', label: '📄 ATS Professional', Component: AtsTemplate, pill: 'bg-blue-500', text: 'text-white' },
];

// A4 page ki width (210mm = 794px)
const A4_WIDTH = 794;

export default function Preview() {
  // FIX: hook ko call karo aur usme se resumeData nikalo
  const { resumeData } = useResume();

  const [selected, setSelected] = useState('creative');
  const scrollRef = useRef(null);
  const fitRef = useRef(null);
  const [scale, setScale] = useState(1);

  // Screen ki width ke hisaab se resume chhota/bada hota hai
  useLayoutEffect(() => {
    const box = fitRef.current;
    const fit = () => box.clientWidth && setScale(box.clientWidth / A4_WIDTH);
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  // Print dialog khulta hai, wahan "Save as PDF" choose karna hai
  const downloadPdf = () => {
    const oldTitle = document.title;
    document.title = 'Resume'; // PDF ki file ka naam
    window.addEventListener('afterprint', () => { document.title = oldTitle; }, { once: true });
    window.print();
  };

  const activeIndex = TEMPLATES.findIndex((t) => t.id === selected);
  const { Component: ActiveTemplate, pill } = TEMPLATES[activeIndex];

  const changeTemplate = (id) => {
    setSelected(id);
    scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full min-w-0 bg-gray-800/90 p-2 sm:p-4 rounded-3xl shadow-2xl h-[82dvh] flex flex-col border border-white/10">
      {/* Screen animation aur print/PDF ki settings */}
      <style>{`
        @media screen and (prefers-reduced-motion: no-preference) {
          .resume-enter { animation: resumeEnter .35s cubic-bezier(.22,1,.36,1); }
        }
        @keyframes resumeEnter {
          from { opacity: 0; transform: translateY(12px) scale(.99); }
          to   { opacity: 1; transform: none; }
        }
        .resume-page > * { width: 100% !important; max-width: none !important; margin: 0 !important; }
        @media screen { #resume-print-root { display: none; } }
        @media print {
          @page { size: A4; margin: 0; }
          html, body { margin: 0 !important; padding: 0 !important; height: auto !important; min-height: 0 !important; overflow: visible !important; background: #fff !important; }
          body > *:not(#resume-print-root) { display: none !important; }
          #resume-print-root { width: 210mm; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        }
      `}</style>

      {/* Template Switcher */}
      <div className="flex flex-wrap justify-between items-center gap-2 mb-3 bg-gray-900/80 p-1.5 rounded-2xl border border-white/10">
        <span className="text-xs font-semibold text-gray-400 pl-2">🎨 Choose Design</span>

        <div className="relative grid grid-cols-2 w-full sm:w-80 bg-gray-950/60 p-1 rounded-xl">
          {/* Sliding pill */}
          <span
            aria-hidden="true"
            className={`absolute top-1 bottom-1 left-1 w-[calc(50%-0.25rem)] rounded-lg shadow-lg transition-all duration-300 ease-out ${pill}`}
            style={{ transform: `translateX(${activeIndex * 100}%)` }}
          />
          {TEMPLATES.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={selected === t.id}
              onClick={() => changeTemplate(t.id)}
              className={`relative z-10 px-2 py-2 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer transition-colors duration-300 active:scale-95 focus-visible:outline-2 focus-visible:outline-white ${
                selected === t.id ? t.text : 'text-gray-400 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Preview Area: scroll chalega, scrollbar nahi dikhegi */}
      <div
        ref={scrollRef}
        className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden scroll-smooth overscroll-contain rounded-2xl bg-gray-950/40 p-2 sm:p-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div ref={fitRef} className="w-full">
          <div key={selected} className="resume-enter">
            <div className="resume-page shadow-2xl" style={{ width: A4_WIDTH, zoom: scale }}>
              <ActiveTemplate data={resumeData} />
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={downloadPdf}
        className="mt-3 w-full rounded-xl bg-gradient-to-r from-teal-400 to-blue-500 py-3 text-sm font-bold text-gray-950 shadow-lg cursor-pointer transition hover:brightness-110 active:scale-[0.99]"
      >
        ⬇️ Download PDF
      </button>

      {/* Sirf print/PDF ke liye alag copy, taake baaki page PDF mein na aaye */}
      {createPortal(
        <div id="resume-print-root" className="resume-page">
          <ActiveTemplate data={resumeData} />
        </div>,
        document.body
      )}
    </div>
  );
}