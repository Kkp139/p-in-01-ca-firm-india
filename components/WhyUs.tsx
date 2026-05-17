"use client";
import { motion } from "framer-motion";

const reasons = [
  { icon: "🎓", title: "ICAI Registered", desc: "All our CAs are registered members of the Institute of Chartered Accountants of India. License verified, always compliant." },
  { icon: "🗣️", title: "Plain Language", desc: "We explain everything in simple terms — no confusing jargon. You'll understand exactly what we're doing and why." },
  { icon: "⚡", title: "Fast Turnaround", desc: "ITR filed within 24 hours of receiving documents. GST returns never missed. We work to your deadline, not ours." },
  { icon: "🔒", title: "100% Confidential", desc: "Your financial data is completely secure. We never share client information. Professional client privilege guaranteed." },
  { icon: "📱", title: "Always Reachable", desc: "WhatsApp, phone, email — we respond within 2 hours during business hours. No chasing required." },
  { icon: "💡", title: "Proactive Tax Saving", desc: "We don't just file — we advise. Clients save an average of ₹40,000/year through legal tax planning strategies." },
];

export default function WhyUs() {
  return (
    <section className="py-20 bg-slate-50" id="why-us">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-4">Why 500+ Clients Trust Us</h2>
          <p className="text-slate-600 max-w-xl mx-auto">We&apos;re not just accountants — we&apos;re your financial co-pilots.</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <motion.div key={r.title} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" as const }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <div className="text-3xl mb-3">{r.icon}</div>
              <h3 className="font-bold text-[#1e3a5f] mb-2">{r.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
