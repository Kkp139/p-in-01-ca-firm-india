"use client";
import { motion } from "framer-motion";

const steps = [
  { n: "01", icon: "☎️", title: "Free Consultation", desc: "Call or WhatsApp us. We understand your requirements in a 15-minute discussion — zero cost, zero obligation." },
  { n: "02", icon: "📋", title: "Document Checklist", desc: "We send you a simple checklist. Share documents via WhatsApp or email — no physical visit needed." },
  { n: "03", icon: "⚙️", title: "We Handle Everything", desc: "Filing, compliance, liaison with authorities — we manage it all. You receive updates at every milestone." },
  { n: "04", icon: "✅", title: "Done & Delivered", desc: "You receive the filed returns, certificates, or registration documents. On time, every time." },
];

export default function Process() {
  return (
    <section className="py-20 bg-gradient-to-br from-[#1e3a5f] to-[#0f2440] text-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How We Work — 3 Simple Steps</h2>
          <p className="text-blue-200 max-w-xl mx-auto">No office visits required. Everything handled remotely, efficiently.</p>
        </motion.div>
        <div className="grid md:grid-cols-4 gap-6 relative">
          <div className="hidden md:block absolute top-10 left-[12%] right-[12%] h-px bg-white/20" />
          {steps.map((s, i) => (
            <motion.div key={s.n} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12, ease: "easeOut" as const }}
              className="relative z-10 text-center">
              <div className="w-20 h-20 rounded-full bg-white/10 border-2 border-[#d97706] flex flex-col items-center justify-center mx-auto mb-5">
                <span className="text-xl">{s.icon}</span>
                <span className="text-[#d97706] text-xs font-bold">{s.n}</span>
              </div>
              <h3 className="font-bold text-white text-base mb-2">{s.title}</h3>
              <p className="text-blue-200 text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
