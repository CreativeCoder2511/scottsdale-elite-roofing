import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function VideoTestimonial() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section className="py-16 px-4 sm:px-6 bg-[#1A1A1B]">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <p className="text-xs uppercase tracking-widest text-[#B87333] font-semibold mb-3">Video Stories</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">
            Hear From Our Clients
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Real homeowners share their Scottsdale Elite Roofing experience.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-5">
          {[
            {
              title: "Paradise Valley client shares her experience",
              subtitle: "Full tile restoration · 4,800 sq ft",
              duration: "3:24",
            },
            {
              title: "Arcadia homeowner after monsoon emergency",
              subtitle: "24-hour emergency response",
              duration: "2:11",
            },
            {
              title: "DC Ranch: Insurance claim walkthrough",
              subtitle: "Full claim handled for client",
              duration: "4:07",
            },
          ].map((video, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="group cursor-pointer"
              onClick={() => setModalOpen(true)}
            >
              {/* Thumbnail */}
              <div className="relative rounded-2xl overflow-hidden aspect-video bg-gradient-to-br from-[#2F2F31] to-[#1A1A1B] mb-3 border border-white/8">
                {/* Background pattern */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-full h-full opacity-5" viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice">
                    <defs>
                      <pattern id={`grid-${i}`} width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#B87333" strokeWidth="0.5"/>
                      </pattern>
                    </defs>
                    <rect width="400" height="225" fill={`url(#grid-${i})`} />
                  </svg>
                </div>

                {/* Copper gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#B87333]/20 to-transparent" />

                {/* Play button */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  whileHover={{ scale: 1.1 }}
                >
                  <div className="w-14 h-14 rounded-full bg-[#B87333] flex items-center justify-center shadow-lg shadow-black/40 group-hover:bg-[#9a6028] transition-colors">
                    <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </motion.div>

                {/* Duration badge */}
                <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/70 text-white text-xs font-mono">
                  {video.duration}
                </div>
              </div>

              <p className="text-white text-sm font-medium leading-snug mb-1 group-hover:text-[#B87333] transition-colors">
                Watch: {video.title}
              </p>
              <p className="text-gray-500 text-xs">{video.subtitle}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={() => setModalOpen(false)}
          >
            <div className="absolute inset-0 bg-black/85 backdrop-blur-sm" />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative glass-card p-8 max-w-md w-full text-center z-10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-16 h-16 rounded-full bg-[#B87333]/20 border border-[#B87333]/30 flex items-center justify-center mx-auto mb-5">
                <svg className="w-7 h-7 text-[#B87333]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl font-bold text-white mb-3">Coming Soon</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Video testimonial coming soon — client interview recording in progress. In the meantime, read our written reviews or call us directly.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="#contact"
                  onClick={() => setModalOpen(false)}
                  className="flex-1 min-h-[44px] rounded-2xl bg-[#B87333] text-white font-semibold text-sm flex items-center justify-center hover:bg-[#9a6028] transition-colors"
                >
                  Get Free Estimate
                </a>
                <button
                  onClick={() => setModalOpen(false)}
                  className="flex-1 min-h-[44px] rounded-2xl border border-white/15 text-gray-400 text-sm hover:text-white transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
