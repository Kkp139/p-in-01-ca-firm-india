"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function ConsultationForm() {
  const [form, setForm] = useState({ name: "", phone: "", type: "", query: "" });
  const wa = `Hi%20Shah%20%26%20Associates%2C%0AName%3A%20${encodeURIComponent(form.name)}%0AService%3A%20${encodeURIComponent(form.type)}%0AQuery%3A%20${encodeURIComponent(form.query)}`;

  return (
    <section className="py-20 bg-white" id="consultation">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-10">
          <span className="text-[#d97706] font-semibold text-sm uppercase tracking-wider">Free Consultation</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mt-2 mb-4">Book Your Free Consultation</h2>
          <p className="text-slate-600">15-minute call, zero cost. We&apos;ll tell you exactly what you need and how we can help.</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
          className="bg-slate-50 rounded-3xl p-8 border border-slate-200">
          <div className="grid sm:grid-cols-2 gap-5 mb-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Full Name *</label>
              <input className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/20 bg-white"
                placeholder="Your name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Phone / WhatsApp *</label>
              <input className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/20 bg-white"
                placeholder="+91 98765 43210" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
            </div>
          </div>
          <div className="mb-5">
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Service Required *</label>
            <select className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1e3a5f] bg-white"
              value={form.type} onChange={e => setForm({...form, type: e.target.value})}>
              <option value="">Select service</option>
              <option>GST Registration / Filing</option>
              <option>ITR Filing — Individual</option>
              <option>ITR Filing — Business</option>
              <option>Company / LLP Registration</option>
              <option>Audit</option>
              <option>NRI Taxation</option>
              <option>Other / Not Sure</option>
            </select>
          </div>
          <div className="mb-6">
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Brief Query</label>
            <textarea className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1e3a5f] bg-white resize-none" rows={3}
              placeholder="Tell us briefly what you need help with..." value={form.query} onChange={e => setForm({...form, query: e.target.value})} />
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href={`https://wa.me/919876543210?text=${wa}`} target="_blank" rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-[#25d366] hover:bg-[#20bc5a] text-white py-4 rounded-xl font-bold text-base transition-all shadow-lg shadow-green-200">
              📲 WhatsApp Consultation
            </a>
            <button className="flex-1 bg-[#1e3a5f] hover:bg-[#162d4a] text-white py-4 rounded-xl font-bold text-base transition-all">
              📧 Send Request
            </button>
          </div>
          <p className="text-center text-xs text-slate-400 mt-4">We respond within 2 hours · Mon–Sat 9am–7pm</p>
        </motion.div>
      </div>
    </section>
  );
}
