"use client";
import { motion } from "framer-motion";

const services = [
  { icon: "📋", title: "NRI ITR Filing", desc: "File Indian income tax returns for rental income, capital gains & other India-sourced income. DTAA benefits applied." },
  { icon: "🏠", title: "Property Transactions", desc: "TDS on property purchase/sale, repatriation of proceeds, and capital gains tax planning for NRI property owners." },
  { icon: "💱", title: "FEMA Compliance", desc: "Foreign Exchange Management Act compliance for NRI investments, remittances and overseas transactions." },
  { icon: "🏦", title: "NRE/NRO Advisory", desc: "Guidance on maintaining NRE/NRO accounts, repatriation limits, and tax-efficient account structuring." },
  { icon: "📈", title: "Investment Compliance", desc: "Mutual funds, stocks, fixed deposits — we ensure all NRI investments are fully compliant with SEBI and RBI regulations." },
  { icon: "💻", title: "Remote Service", desc: "Complete service via video call and digital document sharing. Clients in USA, UK, Australia, Canada, UAE all served." },
];

export default function NRIServices() {
  return (
    <section className="py-20 bg-[#fefce8]" id="nri-services">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <span className="text-[#d97706] font-semibold text-sm uppercase tracking-wider">🌏 For NRIs</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mt-2 mb-4">NRI Tax & Compliance Services</h2>
          <p className="text-slate-600 max-w-xl mx-auto">Serving NRIs in USA, UK, Australia, Canada, UAE & Singapore. Complete India tax compliance — handled remotely.</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mb-10">
          {services.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" as const }}
              className="bg-white rounded-2xl p-6 border border-yellow-100 shadow-sm">
              <div className="text-3xl mb-3">{s.icon}</div>
              <h3 className="font-bold text-[#1e3a5f] mb-2">{s.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4, ease: "easeOut" as const }} className="text-center">
          <a href="https://wa.me/919876543210?text=Hi%2C%20I%20am%20an%20NRI%20and%20need%20CA%20services%20for%20India." target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#d97706] hover:bg-[#b45309] text-white px-8 py-4 rounded-full font-bold transition-all shadow-lg">
            📲 NRI Query on WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
