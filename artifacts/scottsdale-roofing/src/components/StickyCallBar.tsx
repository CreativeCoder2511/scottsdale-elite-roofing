import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export function StickyCallBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed bottom-0 left-0 right-0 z-50 md:hidden safe-area-bottom"
        >
          <div className="glass border-t border-white/10 p-4 flex gap-3">
            <a
              href="tel:+14805550100"
              className="flex-1 min-h-[52px] rounded-2xl bg-[#B87333] text-white font-bold text-base flex items-center justify-center gap-2 pulse-copper"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z" />
              </svg>
              Tap to Call Now
            </a>
            <a
              href="#contact"
              className="flex-1 min-h-[52px] rounded-2xl border border-[#B87333] text-[#B87333] font-bold text-base flex items-center justify-center"
            >
              Free Estimate
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
