import React from 'react';
import { ResumeProvider } from './context/ResumeContext';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Preview from './components/Preview';

export default function App() {
  return (
    <ResumeProvider>
      <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col selection:bg-teal-500 selection:text-gray-900 font-sans">
        {/* Top Navbar with Title & PDF Download Button */}
        <Header />

        {/* Main Split Screen Workspace */}
        <main className="flex-1 p-6 grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-7xl mx-auto w-full items-start">
          {/* Left Pane: Interactive Form & Dynamic Section Manager */}
          <Sidebar />

          {/* Right Pane: Live A4 Real-Time Preview with Template Switcher */}
          <Preview />
        </main>
      </div>
    </ResumeProvider>
  );
}