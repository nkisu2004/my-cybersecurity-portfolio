"use client"; // CRITICAL: This fixes the useState build error

import React, { useState } from 'react';
import Image from 'next/image';
import { Terminal } from './components/Terminal';

export default function Home() {
  // State to handle mobile menu visibility
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#000b1a] text-slate-200 font-mono selection:bg-[#00d4ff] selection:text-black">
      
      {/* NAVIGATION BAR */}
      <nav className="flex items-center justify-between p-6 border-b border-slate-800 bg-[#000b1a]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="text-[#00d4ff] font-bold text-xl tracking-tighter">
          NKISU NJAPAU
        </div>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden md:flex items-center space-x-8 text-xs uppercase tracking-[0.2em]">
          <a href="#home" className="hover:text-[#00d4ff] transition-colors">./Home</a>
          <a href="#about" className="hover:text-[#00d4ff] transition-colors">./About</a>
          <a href="#projects" className="hover:text-[#00d4ff] transition-colors">./Projects</a>
          <a href="#vision" className="hover:text-[#00d4ff] transition-colors">./Vision</a>
          
          <div className="flex items-center gap-4 ml-4">
            <a 
              href="#contact" 
              className="text-[#00d4ff] border border-[#00d4ff]/40 px-4 py-1.5 rounded hover:bg-[#00d4ff]/10 transition-all font-bold"
            >
              Connect
            </a>
            {/* ACTION BUTTON */}
            <button className="bg-[#00d4ff] text-black px-4 py-1.5 rounded font-bold hover:bg-[#00d4ff]/80 transition-all shadow-[0_0_15px_rgba(0,212,255,0.3)]">
              RESUME.PDF
            </button>
          </div>
        </div>

        {/* MOBILE MENU BUTTON */}
        <div className="md:hidden flex items-center">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-[#00d4ff] p-2 focus:outline-none"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {isMenuOpen ? (
                <path d="M18 6L6 18M6 6l12 12" /> // Close Icon
              ) : (
                <>
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <line x1="3" y1="18" x2="21" y2="18"></line>
                </>
              )}
            </svg>
          </button>
        </div>

        {/* MOBILE DROPDOWN MENU */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-[#000b1a] border-b border-slate-800 flex flex-col p-6 space-y-4 md:hidden animate-in fade-in slide-in-from-top-4">
            <a href="#home" onClick={() => setIsMenuOpen(false)} className="text-sm uppercase tracking-widest">./Home</a>
            <a href="#about" onClick={() => setIsMenuOpen(false)} className="text-sm uppercase tracking-widest">./About</a>
            <a href="#projects" onClick={() => setIsMenuOpen(false)} className="text-sm uppercase tracking-widest">./Projects</a>
            <a href="#vision" onClick={() => setIsMenuOpen(false)} className="text-sm uppercase tracking-widest">./Vision</a>
            <button className="bg-[#00d4ff] text-black px-4 py-2 rounded font-bold text-xs shadow-[0_0_15px_rgba(0,212,255,0.3)]">RESUME.PDF</button>
          </div>
        )}
      </nav>

      {/* HERO (HOME) SECTION */}
      <section id="home" className="flex flex-col items-center justify-center pt-24 pb-16 px-4">
        <div className="max-w-4xl w-full flex flex-col items-center text-center">
          <div className="relative w-32 h-32 mb-8 rounded-full border-2 border-[#00d4ff] p-1 shadow-[0_0_20px_rgba(0,212,255,0.2)] overflow-hidden">
            <Image src="/profile.jpg" alt="Nkisu Njapau" fill className="rounded-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
          </div>
          <div className="inline-block px-3 py-1 border border-[#00d4ff]/30 rounded-md text-[#00d4ff] text-[10px] mb-6 bg-[#00d4ff]/5 animate-pulse">
            [ STATUS: SYSTEM_ACTIVE ]
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-white leading-none">
            Cyber Security <span className="text-[#00d4ff]">Specialist</span>.
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed font-sans">
            Specializing in digital forensics, offensive security, and the development of secure, scalable database architectures.
          </p>
          <Terminal />
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-[#00d4ff] text-xs tracking-[0.3em] mb-12 uppercase font-bold text-center">Core_Competencies</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { category: "Security", skills: ["Pen-Testing", "Digital Forensics", "Cryptography"] },
            { category: "Databases", skills: ["PostgreSQL", "pgAdmin", "Audit Trails"] },
            { category: "Development", skills: ["Next.js", "Django", "Tailwind CSS"] },
            { category: "Compliance", skills: ["ZRA Regs", "Companies Act", "Data Privacy"] }
          ].map((item, i) => (
            <div key={i} className="p-4 border border-slate-800 bg-slate-900/10">
              <h4 className="text-white text-[10px] font-bold uppercase mb-3 text-[#00d4ff] tracking-widest">{item.category}</h4>
              <ul className="space-y-1">
                {item.skills.map((skill, si) => (
                  <li key={si} className="text-slate-400 text-xs">_ {skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-24 px-6 max-w-6xl mx-auto border-t border-slate-900">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-2xl font-bold text-white uppercase tracking-widest">Case_Studies</h2>
          <div className="h-[1px] flex-1 bg-slate-800"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="group border border-slate-800 bg-slate-900/30 p-8 rounded-xl hover:border-[#00d4ff]/50 transition-all">
            <span className="text-[10px] text-[#00d4ff] font-bold tracking-widest uppercase">Research // 2026</span>
            <h3 className="text-xl font-bold text-white mt-2 mb-4">Secure Audio/Video Surveillance</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 font-sans">
              Developed a Python-based system using OpenCV for real-time motion detection with forensic hashing for evidence integrity.
            </p>
            <div className="flex gap-2">
              <span className="text-[9px] px-2 py-1 bg-black border border-slate-700">Python</span>
              <span className="text-[9px] px-2 py-1 bg-black border border-slate-700">OpenCV</span>
            </div>
          </div>
          <div className="group border border-slate-800 bg-slate-900/30 p-8 rounded-xl hover:border-[#00d4ff]/50 transition-all">
            <span className="text-[10px] text-[#00d4ff] font-bold tracking-widest uppercase">Enterprise // 2026</span>
            <h3 className="text-xl font-bold text-white mt-2 mb-4">Alardio Inventory Engine</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 font-sans">
              Custom B2B inventory management system built with Django and PostgreSQL, optimized for Zambian regulatory compliance.
            </p>
            <div className="flex gap-2">
              <span className="text-[9px] px-2 py-1 bg-black border border-slate-700">Django</span>
              <span className="text-[9px] px-2 py-1 bg-black border border-slate-700">PostgreSQL</span>
            </div>
          </div>
        </div>
      </section>

      {/* COLLABORATION & STORY SECTION */}
      <section id="about" className="py-24 px-6 max-w-6xl mx-auto border-t border-slate-900">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-[#00d4ff] text-sm tracking-[0.3em] mb-4 uppercase font-bold">03 // The_Story</h2>
            <h3 className="text-3xl font-bold text-white mb-6">From Audits to Architecture</h3>
            <p className="text-slate-400 font-sans leading-relaxed mb-6">
              My journey started in the deep technical layers of **offensive security**—learning how systems break so I could learn how to build them better. Today, I bridge the gap between cybersecurity and full-stack development.
            </p>
            <p className="text-slate-400 font-sans leading-relaxed">
              Based in Ndola, I focus on creating digital environments where security isn't an afterthought—it's the foundation. Whether it's a forensic audit or a complex database schema, my work is defined by precision and integrity.
            </p>
          </div>
          <div className="bg-slate-900/40 p-8 rounded-2xl border border-[#00d4ff]/10">
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest flex items-center">
              <span className="w-2 h-2 bg-[#00d4ff] rounded-full mr-3 animate-pulse"></span>
              Active_Collaboration: Vax Chain
            </h4>
            <p className="text-xs text-slate-400 mb-8 font-sans">Currently working as Developer 2 alongside a specialized technical team:</p>
            <div className="space-y-6">
              {[
                { name: "Thabiso", role: "Backend Data Schema Lead" },
                { name: "Frank", role: "Plugin & Integration Modules" },
                { name: "Martha", role: "Inventory Scanning Interface" }
              ].map((member, i) => (
                <div key={i} className="flex justify-between items-center border-b border-slate-800 pb-2">
                  <span className="text-sm font-bold text-slate-200">{member.name}</span>
                  <span className="text-[10px] text-[#00d4ff]/70 uppercase tracking-tighter">{member.role}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* VISION SECTION */}
      <section id="vision" className="py-24 bg-black/30 border-y border-slate-900">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-[#00d4ff] text-sm tracking-[0.3em] mb-4 uppercase font-bold">04 // The_Vision</h2>
          <h3 className="text-4xl font-bold text-white mb-8 tracking-tighter italic">"Defending integrity in a connected world."</h3>
          <p className="text-lg text-slate-400 font-sans leading-relaxed max-w-2xl mx-auto">
            I aim to empower businesses across Zambia with software that adheres to global security standards while remaining locally relevant. My goal is to architect a future where data remains a protected, private asset.
          </p>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <footer id="contact" className="py-24 bg-black/20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Establish Secure Connection</h2>
          <p className="text-slate-400 mb-10 font-sans max-w-md mx-auto">Available for forensic audits, database architecture, or secure full-stack development.</p>
          <a href="mailto:nkisunjapau8@gmail.com" className="inline-block border border-[#00d4ff] text-[#00d4ff] px-10 py-4 rounded-md font-bold hover:bg-[#00d4ff]/10 transition-all group">
            SEND_MESSAGE <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
          </a>
          <div className="mt-20 text-[10px] uppercase tracking-[0.4em]">
            <p className="text-[#00d4ff] mb-2">Identity: Nkisu Njapau</p>
            <p className="text-slate-500">Location: Ndola, Zambia // 2026_EST</p>
          </div>
        </div>
      </footer>
    </main>
  );
}