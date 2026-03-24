import { useState, useMemo } from "react";
import { motion } from "framer-motion";

function calculateMonthlyPayment(principal: number, annualRate: number, months: number): number {
  if (months === 0 || principal === 0) return 0;
  const r = annualRate / 100 / 12;
  if (r === 0) return principal / months;
  const payment = (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
  return payment;
}

const termOptions = [24, 36, 48, 60, 72, 84];
const aprOptions = [3.9, 4.9, 5.9, 6.9, 7.9, 9.9];

export function FinancingCalculator() {
  const [principal, setPrincipal] = useState(15000);
  const [months, setMonths] = useState(60);
  const [apr, setApr] = useState(6.9);

  const monthly = useMemo(() => calculateMonthlyPayment(principal, apr, months), [principal, apr, months]);
  const totalPaid = monthly * months;
  const totalInterest = totalPaid - principal;

  return (
    <section id="financing" className="py-20 px-4 sm:px-6 bg-[#1A1A1B]">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-xs uppercase tracking-widest text-[#B87333] font-semibold mb-3">
            Flexible Financing
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">
            Affordable Payment Plans
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Protect your home now, pay over time. Use our calculator to estimate your monthly payment.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6 sm:p-8"
        >
          <div className="grid md:grid-cols-2 gap-8">
            {/* Controls */}
            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm font-medium text-gray-300">Loan Amount</label>
                  <span className="text-[#B87333] font-bold text-lg font-serif">
                    ${principal.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min={2000}
                  max={75000}
                  step={500}
                  value={principal}
                  onChange={(e) => setPrincipal(Number(e.target.value))}
                  className="w-full h-2 rounded-full appearance-none bg-[#2F2F31] accent-[#B87333] cursor-pointer"
                  style={{ accentColor: "#B87333" }}
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>$2,000</span>
                  <span>$75,000</span>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-300 block mb-3">Loan Term</label>
                <div className="grid grid-cols-3 gap-2">
                  {termOptions.map((t) => (
                    <button
                      key={t}
                      onClick={() => setMonths(t)}
                      className={`min-h-[44px] rounded-xl text-sm font-medium transition-all duration-200 ${
                        months === t
                          ? "bg-[#B87333] text-white"
                          : "bg-[#2F2F31] text-gray-400 hover:bg-[#3a3a3c] hover:text-white"
                      }`}
                    >
                      {t} mo
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-300 block mb-3">APR</label>
                <div className="grid grid-cols-3 gap-2">
                  {aprOptions.map((rate) => (
                    <button
                      key={rate}
                      onClick={() => setApr(rate)}
                      className={`min-h-[44px] rounded-xl text-sm font-medium transition-all duration-200 ${
                        apr === rate
                          ? "bg-[#B87333] text-white"
                          : "bg-[#2F2F31] text-gray-400 hover:bg-[#3a3a3c] hover:text-white"
                      }`}
                    >
                      {rate}%
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="flex flex-col justify-center">
              <div className="bg-[#2F2F31]/60 rounded-2xl p-6 text-center border border-white/5 mb-4">
                <p className="text-sm text-gray-400 mb-2">Estimated Monthly Payment</p>
                <motion.div
                  key={monthly.toFixed(2)}
                  initial={{ scale: 0.9, opacity: 0.5 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.2 }}
                  className="font-serif text-5xl font-bold text-[#B87333]"
                >
                  ${monthly.toFixed(0)}
                  <span className="text-xl text-gray-400 font-sans font-normal">/mo</span>
                </motion.div>
                <p className="text-xs text-gray-500 mt-2">
                  Based on {months}-month term at {apr}% APR
                </p>
              </div>

              <div className="space-y-3">
                {[
                  { label: "Loan Amount", value: `$${principal.toLocaleString()}` },
                  { label: "Total Interest", value: `$${totalInterest.toFixed(0)}` },
                  { label: "Total Cost", value: `$${totalPaid.toFixed(0)}` },
                ].map((row) => (
                  <div key={row.label} className="flex justify-between text-sm">
                    <span className="text-gray-400">{row.label}</span>
                    <span className="text-white font-medium">{row.value}</span>
                  </div>
                ))}
              </div>

              <a
                href="#contact"
                className="mt-6 min-h-[52px] flex items-center justify-center rounded-2xl bg-[#B87333] text-white font-bold text-base hover:bg-[#9a6028] transition-colors duration-200"
              >
                Apply for Financing
              </a>

              <p className="text-center text-xs text-gray-500 mt-3">
                * Estimate only. Rates subject to credit approval. OAC.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
