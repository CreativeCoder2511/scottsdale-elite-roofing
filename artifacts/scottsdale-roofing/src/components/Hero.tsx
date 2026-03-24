import { motion, AnimatePresence } from "framer-motion";
import { WeatherMode } from "@/hooks/useWeather";

interface HeroProps {
  mode: WeatherMode;
  manualOverride: WeatherMode | null;
  setManualOverride: (v: WeatherMode | null) => void;
  temp: number | null;
  condition: string;
}

const content = {
  sunny: {
    headline: "Scottsdale's Heat-Shield Roofing: Engineered to Outlast the Arizona Sun.",
    sub: "Our cool-roof systems reflect up to 85% of solar heat — dramatically reducing energy costs while protecting your home for decades in the brutal Scottsdale sun.",
    cta: "Get 72-Hour Rapid Repair",
    badge: "COOL ROOF SPECIALIST",
    badgeColor: "bg-amber-500",
    heroGradient: "from-[#1A1A1B] via-[#2a1a0a] to-[#1A1A1B]",
    accentColor: "text-amber-400",
  },
  storm: {
    headline: "24/7 EMERGENCY MONSOON LEAK REPAIR.",
    sub: "Scottsdale's monsoon season demands rapid response. Our crews are on standby 24/7 to stop leaks, prevent water damage, and restore your roof — usually within 24 hours.",
    cta: "Priority Storm Response",
    badge: "24/7 EMERGENCY SERVICE",
    badgeColor: "bg-blue-600",
    heroGradient: "from-[#0a0f1a] via-[#111827] to-[#1A1A1B]",
    accentColor: "text-blue-400",
  },
};

export function Hero({ mode, manualOverride, setManualOverride, temp, condition }: HeroProps) {
  const c = content[mode];
  const isStorm = mode === "storm";

  return (
    <section
      className={`relative min-h-[92vh] flex flex-col items-center justify-center bg-gradient-to-br ${c.heroGradient} overflow-hidden px-4 py-20`}
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className={`absolute top-0 left-0 w-full h-full bg-gradient-to-br ${isStorm ? "from-blue-900/10" : "from-amber-900/10"} to-transparent`} />
        <div className={`absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full blur-3xl opacity-10 ${isStorm ? "bg-blue-500" : "bg-amber-500"}`} />
        {/* Roof silhouette */}
        <svg className="absolute bottom-0 left-0 right-0 w-full opacity-5" viewBox="0 0 1440 200" preserveAspectRatio="none">
          <path d="M0,200 L0,120 L360,20 L720,120 L1080,20 L1440,120 L1440,200 Z" fill="#B87333" />
        </svg>
      </div>

      <div className="relative max-w-4xl mx-auto text-center z-10">
        {/* Badge */}
        <motion.div
          key={mode + "-badge"}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold text-white tracking-widest uppercase mb-6 ${c.badgeColor}`}
        >
          {isStorm && (
            <span className="w-2 h-2 rounded-full bg-white animate-ping inline-block" />
          )}
          {c.badge}
        </motion.div>

        {/* Headline */}
        <AnimatePresence mode="wait">
          <motion.h1
            key={mode + "-headline"}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
          >
            {c.headline}
          </motion.h1>
        </AnimatePresence>

        {/* Subheadline */}
        <AnimatePresence mode="wait">
          <motion.p
            key={mode + "-sub"}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            {c.sub}
          </motion.p>
        </AnimatePresence>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">
          <motion.a
            href="#contact"
            key={mode + "-cta"}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className={`min-h-[52px] px-8 py-3.5 rounded-2xl text-white font-bold text-base transition-all duration-200 ${
              isStorm
                ? "bg-[#B87333] pulse-copper shadow-lg shadow-copper/30"
                : "bg-[#B87333] hover:bg-[#9a6028] shadow-lg"
            }`}
          >
            {c.cta}
          </motion.a>
          <motion.a
            href="tel:+14805550100"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="min-h-[52px] px-8 py-3.5 rounded-2xl border border-white/20 text-white font-semibold text-base hover:bg-white/10 transition-colors duration-200 flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z" />
            </svg>
            (480) 555-0100
          </motion.a>
        </div>

        {/* Weather status & demo toggle */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {temp && (
            <div className={`text-xs ${c.accentColor} flex items-center gap-1.5`}>
              <span className="capitalize">{condition}</span>
              <span>·</span>
              <span>{Math.round(temp)}°F in Scottsdale</span>
            </div>
          )}
          <div className="flex items-center gap-2 glass px-3 py-1.5 rounded-full">
            <span className="text-xs text-gray-400">Demo Mode:</span>
            <button
              onClick={() => setManualOverride(manualOverride === "sunny" ? null : "sunny")}
              className={`text-xs px-2 py-0.5 rounded-full transition-colors min-h-[28px] ${
                manualOverride === "sunny" ? "bg-amber-500 text-white" : "text-gray-400 hover:text-white"
              }`}
            >
              ☀️ Sunny
            </button>
            <button
              onClick={() => setManualOverride(manualOverride === "storm" ? null : "storm")}
              className={`text-xs px-2 py-0.5 rounded-full transition-colors min-h-[28px] ${
                manualOverride === "storm" ? "bg-blue-600 text-white" : "text-gray-400 hover:text-white"
              }`}
            >
              ⛈ Storm
            </button>
          </div>
        </div>
      </div>

      {/* Trust indicators */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="relative z-10 mt-16 grid grid-cols-3 gap-4 max-w-2xl mx-auto w-full"
      >
        {[
          { label: "Years Experience", value: "25+" },
          { label: "Roofs Completed", value: "3,200+" },
          { label: "Satisfaction Rate", value: "99%" },
        ].map((stat) => (
          <div key={stat.label} className="glass-card text-center py-4 px-2">
            <div className="text-2xl font-bold text-[#B87333] font-serif">{stat.value}</div>
            <div className="text-xs text-gray-400 mt-1">{stat.label}</div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
