import { motion } from "framer-motion";

export function Footer() {
  return (
    <footer className="bg-[#111111] border-t border-white/10 pt-14 pb-8 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div className="lg:col-span-2">
            <div className="font-serif text-xl font-bold text-white mb-1">
              Scottsdale Elite Roofing
            </div>
            <div className="text-[#B87333] text-xs font-medium tracking-widest uppercase mb-4">
              AZROC License #188504
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm mb-4">
              Scottsdale's premier luxury roofing contractor since 1999. Licensed, bonded, and insured for residential and commercial roofing throughout the Phoenix Metro area.
            </p>
            <div className="flex items-center gap-3 text-gray-500">
              {["★★★★★", "5.0 (400+ Reviews)", "Google"].map((t, i) => (
                <span key={i} className={i === 0 ? "text-yellow-400" : "text-xs"}>{t}</span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Services</h4>
            <ul className="space-y-2.5">
              {["Tile Roof Restoration", "Foam SPF Coatings", "Monsoon Damage Repair", "New Roof Installation", "Roof Inspection", "Emergency Repairs"].map((s) => (
                <li key={s}>
                  <a href="#services" className="text-gray-400 text-sm hover:text-[#B87333] transition-colors">{s}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <svg className="w-4 h-4 text-[#B87333] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-gray-400 text-sm">7500 E. Pinnacle Peak Rd.<br />Scottsdale, AZ 85255</span>
              </li>
              <li className="flex items-center gap-2.5">
                <svg className="w-4 h-4 text-[#B87333] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z" />
                </svg>
                <a href="tel:+14805550100" className="text-gray-400 text-sm hover:text-[#B87333] transition-colors">(480) 555-0100</a>
              </li>
              <li className="flex items-center gap-2.5">
                <svg className="w-4 h-4 text-[#B87333] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:info@scottsdaleeliteroofing.com" className="text-gray-400 text-sm hover:text-[#B87333] transition-colors">info@scottsdaleeliteroofing.com</a>
              </li>
              <li className="mt-2">
                <span className="text-xs text-gray-500">Mon–Sat 7am–7pm | 24/7 Emergency</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-gray-500 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} Scottsdale Elite Roofing. All rights reserved. | AZROC License #188504 | Licensed, Bonded &amp; Insured
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
