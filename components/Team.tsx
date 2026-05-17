"use client";
import { motion } from "framer-motion";

const team = [
  { name: "CA Rajesh Shah", role: "Founding Partner", qual: "B.Com, FCA — ICAI MRN 123456", exp: "22 years", spec: "Direct Tax, Corporate Law, NRI Taxation", initial: "RS" },
  { name: "CA Priya Mehta", role: "Partner — GST", qual: "M.Com, ACA — ICAI MRN 234567", exp: "14 years", spec: "GST, Indirect Tax, Customs", initial: "PM" },
  { name: "CA Ankit Patel", role: "Partner — Audit", qual: "B.Com, FCA — ICAI MRN 345678", exp: "12 years", spec: "Statutory Audit, Internal Audit, MSME", initial: "AP" },
];

export default function Team() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <span className="text-[#d97706] font-semibold text-sm uppercase tracking-wider">Our Team</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mt-2 mb-4">Meet Your CA Partners</h2>
          <p className="text-slate-600">Qualified, experienced, and personally accountable for every client.</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-8">
          {team.map((m, i) => (
            <motion.div key={m.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12, ease: "easeOut" as const }}
              className="text-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#1e3a5f] to-[#2d5a8e] flex items-center justify-center text-2xl font-bold text-white mx-auto mb-5 shadow-lg">
                {m.initial}
              </div>
              <h3 className="font-bold text-[#1e3a5f] text-xl mb-1">{m.name}</h3>
              <p className="text-[#d97706] font-semibold text-sm mb-2">{m.role}</p>
              <p className="text-slate-500 text-xs mb-3">{m.qual}</p>
              <div className="bg-slate-50 rounded-xl p-4 text-left space-y-2">
                <div className="flex justify-between text-sm"><span className="text-slate-500">Experience</span><span className="font-semibold text-slate-700">{m.exp}</span></div>
                <div className="text-sm"><span className="text-slate-500">Specialises in:</span><p className="text-slate-700 font-medium mt-0.5">{m.spec}</p></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
