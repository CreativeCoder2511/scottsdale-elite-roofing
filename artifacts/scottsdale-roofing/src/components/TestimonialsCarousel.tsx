import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const reviews = [
  {
    id: 1,
    name: "John M.",
    neighborhood: "Arcadia",
    rating: 5,
    text: "They fixed my tile roof in 2 days. Professional and clean. The crew arrived on time, worked efficiently, and left the property spotless. Couldn't be happier with the results.",
    date: "March 2024",
    avatar: "JM",
  },
  {
    id: 2,
    name: "Sarah K.",
    neighborhood: "Paradise Valley",
    rating: 5,
    text: "Emergency monsoon repair saved my home. Highly recommend. They responded within 3 hours of my call, contained the leak the same night, and completed the full repair within 48 hours.",
    date: "August 2024",
    avatar: "SK",
  },
  {
    id: 3,
    name: "Robert T.",
    neighborhood: "Silverleaf",
    rating: 5,
    text: "Cool roof technology cut my AC bill by 12%. After seeing my neighbors' results, I finally made the call. Best home improvement investment I've made in 10 years of living in Arizona.",
    date: "June 2024",
    avatar: "RT",
  },
  {
    id: 4,
    name: "Linda P.",
    neighborhood: "DC Ranch",
    rating: 5,
    text: "Handled our entire insurance claim from start to finish. I didn't have to deal with a single phone call. The roof looks better than it did when we bought the house.",
    date: "September 2024",
    avatar: "LP",
  },
  {
    id: 5,
    name: "David H.",
    neighborhood: "Scottsdale",
    rating: 5,
    text: "Called at 11pm during a monsoon — someone answered. They were at my house by 7am. Professionalism and responsiveness I've never experienced from any contractor.",
    date: "July 2024",
    avatar: "DH",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < count ? "fill-yellow-400 text-yellow-400" : "fill-gray-600 text-gray-600"}`}
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [dir, setDir] = useState(1);

  const next = useCallback(() => {
    setDir(1);
    setCurrent((c) => (c + 1) % reviews.length);
  }, []);

  const prev = useCallback(() => {
    setDir(-1);
    setCurrent((c) => (c - 1 + reviews.length) % reviews.length);
  }, []);

  const goTo = useCallback((i: number) => {
    setDir(i > current ? 1 : -1);
    setCurrent(i);
  }, [current]);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next, paused]);

  const review = reviews[current];

  return (
    <section className="py-20 px-4 sm:px-6 bg-[#2F2F31]/20">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-xs uppercase tracking-widest text-[#B87333] font-semibold mb-3">Client Reviews</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-3">
            What Scottsdale Homeowners Say
          </h2>
          <div className="flex items-center justify-center gap-2">
            <Stars count={5} />
            <span className="text-gray-400 text-sm">5.0 average · 400+ verified reviews</span>
          </div>
        </motion.div>

        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="glass-card p-8 sm:p-10 min-h-[260px] flex flex-col justify-between overflow-hidden">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={review.id}
                custom={dir}
                initial={{ opacity: 0, x: dir * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -60 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="flex flex-col gap-5"
              >
                {/* Quote icon */}
                <svg className="w-8 h-8 text-[#B87333]/40" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>

                <p className="text-gray-200 text-base sm:text-lg leading-relaxed font-light italic">
                  "{review.text}"
                </p>

                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#B87333] flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                      {review.avatar}
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm">{review.name}</p>
                      <p className="text-gray-500 text-xs">{review.neighborhood} · {review.date}</p>
                    </div>
                  </div>
                  <Stars count={review.rating} />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation arrows */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 sm:-translate-x-5 w-10 h-10 rounded-full glass border border-white/15 flex items-center justify-center text-white hover:border-[#B87333]/50 transition-colors min-h-[44px] min-w-[44px]"
            aria-label="Previous review"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 sm:translate-x-5 w-10 h-10 rounded-full glass border border-white/15 flex items-center justify-center text-white hover:border-[#B87333]/50 transition-colors min-h-[44px] min-w-[44px]"
            aria-label="Next review"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Dot navigation */}
        <div className="flex justify-center gap-2 mt-6">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`transition-all duration-300 rounded-full min-w-[8px] min-h-[8px] ${
                i === current
                  ? "w-6 h-2 bg-[#B87333]"
                  : "w-2 h-2 bg-[#2F2F31] hover:bg-gray-500"
              }`}
              aria-label={`Go to review ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
