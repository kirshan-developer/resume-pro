import React from 'react';
import {ResumeProvider} from './Context/ResumeContext'; // Yahan {} lagana zaroori hai
import Header from './components/Header';
import  Sidebar  from './components/Sidebar';
import Preview from './components/Preview';

export default function App() {
  return (
    <ResumeProvider>
      <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col selection:bg-teal-500 selection:text-gray-900 font-sans">
        <Header />
        <main className="flex-1 p-6 grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-7xl mx-auto w-full items-start">
          <Sidebar />
          <Preview />
        </main>
      </div>
    </ResumeProvider>
  );
}