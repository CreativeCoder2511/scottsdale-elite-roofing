import { motion } from "framer-motion";

const partners = [
  {
    name: "GAF Master Elite",
    logo: (
      <svg viewBox="0 0 120 40" className="w-24 h-10">
        <rect width="120" height="40" rx="4" fill="currentColor" fillOpacity="0.1" />
        <text x="60" y="26" textAnchor="middle" fontSize="11" fontWeight="bold" fill="currentColor">GAF MASTER</text>
        <text x="60" y="36" textAnchor="middle" fontSize="8" fill="currentColor">ELITE CONTRACTOR</text>
      </svg>
    ),
  },
  {
    name: "BBB A+",
    logo: (
      <svg viewBox="0 0 120 40" className="w-24 h-10">
        <rect width="120" height="40" rx="4" fill="currentColor" fillOpacity="0.1" />
        <text x="60" y="22" textAnchor="middle" fontSize="16" fontWeight="bold" fill="currentColor">BBB</text>
        <text x="60" y="35" textAnchor="middle" fontSize="11" fill="currentColor">A+ RATED</text>
      </svg>
    ),
  },
  {
    name: "Owens Corning",
    logo: (
      <svg viewBox="0 0 120 40" className="w-24 h-10">
        <rect width="120" height="40" rx="4" fill="currentColor" fillOpacity="0.1" />
        <text x="60" y="20" textAnchor="middle" fontSize="9" fontWeight="bold" fill="currentColor">OWENS CORNING</text>
        <text x="60" y="33" textAnchor="middle" fontSize="8" fill="currentColor">PREFERRED CONTRACTOR</text>
      </svg>
    ),
  },
  {
    name: "AZROC Licensed",
    logo: (
      <svg viewBox="0 0 120 40" className="w-24 h-10">
        <rect width="120" height="40" rx="4" fill="currentColor" fillOpacity="0.1" />
        <text x="60" y="20" textAnchor="middle" fontSize="12" fontWeight="bold" fill="currentColor">AZROC</text>
        <text x="60" y="33" textAnchor="middle" fontSize="8" fill="currentColor">LICENSED #188504</text>
      </svg>
    ),
  },
  {
    name: "Google 5-Star",
    logo: (
      <svg viewBox="0 0 120 40" className="w-24 h-10">
        <rect width="120" height="40" rx="4" fill="currentColor" fillOpacity="0.1" />
        <text x="60" y="18" textAnchor="middle" fontSize="9" fill="currentColor">GOOGLE REVIEWS</text>
        <text x="60" y="32" textAnchor="middle" fontSize="14" fill="currentColor">★★★★★</text>
      </svg>
    ),
  },
];

export function TrustBar() {
  return (
    <section className="py-12 border-y border-white/10 bg-[#2F2F31]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-xs uppercase tracking-widest text-gray-500 mb-8 font-medium"
        >
          Trusted Certifications &amp; Partners
        </motion.p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {partners.map((partner, i) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-gray-500 hover:text-[#B87333] transition-colors duration-300 cursor-default"
              title={partner.name}
            >
              {partner.logo}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
