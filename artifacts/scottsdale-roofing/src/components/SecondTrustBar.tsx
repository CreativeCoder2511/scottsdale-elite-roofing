import { motion } from "framer-motion";

const badges = [
  {
    icon: (
      <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="24" cy="24" r="20" />
        <path d="M16 24l6 6 10-10" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "A+ BBB Accredited",
    sub: "Better Business Bureau",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M24 4l4 8h8l-6.5 5 2.5 8L24 20l-8 5 2.5-8L12 12h8z" strokeLinejoin="round" />
        <path d="M24 20v24" strokeLinecap="round" />
      </svg>
    ),
    title: "GAF Master Elite",
    sub: "Top 2% of U.S. Contractors",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M6 36L24 8l18 28H6z" strokeLinejoin="round" />
        <circle cx="24" cy="28" r="4" />
      </svg>
    ),
    title: "Owens Corning Preferred",
    sub: "Certified Installer",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M24 6l3.3 9.9H38l-8.5 6.2 3.3 9.9L24 25.8l-8.8 6.2 3.3-9.9L10 16h10.7z" strokeLinejoin="round" />
        <path d="M14 36h20" strokeLinecap="round" />
        <path d="M18 40h12" strokeLinecap="round" />
      </svg>
    ),
    title: "50+ 5-Star Reviews",
    sub: "This Month Alone",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="8" y="10" width="32" height="28" rx="4" />
        <path d="M8 18h32" strokeLinecap="round" />
        <path d="M16 14v-4M32 14v-4" strokeLinecap="round" />
        <path d="M16 26l4 4 8-8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "AZROC Licensed",
    sub: "License #188504 · Since 1999",
  },
];

export function SecondTrustBar() {
  return (
    <section className="py-10 px-4 sm:px-6 bg-[#1A1A1B] border-t border-b border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12">
          {badges.map((badge, i) => (
            <motion.div
              key={badge.title}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex items-center gap-3 text-gray-500 hover:text-[#B87333] transition-colors duration-300 cursor-default group"
            >
              <div className="flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                {badge.icon}
              </div>
              <div>
                <p className="text-sm font-semibold text-current leading-tight">{badge.title}</p>
                <p className="text-xs text-gray-600 group-hover:text-gray-400 transition-colors">{badge.sub}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
