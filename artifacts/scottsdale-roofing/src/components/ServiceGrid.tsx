import { motion } from "framer-motion";

const services = [
  {
    icon: (
      <svg className="w-10 h-10" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 36 L24 8 L44 36" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 36 L8 44 L40 44 L40 36" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M17 44 L17 34 Q24 28 31 34 L31 44" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 26 L36 26" strokeLinecap="round" />
      </svg>
    ),
    title: "Tile Roof Restoration",
    description:
      "Arizona's premier tile roof specialists. We restore, repair, and replace clay and concrete tile systems — preserving your home's value and beauty while ensuring decades of protection.",
    features: ["Clay & Concrete Tile", "Underlayment Replacement", "Valley Flashing", "25-Year Warranty"],
    tag: "Most Popular",
  },
  {
    icon: (
      <svg className="w-10 h-10" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M6 18 L24 6 L42 18 L42 42 L6 42 Z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6 18 L42 18" strokeLinecap="round" />
        <circle cx="24" cy="30" r="6" />
        <path d="M24 24 L24 18" strokeLinecap="round" />
      </svg>
    ),
    title: "Foam SPF Coatings",
    description:
      "Spray Polyurethane Foam is the ultimate flat roof solution for Scottsdale's extreme heat. Creates a seamless, waterproof barrier that dramatically lowers your cooling bills.",
    features: ["Seamless Waterproofing", "R-Value Insulation", "Flat & Low-Slope", "Energy Star Rated"],
    tag: "Energy Savings",
  },
  {
    icon: (
      <svg className="w-10 h-10" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M8 40 L8 16 L24 6 L40 16 L40 40 Z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 20 L8 16" strokeLinecap="round" />
        <path d="M44 20 L40 16" strokeLinecap="round" />
        <path d="M16 28 Q24 22 32 28" strokeLinecap="round" />
        <path d="M18 34 Q24 28 30 34" strokeLinecap="round" />
        <path d="M14 40 Q24 32 34 40" strokeLinecap="round" />
        <circle cx="24" cy="14" r="3" />
      </svg>
    ),
    title: "Monsoon Damage Repair",
    description:
      "When Scottsdale's monsoons strike, every minute counts. Our 24/7 emergency response teams provide immediate tarping, leak containment, and full structural repair.",
    features: ["24/7 Emergency Response", "Insurance Claims Help", "Storm Documentation", "Same-Day Service"],
    tag: "24/7 Emergency",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.5, ease: "easeOut" },
  }),
};

export function ServiceGrid() {
  return (
    <section id="services" className="py-20 px-4 sm:px-6 bg-[#1A1A1B]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-xs uppercase tracking-widest text-[#B87333] font-semibold mb-3">Our Expertise</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">
            Elite Roofing Solutions
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-base">
            From Scottsdale's luxury estates to commercial properties — comprehensive roofing services built for Arizona's demanding climate.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="glass-card p-6 flex flex-col group cursor-default"
            >
              <div className="flex items-start justify-between mb-5">
                <div className="text-[#B87333] group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <span className="text-xs px-3 py-1 rounded-full bg-[#B87333]/15 text-[#B87333] font-semibold border border-[#B87333]/20">
                  {service.tag}
                </span>
              </div>

              <h3 className="font-serif text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-5 flex-1">{service.description}</p>

              <ul className="space-y-2 mb-6">
                {service.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2 text-xs text-gray-300">
                    <svg className="w-4 h-4 text-[#B87333] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feat}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className="min-h-[44px] flex items-center justify-center rounded-2xl border border-[#B87333]/40 text-[#B87333] text-sm font-semibold hover:bg-[#B87333] hover:text-white transition-all duration-200"
              >
                Get Free Quote
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
