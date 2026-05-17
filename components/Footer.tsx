export default function Footer() {
  return (
    <footer className="bg-[#0f2440] text-white pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">Shah & Associates</h3>
            <p className="text-blue-200 text-sm mb-1">Chartered Accountants</p>
            <p className="text-blue-300 text-xs mb-4">ICAI Firm Reg. No. 123456W<br/>GSTIN: 24AAAAA0000A1Z5</p>
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="text-[#25d366] text-sm font-medium hover:underline">📲 +91 98765 43210</a>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Our Services</h4>
            <ul className="space-y-2 text-blue-200 text-sm">
              {["GST Registration & Filing","ITR Filing","Company Registration","Statutory Audit","NRI Taxation","Business Advisory"].map(l=><li key={l}>• {l}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">For NRIs</h4>
            <ul className="space-y-2 text-blue-200 text-sm">
              {["NRI ITR Filing","FEMA Compliance","Property Transactions","Repatriation","Investment Advisory"].map(l=><li key={l}>• {l}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Contact Us</h4>
            <ul className="space-y-2 text-blue-200 text-sm">
              <li>📍 401 Shivalik Plaza, CG Road, Ahmedabad — 380006</li>
              <li>📞 +91 98765 43210</li>
              <li>✉️ info@shahca.com</li>
              <li>⏰ Mon–Sat: 9am–7pm</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-blue-900 pt-8">
          <p className="text-blue-300 text-xs leading-relaxed mb-3">
            Shah & Associates, Chartered Accountants, Ahmedabad — Expert CA services including GST filing, ITR filing, income tax returns, company registration, LLP formation, statutory audit, tax audit and NRI taxation across Ahmedabad, Surat, Vadodara and Gujarat. ICAI registered firm serving 500+ clients since 2009.
          </p>
          <p className="text-blue-400 text-xs">© 2024 Shah & Associates, Chartered Accountants. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
