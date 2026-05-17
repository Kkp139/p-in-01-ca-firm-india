"use client";
import { motion } from "framer-motion";

const container = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.13, delayChildren: 0.2 } } };
const item = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } } };

const stats = [
  { val: "15+", label: "Years Experience" },
  { val: "500+", label: "Clients Served" },
  { val: "ICAI", label: "Registered Member" },
  { val: "100%", label: "Compliance Rate" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#1e3a5f] via-[#1a3554] to-[#0f2440] pt-16">
      <div className="absolute inset-0 opacity-5">
        {["₹","GST","ITR","CA","ICAI"].map((t, i) => (
          <span key={i} className="absolute text-8xl font-black text-white" style={{ top:`${10+i*20}%`, left:`${5+i*22}%`, transform:"rotate(-15deg)" }}>{t}</span>
        ))}
      </div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#d97706]/10 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-14 items-center">
        <motion.div variants={container} initial="hidden" animate="visible">
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white text-sm px-4 py-2 rounded-full mb-6">
              <span className="w-2 h-2 rounded-full bg-[#d97706] animate-pulse" />
              ICAI Member · MRN: 123456 · Ahmedabad
            </span>
          </motion.div>
          <motion.h1 variants={item} className="text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
            Your Trusted <span className="text-[#d97706]">Financial Partner</span> Since 2009
          </motion.h1>
          <motion.p variants={item} className="text-blue-200 text-lg mb-8">
            Expert CA services — GST filing, ITR, Audit, Company Registration & NRI Taxation. Simple language, zero jargon. Ahmedabad, Surat & Vadodara.
          </motion.p>
          <motion.div variants={item} className="flex flex-wrap gap-4 mb-10">
            <a href="#consultation" className="bg-[#d97706] hover:bg-[#b45309] text-white px-8 py-4 rounded-full font-bold text-base transition-all shadow-lg">
              Free Consultation →
            </a>
            <a href="https://wa.me/919876543210?text=Hi%2C%20I%20need%20CA%20services." target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white px-8 py-4 rounded-full font-bold text-base transition-all backdrop-blur-sm">
              📲 WhatsApp Us
            </a>
          </motion.div>
          <motion.div variants={item} className="grid grid-cols-4 gap-4">
            {stats.map(s => (
              <div key={s.label} className="text-center">
                <div className="text-2xl font-bold text-[#d97706]">{s.val}</div>
                <div className="text-blue-200 text-xs mt-0.5">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" as const }}
          className="hidden md:block">
          <div className="bg-white rounded-3xl p-8 shadow-2xl">
            <h3 className="font-bold text-[#1e3a5f] text-lg mb-5">📅 Key Tax Deadlines</h3>
            <div className="space-y-4">
              {[
                { date: "31 Jul", task: "ITR Filing — Individuals", urgent: false },
                { date: "30 Sep", task: "Tax Audit — Businesses", urgent: false },
                { date: "31 Oct", task: "ITR Filing — Corporates", urgent: false },
                { date: "20th", task: "GST Return (Monthly)", urgent: true },
              ].map(d => (
                <div key={d.task} className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-center text-xs font-bold shrink-0 ${d.urgent ? "bg-red-100 text-red-700" : "bg-blue-50 text-[#1e3a5f]"}`}>{d.date}</div>
                  <span className="text-slate-700 text-sm">{d.task}</span>
                </div>
              ))}
            </div>
            <a href="#consultation" className="mt-6 block text-center bg-[#1e3a5f] text-white py-3 rounded-xl font-bold text-sm hover:bg-[#162d4a] transition-all">
              Don&apos;t Miss Deadlines — Contact Us
            </a>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none"><path d="M0 60L1440 60L1440 20C1200 50 960 5 720 20C480 35 240 0 0 20L0 60Z" fill="white"/></svg>
      </div>
    </section>
  );
}
