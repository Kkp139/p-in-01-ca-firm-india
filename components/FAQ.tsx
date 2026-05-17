"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  { q: "What documents do I need for ITR filing?", a: "For salaried individuals: Form 16, bank statements, investment proofs (80C, 80D), home loan interest certificate if applicable. For business: P&L statement, balance sheet, bank statements. We send you a complete checklist after the initial call." },
  { q: "How much does GST registration cost?", a: "Our fee for GST registration is ₹999 inclusive of government fees. We handle the entire application, document submission and follow-up with the GST department. Usually completed within 3–5 working days." },
  { q: "Can you file my ITR if I'm based outside Ahmedabad?", a: "Absolutely. We serve clients across Gujarat and India via WhatsApp and email. All document sharing, consultation, and delivery happens digitally. NRI clients from USA, UK, Australia also served." },
  { q: "What is the last date to file ITR without penalty?", a: "For individuals: 31st July of the assessment year. For businesses requiring audit: 31st October. Late filing attracts a penalty of ₹5,000 (₹1,000 if income is below ₹5 lakh). We ensure you never miss the deadline." },
  { q: "How do you handle GST notices?", a: "We draft responses, compile supporting documents, and appear before authorities on your behalf (with power of attorney). Our team has successfully resolved 100+ GST notices with zero penalties to clients." },
  { q: "Do you offer accounting for small businesses?", a: "Yes. We offer monthly bookkeeping, GST return filing, and annual ITR as a bundled package starting at ₹2,999/month. This covers complete accounting compliance for most small businesses." },
  { q: "I need to register a Private Limited Company — how long does it take?", a: "Company incorporation (Pvt Ltd) typically takes 7–10 working days from the date we receive all documents. We handle DIN, DSC, MCA filing, PAN/TAN, GST registration as a complete package." },
  { q: "What is your fee structure — do you charge upfront?", a: "We charge 50% upfront and 50% on completion for most services. For monthly retainer services (GST filing, bookkeeping), we invoice monthly. No hidden charges — all fees are quoted in advance." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="py-20 bg-slate-50" id="faq">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-4">Frequently Asked Questions</h2>
        </motion.div>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05, ease: "easeOut" as const }}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between px-6 py-4 text-left font-semibold text-[#1e3a5f] hover:bg-slate-50 transition-colors text-sm">
                <span>{f.q}</span>
                <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="text-[#d97706] text-2xl leading-none ml-4 shrink-0">+</motion.span>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: "easeOut" as const }} className="overflow-hidden">
                    <p className="px-6 pb-5 text-slate-600 text-sm leading-relaxed">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
