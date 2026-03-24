import { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";

const projects = [
  {
    label: "Tile Roof Restoration — Paradise Valley",
    before: "Cracked, sun-bleached tiles, failing underlayment, visible water damage",
    after: "Pristine restored tile, new underlayment, enhanced curb appeal",
  },
  {
    label: "Monsoon Damage Repair — Scottsdale",
    before: "Massive storm damage, missing tiles, interior water intrusion",
    after: "Complete structural repair, new tiles matched perfectly",
  },
];

function Slider({ projectIndex }: { projectIndex: number }) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const getPos = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPosition((x / rect.width) * 100);
  }, []);

  const onMouseMove = useCallback(
    (e: React.MouseEvent) => { if (isDragging.current) getPos(e.clientX); },
    [getPos]
  );

  const onTouchMove = useCallback(
    (e: React.TouchEvent) => {
      if (isDragging.current) getPos(e.touches[0].clientX);
    },
    [getPos]
  );

  return (
    <div
      ref={containerRef}
      className="relative w-full h-64 sm:h-80 rounded-2xl overflow-hidden cursor-ew-resize select-none"
      onMouseMove={onMouseMove}
      onMouseUp={() => (isDragging.current = false)}
      onMouseLeave={() => (isDragging.current = false)}
      onTouchMove={onTouchMove}
      onTouchEnd={() => (isDragging.current = false)}
    >
      {/* Before panel (right side, full width) */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#2a2a2a] to-[#1a1a1a] flex items-center justify-center">
        <div className="text-center p-6">
          <div className="text-4xl mb-3">🏚️</div>
          <p className="text-sm text-red-400 font-medium">BEFORE</p>
          <p className="text-xs text-gray-400 mt-2 max-w-[180px]">{projects[projectIndex].before}</p>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-red-900/5" />
      </div>

      {/* After panel (left side, clipped) */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-[#1a2a1a] to-[#1A1A1B] flex items-center justify-center"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <div className="text-center p-6">
          <div className="text-4xl mb-3">🏠</div>
          <p className="text-sm text-emerald-400 font-medium">AFTER</p>
          <p className="text-xs text-gray-400 mt-2 max-w-[180px]">{projects[projectIndex].after}</p>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-green-900/5 to-transparent" />
      </div>

      {/* Divider line */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-[#B87333] z-10"
        style={{ left: `${position}%` }}
      >
        <button
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#B87333] border-2 border-white flex items-center justify-center shadow-lg z-20 hover:scale-110 transition-transform"
          onMouseDown={() => (isDragging.current = true)}
          onTouchStart={() => (isDragging.current = true)}
          aria-label="Drag to compare"
        >
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l-3 3 3 3M16 9l3 3-3 3" />
          </svg>
        </button>
      </div>

      {/* Labels overlay */}
      <div className="absolute bottom-3 left-3 z-20">
        <span className="text-xs px-2 py-1 rounded-md bg-emerald-500/20 text-emerald-400 font-semibold border border-emerald-500/30">AFTER</span>
      </div>
      <div className="absolute bottom-3 right-3 z-20">
        <span className="text-xs px-2 py-1 rounded-md bg-red-500/20 text-red-400 font-semibold border border-red-500/30">BEFORE</span>
      </div>
    </div>
  );
}

export function BeforeAfterSlider() {
  const [activeProject, setActiveProject] = useState(0);

  return (
    <section id="before-after" className="py-20 px-4 sm:px-6 bg-[#2F2F31]/30">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <p className="text-xs uppercase tracking-widest text-[#B87333] font-semibold mb-3">Our Work</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">
            Transformations We've Delivered
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Drag the slider to see the dramatic difference our work makes. Real projects, real results.
          </p>
        </motion.div>

        {/* Project tabs */}
        <div className="flex gap-3 justify-center mb-6">
          {projects.map((p, i) => (
            <button
              key={i}
              onClick={() => setActiveProject(i)}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeProject === i
                  ? "bg-[#B87333] text-white"
                  : "glass text-gray-400 hover:text-white"
              }`}
            >
              Project {i + 1}
            </button>
          ))}
        </div>

        <motion.div
          key={activeProject}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <Slider projectIndex={activeProject} />
        </motion.div>

        <p className="text-center text-gray-500 text-xs mt-4">
          {projects[activeProject].label} — Drag the slider to compare
        </p>
      </div>
    </section>
  );
}
