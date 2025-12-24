import React from 'react';
import { Navbar } from './Navbar';

export const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen bg-netflix-black text-white font-sans selection:bg-netflix-red selection:text-white pb-20">
      <Navbar />
      <main>{children}</main>

      <footer className="mt-20 px-12 py-8 text-gray-500 text-sm bg-black/50">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
                <p>&copy; 2024 MemeFlix. Not actually Netflix.</p>
                <p className="text-xs mt-1">Facial recognition happens locally in your browser. No data is sent to servers.</p>
            </div>
             <div className="flex gap-4">
                <span className="cursor-pointer hover:underline">Privacy</span>
                <span className="cursor-pointer hover:underline">Terms</span>
                <span className="cursor-pointer hover:underline">Help</span>
             </div>
        </div>
      </footer>
    </div>
  );
};
