import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLeadForm } from "@/hooks/useLeadForm";

const services = [
  "Tile Roof Restoration",
  "Foam SPF Coating",
  "Monsoon Damage Repair",
  "New Roof Installation",
  "Leak Investigation",
  "Roof Inspection",
  "Other",
];

export function LeadForm() {
  const { step, leadData, submitted, submitStep1, submitStep2, reset } = useLeadForm();
  const [zip, setZip] = useState("");
  const [serviceType, setServiceType] = useState("");
  const [phone, setPhone] = useState("");
  const [smsReminder, setSmsReminder] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateStep1 = () => {
    const errs: Record<string, string> = {};
    if (!zip.match(/^\d{5}$/)) errs.zip = "Enter a valid 5-digit ZIP code";
    if (!serviceType) errs.service = "Please select a service";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = () => {
    const errs: Record<string, string> = {};
    const cleaned = phone.replace(/\D/g, "");
    if (cleaned.length < 10) errs.phone = "Enter a valid 10-digit phone number";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep1()) submitStep1({ zip, serviceType });
  };

  const handleStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep2()) {
      if (smsReminder) {
        localStorage.setItem("ser_sms_reminder", JSON.stringify({ phone, enabled: true }));
      }
      submitStep2({ phone });
    }
  };

  const handleReset = () => {
    setErrors({});
    reset();
    setZip("");
    setPhone("");
    setServiceType("");
    setSmsReminder(false);
  };

  const formatPhone = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 10);
    if (digits.length <= 3) return digits;
    if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 bg-[#2F2F31]/20">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <p className="text-xs uppercase tracking-widest text-[#B87333] font-semibold mb-3">Free Estimate</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">
            Get Your Free Roof Assessment
          </h2>
          <p className="text-gray-400 max-w-md mx-auto">
            Takes 30 seconds. A licensed AZROC contractor will contact you within 2 hours.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6 sm:p-8"
        >
          {/* Progress indicator */}
          {!submitted && (
            <div className="flex items-center gap-2 mb-8">
              {[1, 2].map((s) => (
                <div key={s} className="flex items-center gap-2 flex-1">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                      step >= s ? "bg-[#B87333] text-white" : "bg-[#2F2F31] text-gray-500"
                    }`}
                  >
                    {step > s ? (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : s}
                  </div>
                  <span className={`text-xs font-medium ${step >= s ? "text-white" : "text-gray-500"}`}>
                    {s === 1 ? "Your Location" : "Contact Info"}
                  </span>
                  {s < 2 && <div className={`flex-1 h-px transition-colors ${step > s ? "bg-[#B87333]" : "bg-[#2F2F31]"}`} />}
                </div>
              ))}
            </div>
          )}

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-8"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl font-bold text-white mb-2">Request Received!</h3>
                <p className="text-gray-400 mb-2">
                  Thank you! A licensed AZROC roofing specialist will call <span className="text-white font-medium">{leadData.phone}</span> within 2 hours.
                </p>
                {smsReminder && (
                  <p className="text-emerald-400 text-sm mb-2 flex items-center justify-center gap-1.5">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    We'll text you at {leadData.phone} with your estimate details
                  </p>
                )}
                <p className="text-gray-500 text-sm mb-6">Service: {leadData.serviceType} | ZIP: {leadData.zip}</p>
                <button
                  onClick={handleReset}
                  className="text-[#B87333] text-sm hover:underline"
                >
                  Submit another request
                </button>
              </motion.div>
            ) : step === 1 ? (
              <motion.form
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                onSubmit={handleStep1}
                className="space-y-5"
              >
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    ZIP Code *
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={5}
                    value={zip}
                    onChange={(e) => setZip(e.target.value.replace(/\D/g, ""))}
                    placeholder="85251"
                    className="w-full min-h-[48px] px-4 py-3 rounded-2xl bg-[#2F2F31] border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#B87333] transition-colors text-base"
                  />
                  {errors.zip && <p className="text-red-400 text-xs mt-1">{errors.zip}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Type of Service *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {services.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setServiceType(s)}
                        className={`min-h-[44px] px-3 py-2 rounded-xl text-sm font-medium text-left transition-all duration-200 ${
                          serviceType === s
                            ? "bg-[#B87333]/20 border border-[#B87333] text-[#B87333]"
                            : "bg-[#2F2F31] border border-white/10 text-gray-400 hover:border-white/30 hover:text-white"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  {errors.service && <p className="text-red-400 text-xs mt-1">{errors.service}</p>}
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[52px] rounded-2xl bg-[#B87333] text-white font-bold text-base hover:bg-[#9a6028] transition-colors duration-200"
                >
                  Continue →
                </button>
              </motion.form>
            ) : (
              <motion.form
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={handleStep2}
                className="space-y-5"
              >
                <div className="glass rounded-2xl p-4 flex items-start gap-3">
                  <svg className="w-5 h-5 text-[#B87333] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-sm text-gray-300">
                    <span className="text-white font-medium">{leadData.serviceType}</span> in ZIP{" "}
                    <span className="text-white font-medium">{leadData.zip}</span>
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Best Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(formatPhone(e.target.value))}
                    placeholder="(480) 555-0100"
                    className="w-full min-h-[52px] px-4 py-3 rounded-2xl bg-[#2F2F31] border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#B87333] transition-colors text-base"
                  />
                  {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                  <p className="text-xs text-gray-500 mt-1">
                    A licensed contractor will call within 2 hours during business hours.
                  </p>
                </div>

                {/* SMS Reminder checkbox */}
                <div>
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <div className="relative mt-0.5 flex-shrink-0">
                      <input
                        type="checkbox"
                        checked={smsReminder}
                        onChange={(e) => setSmsReminder(e.target.checked)}
                        className="sr-only"
                      />
                      <div
                        className={`w-5 h-5 rounded-md border-2 transition-all flex items-center justify-center ${
                          smsReminder ? "bg-[#B87333] border-[#B87333]" : "border-white/30 group-hover:border-white/50"
                        }`}
                      >
                        {smsReminder && (
                          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                    </div>
                    <span className="text-gray-300 text-sm">
                      ✓ Send me a text reminder about my estimate
                    </span>
                  </label>

                  <AnimatePresence>
                    {smsReminder && phone.replace(/\D/g, "").length >= 10 && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="text-emerald-400 text-xs mt-2 ml-8"
                      >
                        We'll text you at {phone} with your estimate details
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[52px] rounded-2xl bg-[#B87333] text-white font-bold text-base hover:bg-[#9a6028] transition-colors duration-200 pulse-copper"
                >
                  Get My Free Estimate
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full text-gray-500 text-sm hover:text-gray-300 transition-colors"
                >
                  ← Back
                </button>

                <p className="text-center text-xs text-gray-500">
                  By submitting, you agree to be contacted by Scottsdale Elite Roofing. No spam, ever.
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
