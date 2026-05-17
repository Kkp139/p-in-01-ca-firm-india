"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = ["Services", "Why Us", "Team", "NRI Services", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        <div>
          <span className="text-xl font-bold text-[#1e3a5f]">Shah & Associates</span>
          <span className="block text-xs text-[#d97706] font-medium leading-none">Chartered Accountants</span>
        </div>
        <nav className="hidden md:flex items-center gap-7">
          {links.map(l => <a key={l} href={`#${l.toLowerCase().replace(" ","-")}`} className="text-sm font-medium text-slate-600 hover:text-[#1e3a5f] transition-colors">{l}</a>)}
        </nav>
        <a href="#consultation" className="hidden md:inline-flex items-center gap-2 bg-[#1e3a5f] hover:bg-[#162d4a] text-white px-5 py-2.5 rounded-full text-sm font-bold transition-all">
          Free Consultation
        </a>
        <button onClick={() => setOpen(!open)} className="md:hidden p-2 text-slate-600">
          <div className="w-5 h-0.5 bg-current mb-1" /><div className="w-5 h-0.5 bg-current mb-1" /><div className="w-5 h-0.5 bg-current" />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25, ease: "easeOut" as const }} className="md:hidden overflow-hidden bg-white border-t border-slate-100">
            <div className="px-6 py-4 flex flex-col gap-4">
              {links.map(l => <a key={l} href={`#${l.toLowerCase().replace(" ","-")}`} onClick={() => setOpen(false)} className="text-sm font-medium text-slate-700">{l}</a>)}
              <a href="#consultation" onClick={() => setOpen(false)} className="text-center bg-[#1e3a5f] text-white py-3 rounded-full font-bold text-sm">Free Consultation</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
