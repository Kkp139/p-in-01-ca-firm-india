"use client";
import { motion } from "framer-motion";

const services = [
  { icon: "📊", title: "GST Services", items: ["GST Registration", "Monthly/Quarterly Returns", "GST Audit", "Reconciliation", "Notice Handling"], price: "₹999/month onwards" },
  { icon: "📝", title: "Income Tax", items: ["ITR Filing (Individuals)", "Business ITR", "Tax Planning", "Capital Gains", "Notice Response"], price: "₹999 onwards" },
  { icon: "🏢", title: "Company Registration", items: ["Private Ltd Company", "LLP Registration", "OPC Registration", "Partnership Firm", "Proprietorship"], price: "₹4,999 onwards" },
  { icon: "🔍", title: "Audit & Assurance", items: ["Statutory Audit", "Tax Audit", "Internal Audit", "Stock Audit", "Forensic Audit"], price: "Custom quote" },
  { icon: "🌏", title: "NRI Taxation", items: ["NRI ITR Filing", "FEMA Compliance", "Repatriation", "Property Tax", "DTAA Benefits"], price: "₹4,999 onwards" },
  { icon: "💼", title: "Business Advisory", items: ["Startup Consulting", "Financial Planning", "Loan Documentation", "MCA Filings", "MSME Registration"], price: "₹2,999 onwards" },
];

export default function Services() {
  return (
    <section className="py-20 bg-white" id="services">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <span className="text-[#d97706] font-semibold text-sm uppercase tracking-wider">What We Do</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mt-2 mb-4">Our CA Services</h2>
          <p className="text-slate-600 max-w-xl mx-auto">Comprehensive financial & compliance services in plain language — no jargon, no surprises.</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" as const }}
              whileHover={{ y: -4 }}
              className="bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:shadow-lg hover:border-[#1e3a5f]/20 transition-all group">
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="font-bold text-[#1e3a5f] text-lg mb-3">{s.title}</h3>
              <ul className="space-y-1.5 mb-4">
                {s.items.map(it => <li key={it} className="text-slate-600 text-sm flex items-center gap-2"><span className="text-[#d97706]">›</span>{it}</li>)}
              </ul>
              <div className="border-t border-slate-200 pt-4 flex items-center justify-between">
                <span className="text-xs text-slate-500">Starting</span>
                <span className="font-bold text-[#1e3a5f] text-sm">{s.price}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
