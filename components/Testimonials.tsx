"use client";
import { motion } from "framer-motion";

const testimonials = [
  { name: "Kiran Shah", biz: "Textile Exporter, Surat", rating: 5, text: "Shah & Associates handle all our GST, ITR and audit work. Never missed a deadline in 6 years. CA Rajesh explains everything clearly. Highly trustworthy." },
  { name: "Meera Joshi", biz: "NRI — Melbourne, Australia", rating: 5, text: "They handled my property sale in Ahmedabad while I was in Australia. FEMA compliance, TDS, repatriation — everything was perfectly managed remotely." },
  { name: "Anand Patel", biz: "IT Startup Founder, Ahmedabad", rating: 5, text: "Company registration done in 4 days, GST obtained in 2 more. They guided us through every startup compliance requirement. Great team!" },
  { name: "Sunita Mehta", biz: "Salaried Professional", rating: 5, text: "I switched from an online portal to Shah & Associates. They found deductions I didn't know existed. Saved ₹38,000 in tax last year!" },
  { name: "Ramesh Gupta", biz: "Restaurant Owner, Vadodara", rating: 5, text: "Monthly GST returns, annual audit, MSME registration — they handle everything for our chain of 3 restaurants. Very professional team." },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-3">What Our Clients Say</h2>
          <div className="flex items-center justify-center gap-2">
            <span className="text-amber-400 text-xl">★★★★★</span>
            <span className="text-slate-600 font-medium">4.9/5 · 500+ clients served</span>
          </div>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" as const }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <div className="flex mb-3">{Array.from({length:t.rating}).map((_,j)=><span key={j} className="text-amber-400">★</span>)}</div>
              <p className="text-slate-700 text-sm leading-relaxed mb-4 italic">&quot;{t.text}&quot;</p>
              <div className="border-t border-slate-100 pt-4">
                <div className="font-bold text-[#1e3a5f]">{t.name}</div>
                <div className="text-[#d97706] text-xs font-medium">{t.biz}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
