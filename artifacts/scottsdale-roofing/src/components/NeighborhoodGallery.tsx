import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Neighborhood = "All" | "Arcadia" | "Silverleaf" | "Paradise Valley" | "DC Ranch";
type RoofType = "Tile" | "Metal" | "Slate" | "Foam SPF";

interface Project {
  id: number;
  image: string;
  neighborhood: Exclude<Neighborhood, "All">;
  roofType: RoofType;
  title: string;
  description: string;
  year: number;
  sqft: string;
}

const projects: Project[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    neighborhood: "Paradise Valley",
    roofType: "Tile",
    title: "Luxury Villa Complete Tile Restoration",
    description: "Full tear-off and replacement of 4,200 sq ft concrete tile system. New 30-year underlayment, copper flashing throughout. Completed in 6 days.",
    year: 2024,
    sqft: "4,200",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80",
    neighborhood: "Arcadia",
    roofType: "Metal",
    title: "Standing Seam Metal Roof Install",
    description: "Architectural standing seam metal roof in Charcoal Gray. Energy-efficient coating reduces cooling costs by 30%.",
    year: 2024,
    sqft: "3,100",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&q=80",
    neighborhood: "Silverleaf",
    roofType: "Slate",
    title: "Natural Slate Premium Install",
    description: "Imported Vermont slate on 5,800 sq ft custom estate. Stainless steel fasteners, natural copper valleys.",
    year: 2023,
    sqft: "5,800",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    neighborhood: "DC Ranch",
    roofType: "Tile",
    title: "Spanish Tile Monsoon Restoration",
    description: "Post-monsoon emergency repair and full restoration of 3,500 sq ft Spanish clay tile. Insurance claim handled.",
    year: 2024,
    sqft: "3,500",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1599427303058-f04cbcf4756f?w=800&q=80",
    neighborhood: "Paradise Valley",
    roofType: "Foam SPF",
    title: "Flat Roof SPF Coating System",
    description: "2,800 sq ft SPF foam coating on flat contemporary home. Dropped interior temps by 8°F. Lifetime renewable warranty.",
    year: 2024,
    sqft: "2,800",
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800&q=80",
    neighborhood: "Arcadia",
    roofType: "Tile",
    title: "Historic Bungalow Tile Repair",
    description: "Careful matching and restoration of 1940s bungalow clay tiles. Preserved original character while adding modern waterproofing.",
    year: 2023,
    sqft: "1,900",
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80",
    neighborhood: "Silverleaf",
    roofType: "Metal",
    title: "Modern Ranch Metal Upgrade",
    description: "Converted aging asphalt to premium metal roofing system. Engineered for 160mph wind rating.",
    year: 2023,
    sqft: "3,800",
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    neighborhood: "DC Ranch",
    roofType: "Slate",
    title: "Craftsman Estate Slate Roof",
    description: "7,200 sq ft genuine Welsh slate installation. Copper gutters and custom copper flashing details.",
    year: 2024,
    sqft: "7,200",
  },
];

const NEIGHBORHOODS: Neighborhood[] = ["All", "Arcadia", "Silverleaf", "Paradise Valley", "DC Ranch"];

const roofTypeColors: Record<RoofType, string> = {
  Tile: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  Metal: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  Slate: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  "Foam SPF": "bg-green-500/20 text-green-400 border-green-500/30",
};

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="relative glass-card max-w-lg w-full overflow-hidden z-10"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-52 object-cover"
          loading="lazy"
        />
        <div className="p-6">
          <div className="flex items-start justify-between gap-3 mb-3">
            <h3 className="font-serif text-xl font-bold text-white">{project.title}</h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors flex-shrink-0 min-w-[32px] min-h-[32px] flex items-center justify-center"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="flex flex-wrap gap-2 mb-4">
            <span className={`text-xs px-3 py-1 rounded-full border font-medium ${roofTypeColors[project.roofType]}`}>
              {project.roofType}
            </span>
            <span className="text-xs px-3 py-1 rounded-full border border-white/10 text-gray-400">
              {project.neighborhood}
            </span>
            <span className="text-xs px-3 py-1 rounded-full border border-white/10 text-gray-400">
              {project.sqft} sq ft
            </span>
            <span className="text-xs px-3 py-1 rounded-full border border-white/10 text-gray-400">
              {project.year}
            </span>
          </div>
          <p className="text-gray-300 text-sm leading-relaxed mb-5">{project.description}</p>
          <a
            href="#contact"
            onClick={onClose}
            className="w-full min-h-[48px] flex items-center justify-center rounded-2xl bg-[#B87333] text-white font-bold text-sm hover:bg-[#9a6028] transition-colors"
          >
            Get a Quote Like This
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function NeighborhoodGallery() {
  const [filter, setFilter] = useState<Neighborhood>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered = filter === "All" ? projects : projects.filter((p) => p.neighborhood === filter);

  return (
    <section className="py-20 px-4 sm:px-6 bg-[#2F2F31]/20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <p className="text-xs uppercase tracking-widest text-[#B87333] font-semibold mb-3">Portfolio</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">
            Projects in Your Neighborhood
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Serving Scottsdale's most prestigious communities. Browse recent projects near you.
          </p>
        </motion.div>

        {/* Filter buttons */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {NEIGHBORHOODS.map((n) => (
            <button
              key={n}
              onClick={() => setFilter(n)}
              className={`min-h-[44px] px-5 py-2 rounded-2xl text-sm font-medium transition-all duration-200 ${
                filter === n
                  ? "bg-[#B87333] text-white"
                  : "glass text-gray-400 hover:text-white"
              }`}
            >
              {n}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                whileHover={{ y: -5 }}
                className="glass-card overflow-hidden cursor-pointer group"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative overflow-hidden h-48">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${roofTypeColors[project.roofType]}`}>
                      {project.roofType}
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-xs text-gray-500 mb-1">{project.neighborhood} · {project.year}</p>
                  <h3 className="font-serif text-base font-semibold text-white mb-2 leading-snug">{project.title}</h3>
                  <button className="text-xs font-semibold text-[#B87333] hover:text-[#d48844] transition-colors min-h-[32px] flex items-center gap-1">
                    View Project
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
