import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Article {
  id: number;
  title: string;
  summary: string;
  tag: string;
  readTime: string;
  image: string;
  content: string;
}

const articles: Article[] = [
  {
    id: 1,
    title: "How Monsoon Season Affects Your Roof",
    summary: "Arizona's monsoon season brings wind gusts over 50mph, hail, and torrential rain — all capable of causing significant roof damage in minutes.",
    tag: "Monsoon Season",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1504608524841-42584120d497?w=800&q=80",
    content: `Arizona's monsoon season, running from June 15 through September 30, is a period of dramatic weather that can devastate unprepared roofing systems. Haboobs — massive dust storms — arrive first, driving abrasive particles under poorly sealed tiles and into any existing cracks. What follows is often intense rainfall that can exceed 1 inch per hour.

The combination of extreme heat (100°F+) followed by sudden cold rain creates rapid thermal expansion and contraction cycles that stress tile, mortar, and underlayment systems. Over time, this cycle is the primary cause of premature underlayment failure in Arizona homes. Even a small crack in the underlayment can allow gallons of water per hour to enter your attic structure.

The best protection is a professional pre-monsoon inspection, ideally in April or May. A certified inspector will check valley flashing, boot seals around HVAC penetrations, mortar ridges, and underlayment condition at the eaves. Addressing these proactively costs a fraction of post-monsoon emergency repair — and ensures your home is protected before the first storm arrives.`,
  },
  {
    id: 2,
    title: "Cool Roof Technology: Save 15% on AC Bills",
    summary: "In Arizona's extreme climate, your roof's reflectivity directly determines how hard your AC works. Here's how cool roof systems deliver real energy savings.",
    tag: "Energy Efficiency",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    content: `A conventional dark asphalt or tile roof in Scottsdale can reach surface temperatures of 170–190°F during peak summer afternoons. That heat radiates downward into your attic and living spaces, forcing your air conditioning system to work continuously — often accounting for 40–50% of a Scottsdale home's total energy consumption.

Cool roof technology uses highly reflective materials — typically a coating with a Solar Reflectance Index (SRI) of 78 or higher — to reflect the majority of solar energy away from the home. Our favorite system, a two-coat elastomeric roof coating applied over properly prepared foam SPF, achieves SRI ratings above 100, exceeding Energy Star requirements for steep-slope roofs.

Homeowners typically see 10–18% reductions in cooling costs, with payback periods of 4–7 years depending on roof size and local utility rates. Many Arizona utility companies, including APS and SRP, offer rebates of $0.10–$0.15 per square foot for qualifying cool roof installations. Our team will complete all rebate paperwork on your behalf as part of the installation.`,
  },
  {
    id: 3,
    title: "Tile vs. Metal: Which Lasts Longer in Arizona?",
    summary: "Both tile and metal roofing perform well in desert climates — but for different reasons. Here's an honest comparison to help you make the right choice.",
    tag: "Buyer's Guide",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80",
    content: `Both tile and metal roofing have proven track records in Arizona's demanding climate, but they excel in different conditions and come with distinct trade-offs worth understanding before you invest.

Clay and concrete tile — the traditional Southwestern choice — is virtually impervious to UV degradation and can last 50+ years in Scottsdale's dry desert climate. The tiles themselves rarely fail; it's the underlayment and mortar ridge caps that need periodic attention. Tile is heavy (requiring adequate structural support), and individual cracked tiles from hail or foot traffic need prompt replacement to prevent water infiltration. The primary advantage is longevity, curb appeal, and a natural thermal mass that moderates temperature swings.

Standing seam metal roofing has surged in popularity for contemporary Arizona homes. Modern 26-gauge Galvalume or painted steel systems carry 40–50 year warranties and are significantly more hail-resistant than tile. Metal is lighter (about 1/4 the weight of tile), handles thermal expansion gracefully when properly installed, and can incorporate integral solar panel mounting systems. The trade-off is higher upfront cost and a modern aesthetic that doesn't suit every architectural style. For homes in wildfire-adjacent areas (common in Scottsdale's hillside communities), metal's Class A fire rating provides added insurance value.`,
  },
];

function ArticleModal({ article, onClose }: { article: Article; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/85 backdrop-blur-sm" />
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.92, opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="relative glass-card max-w-2xl w-full max-h-[85vh] overflow-y-auto z-10"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-48 object-cover"
          loading="lazy"
        />
        <div className="p-6 sm:p-8">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <span className="text-xs px-3 py-1 rounded-full bg-[#B87333]/15 text-[#B87333] border border-[#B87333]/20 font-medium">
                {article.tag}
              </span>
              <span className="text-xs text-gray-500">{article.readTime}</span>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors min-w-[32px] min-h-[32px] flex items-center justify-center"
              aria-label="Close article"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <h2 className="font-serif text-2xl font-bold text-white mb-5 leading-snug">{article.title}</h2>
          <div className="space-y-4">
            {article.content.split("\n\n").map((para, i) => (
              <p key={i} className="text-gray-300 text-sm leading-relaxed">{para}</p>
            ))}
          </div>
          <div className="mt-6 pt-5 border-t border-white/10">
            <a
              href="#contact"
              onClick={onClose}
              className="w-full min-h-[48px] flex items-center justify-center rounded-2xl bg-[#B87333] text-white font-bold text-sm hover:bg-[#9a6028] transition-colors"
            >
              Schedule Free Inspection →
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function BlogSection() {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  return (
    <section className="py-20 px-4 sm:px-6 bg-[#2F2F31]/20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-xs uppercase tracking-widest text-[#B87333] font-semibold mb-3">Expert Knowledge</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">
            Roofing Insights
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Expert guidance from our licensed AZROC roofing specialists to protect your biggest investment.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article, i) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card overflow-hidden cursor-pointer group"
              onClick={() => setSelectedArticle(article)}
            >
              <div className="relative overflow-hidden h-44">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="text-xs px-2.5 py-1 rounded-full bg-[#B87333]/80 text-white font-medium">
                    {article.tag}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <p className="text-gray-500 text-xs mb-2">{article.readTime}</p>
                <h3 className="font-serif text-lg font-bold text-white mb-2 leading-snug group-hover:text-[#B87333] transition-colors">
                  {article.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-3">{article.summary}</p>
                <span className="text-xs font-semibold text-[#B87333] flex items-center gap-1 group-hover:gap-2 transition-all">
                  Read Article
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedArticle && (
          <ArticleModal article={selectedArticle} onClose={() => setSelectedArticle(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
