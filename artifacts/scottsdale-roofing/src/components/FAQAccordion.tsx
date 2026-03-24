import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "What is cool roof technology and why do I need it in Scottsdale?",
    a: "Cool roof technology uses specially engineered materials — typically reflective coatings or light-colored tiles — that reflect up to 85% of the sun's radiant heat instead of absorbing it. In Scottsdale, where summer temperatures regularly exceed 115°F, a conventional dark roof can reach 180°F on its surface. Cool roofs can reduce that to under 100°F, significantly lowering your attic temperature and cutting cooling costs by 10–15%. It's one of the highest-ROI home improvements you can make in the Phoenix metro area.",
  },
  {
    q: "How long does a tile roof last in Arizona heat?",
    a: "Quality tile roofs — clay or concrete — can last 50 years or more in Arizona with proper maintenance. The tile itself is extremely durable in dry desert conditions. However, the underlayment beneath the tile typically needs replacement every 20–30 years, and flashing can corrode faster in monsoon conditions. We recommend a professional inspection every 1–2 years to catch small issues before they become costly repairs. Our 25-year warranty covers both tile and underlayment.",
  },
  {
    q: "Does my insurance cover monsoon damage?",
    a: "Most standard homeowner's insurance policies in Arizona do cover storm and wind damage from monsoons, including damage from falling debris, hail, and wind-driven rain. However, coverage varies by policy — some have specific exclusions or deductibles for wind/hail. We work directly with all major insurers including State Farm, Farmers, Allstate, and Liberty Mutual. Our claim specialists will review your policy, document the damage professionally, and handle all communication with your insurer at no additional cost to you.",
  },
  {
    q: "How fast can you respond to a storm emergency?",
    a: "Our emergency response team is available 24/7, 365 days a year. During active monsoon season (June–September), we maintain crews on standby specifically for emergency calls. We aim to have a team on-site for assessment and tarping within 3–4 hours of your call. Full repairs are typically scheduled within 24–72 hours depending on severity and parts availability. We never leave a home exposed — emergency weatherproofing is our first priority.",
  },
  {
    q: "Do you offer financing options for roof replacement?",
    a: "Yes — we offer flexible financing starting at 3.9% APR for qualified buyers, with terms from 24 to 84 months. A new roof can be as low as a few hundred dollars per month, often less than the energy savings it generates. We work with several lending partners and can typically provide same-day financing approval. Use our financing calculator above to estimate your monthly payment before you even call us.",
  },
  {
    q: "What is your AZROC license number and what does it mean?",
    a: "Our AZROC license number is #188504. AZROC stands for Arizona Registrar of Contractors — the state agency that licenses, bonds, and insures all Arizona contractors. A valid AZROC license means we've passed background checks, carry required insurance ($1M+ general liability), post a contractor bond, and meet ongoing continuing education requirements. Before hiring any roofer in Arizona, always verify their AZROC license at the official state website. Hiring an unlicensed contractor voids your homeowner's insurance coverage.",
  },
];

export function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 px-4 sm:px-6 bg-[#1A1A1B]">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-xs uppercase tracking-widest text-[#B87333] font-semibold mb-3">FAQ</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">
            Common Roofing Questions
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Answers from our licensed AZROC roofing specialists.
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={`glass-card overflow-hidden transition-all duration-200 ${
                openIndex === i ? "border-[#B87333]/30" : ""
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-start justify-between gap-4 p-5 text-left min-h-[64px]"
                aria-expanded={openIndex === i}
              >
                <span className={`text-sm sm:text-base font-semibold leading-snug transition-colors ${
                  openIndex === i ? "text-[#B87333]" : "text-white"
                }`}>
                  {faq.q}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === i ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0 w-6 h-6 rounded-full border border-white/20 flex items-center justify-center mt-0.5"
                >
                  <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                  </svg>
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 border-t border-white/5">
                      <p className="text-gray-400 text-sm leading-relaxed pt-4">{faq.a}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-8"
        >
          <p className="text-gray-500 text-sm">
            Have another question?{" "}
            <a href="#contact" className="text-[#B87333] hover:underline font-medium">
              Ask our team →
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
