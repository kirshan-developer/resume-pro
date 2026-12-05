import React from 'react';
import { exportToPDF } from '../Utils/PdfExport'

// Khadi talwar (flip = daayein taraf ke liye ulti jhuki hui)
function Sword({ flip }) {
  return (
    <span className={`shrink-0 block ${flip ? '-scale-x-100' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 32 80" className="sword-logo block h-11 sm:h-14 w-auto drop-shadow-[0_0_6px_rgba(251,191,36,0.55)]">
        <path d="M16 1 L21 12 V55 H11 V12 Z" fill="#e2e8f0" />
        <path d="M16 1 L21 12 V55 H16 Z" fill="#94a3b8" />
        <path d="M2 53 Q16 61 30 53 L29 60 Q16 66 3 60 Z" fill="#fbbf24" />
        <rect x="13" y="62" width="6" height="12" fill="#92400e" />
        <path d="M13 65 L19 68 M13 69 L19 72" stroke="#fbbf24" strokeWidth="1.2" />
        <circle cx="16" cy="75.5" r="4" fill="#fbbf24" />
      </svg>
    </span>
  );
}

export default function Header() {
  return (
    <header className="shrink-0 flex justify-between items-center gap-3 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 border-b border-teal-400/30 px-3 py-3 sm:px-8 sm:py-4 shadow-lg print:hidden">
      <style>{`
        .sword-logo { transform: rotate(-12deg); }
        @media (prefers-reduced-motion: no-preference) {
          .sword-logo { animation: swordFloat 3s ease-in-out infinite; }
        }
        @keyframes swordFloat {
          0%, 100% { transform: translateY(0) rotate(0); }
          50%      { transform: translateY(-3px) rotate(-6deg); }
        }
      `}</style>

      <div className="flex items-center gap-1 sm:gap-3 min-w-0">
        <Sword />
        <div className="min-w-0 text-center">
          <h1 className="text-lg sm:text-3xl font-black leading-tight tracking-[0.12em] sm:tracking-[0.25em] bg-gradient-to-r from-amber-300 via-teal-300 to-blue-400 bg-clip-text text-transparent">
            KIRSHAN
          </h1>
          <p className="truncate text-[10px] sm:text-xs font-semibold text-gray-400">Resume Builder</p>
        </div>
        <Sword flip />
      </div>

      <button
        type="button"
        onClick={exportToPDF}
        aria-label="Download PDF"
        className="shrink-0 flex items-center gap-2 bg-gradient-to-r from-teal-400 to-teal-500 text-gray-900 px-3 py-2.5 sm:px-5 rounded-xl text-sm sm:text-base font-bold shadow-lg cursor-pointer touch-manipulation transition hover:brightness-110 active:scale-95"
      >
        <span aria-hidden="true">📥</span>
        <span><span className="hidden sm:inline">Download </span>PDF</span>
      </button>
    </header>
  );
}