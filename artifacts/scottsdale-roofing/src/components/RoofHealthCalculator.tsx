import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const questions = [
  {
    id: "age",
    question: "How old is your roof?",
    options: [
      { label: "Less than 10 years", value: "lt10", deduct: 0 },
      { label: "10–20 years", value: "10to20", deduct: 15 },
      { label: "20+ years", value: "gt20", deduct: 30 },
    ],
  },
  {
    id: "leaks",
    question: "Have you noticed any leaks or water intrusion?",
    options: [
      { label: "Never", value: "never", deduct: 0 },
      { label: "Occasional drips", value: "occasional", deduct: 20 },
      { label: "Active leak right now", value: "active", deduct: 40 },
    ],
  },
  {
    id: "damage",
    question: "Any recent storm damage?",
    options: [
      { label: "No damage", value: "none", deduct: 0 },
      { label: "Minor (a few tiles)", value: "minor", deduct: 15 },
      { label: "Major structural damage", value: "major", deduct: 35 },
    ],
  },
  {
    id: "inspection",
    question: "When was your last professional inspection?",
    options: [
      { label: "Within the last year", value: "lt1yr", deduct: 0 },
      { label: "1–3 years ago", value: "1to3yr", deduct: 10 },
      { label: "More than 3 years ago", value: "gt3yr", deduct: 20 },
    ],
  },
];

function getScoreColor(score: number) {
  if (score >= 80) return { color: "#22c55e", label: "Excellent", bg: "bg-green-500/20 border-green-500/30" };
  if (score >= 50) return { color: "#eab308", label: "Fair", bg: "bg-yellow-500/20 border-yellow-500/30" };
  return { color: "#ef4444", label: "Critical", bg: "bg-red-500/20 border-red-500/30" };
}

function getRecommendation(score: number, answers: Record<string, string>) {
  if (answers.leaks === "active" || answers.damage === "major") {
    return "Your roof requires immediate attention. Active damage detected — call us now for an emergency assessment before further water intrusion causes structural damage.";
  }
  if (score < 50) {
    return "Your roof is in critical condition. We strongly recommend scheduling a comprehensive professional inspection this week. Delaying may lead to interior damage and significantly higher repair costs.";
  }
  if (score < 80) {
    return "Your roof shows moderate wear. A professional inspection will identify specific problem areas before they escalate. Many issues at this stage are highly preventable with targeted maintenance.";
  }
  return "Great news — your roof appears to be in good condition! A quick annual inspection will keep it that way and may qualify you for our premium 25-year warranty program.";
}

export function RoofHealthCalculator() {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [score, setScore] = useState<number | null>(null);
  const [animDir, setAnimDir] = useState(1);

  const handleAnswer = (questionId: string, value: string, deduct: number) => {
    const newAnswers = { ...answers, [questionId]: value };
    setAnswers(newAnswers);

    if (currentQ < questions.length - 1) {
      setAnimDir(1);
      setCurrentQ((q) => q + 1);
    } else {
      const finalScore = Math.max(
        0,
        questions.reduce((acc, q) => {
          const ans = newAnswers[q.id];
          const opt = q.options.find((o) => o.value === ans);
          return acc - (opt?.deduct ?? 0);
        }, 100)
      );
      setScore(finalScore);
      localStorage.setItem("roof_health_score", String(finalScore));
      localStorage.setItem("roof_health_answers", JSON.stringify(newAnswers));
    }
  };

  const reset = () => {
    setCurrentQ(0);
    setAnswers({});
    setScore(null);
  };

  const q = questions[currentQ];
  const { color, label, bg } = score !== null ? getScoreColor(score) : { color: "#B87333", label: "", bg: "" };
  const circumference = 2 * Math.PI * 54;
  const offset = score !== null ? circumference - (score / 100) * circumference : circumference;

  return (
    <section className="py-20 px-4 sm:px-6 bg-[#1A1A1B]">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <p className="text-xs uppercase tracking-widest text-[#B87333] font-semibold mb-3">
            Free Assessment
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">
            What's Your Roof Health Score?
          </h2>
          <p className="text-gray-400 max-w-md mx-auto">
            Free 30-second assessment. Answer 4 questions and get an instant personalized recommendation.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6 sm:p-8"
        >
          <AnimatePresence mode="wait">
            {score === null ? (
              <motion.div
                key={`q-${currentQ}`}
                initial={{ opacity: 0, x: animDir * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: animDir * -40 }}
                transition={{ duration: 0.3 }}
              >
                {/* Progress bar */}
                <div className="mb-6">
                  <div className="flex justify-between text-xs text-gray-500 mb-2">
                    <span>Question {currentQ + 1} of {questions.length}</span>
                    <span>{Math.round(((currentQ) / questions.length) * 100)}% complete</span>
                  </div>
                  <div className="h-1.5 bg-[#2F2F31] rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-[#B87333] rounded-full"
                      animate={{ width: `${(currentQ / questions.length) * 100}%` }}
                      transition={{ duration: 0.4 }}
                    />
                  </div>
                </div>

                <h3 className="font-serif text-xl font-semibold text-white mb-6">{q.question}</h3>

                <div className="space-y-3">
                  {q.options.map((opt) => (
                    <motion.button
                      key={opt.value}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleAnswer(q.id, opt.value, opt.deduct)}
                      className="w-full min-h-[56px] px-5 py-3.5 rounded-2xl text-left border border-white/10 bg-[#2F2F31]/60 text-white text-sm font-medium hover:border-[#B87333]/60 hover:bg-[#B87333]/10 transition-all duration-200 flex items-center gap-3"
                    >
                      <span className="w-5 h-5 rounded-full border-2 border-white/30 flex-shrink-0" />
                      {opt.label}
                    </motion.button>
                  ))}
                </div>

                {currentQ > 0 && (
                  <button
                    onClick={() => { setAnimDir(-1); setCurrentQ((q) => q - 1); }}
                    className="mt-4 text-xs text-gray-500 hover:text-gray-300 transition-colors"
                  >
                    ← Previous question
                  </button>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="text-center"
              >
                {/* Circular gauge */}
                <div className="flex justify-center mb-6">
                  <div className="relative w-36 h-36">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                      <circle cx="60" cy="60" r="54" fill="none" stroke="#2F2F31" strokeWidth="10" />
                      <motion.circle
                        cx="60" cy="60" r="54"
                        fill="none"
                        stroke={color}
                        strokeWidth="10"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset: offset }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-4xl font-bold font-serif" style={{ color }}>{score}</span>
                      <span className="text-xs text-gray-400">/ 100</span>
                    </div>
                  </div>
                </div>

                <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-sm font-semibold mb-4 ${bg}`} style={{ color }}>
                  {label} Condition
                </div>

                <p className="text-gray-300 text-sm leading-relaxed mb-6 max-w-md mx-auto">
                  {getRecommendation(score, answers)}
                </p>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href="#contact"
                    className="min-h-[52px] px-8 py-3 rounded-2xl bg-[#B87333] text-white font-bold text-sm hover:bg-[#9a6028] transition-colors flex items-center justify-center"
                  >
                    Get Free Inspection
                  </a>
                  <button
                    onClick={reset}
                    className="min-h-[52px] px-8 py-3 rounded-2xl border border-white/15 text-gray-400 text-sm font-medium hover:text-white transition-colors"
                  >
                    Retake Assessment
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
