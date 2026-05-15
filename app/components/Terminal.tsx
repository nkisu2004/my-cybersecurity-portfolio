import React from 'react';

export const Terminal = () => {
  return (
    <div className="bg-black/60 border border-slate-800 rounded-lg overflow-hidden shadow-2xl">
      <div className="bg-slate-800/50 px-4 py-2 flex items-center justify-between">
        <span className="text-[10px] text-slate-400 font-mono">bash — 80x24</span>
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-slate-700"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-slate-700"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-slate-700"></div>
        </div>
      </div>
      <div className="p-6 space-y-3 text-sm md:text-base font-mono">
        <div className="flex gap-2">
          <span className="text-[#00d4ff]">➜</span>
          <span className="text-green-400">~</span>
          <span className="text-white">whoami</span>
        </div>
        <p className="text-slate-400">Nkisu Njapau: Developer & Cyber Security Analyst.</p>
        
        <div className="flex gap-2">
          <span className="text-[#00d4ff]">➜</span>
          <span className="text-green-400">~</span>
          <span className="text-white">skills --core</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-slate-300 italic">
          <span>&gt; Cryptography</span>
          <span>&gt; Digital Forensics</span>
          <span>&gt; PostgreSQL</span>
          <span>&gt; React / Next.js</span>
          <span>&gt; Python Security</span>
          <span>&gt; Inventory Systems</span>
        </div>
        <p className="text-[#00d4ff] animate-pulse">█</p>
      </div>
    </div>
  );
};