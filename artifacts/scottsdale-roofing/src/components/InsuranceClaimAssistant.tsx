import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const INSURANCE_COMPANIES = [
  "State Farm",
  "Farmers",
  "Allstate",
  "Liberty Mutual",
  "USAA",
  "Progressive",
  "Nationwide",
  "Travelers",
  "Other",
];

const BENEFITS = [
  "Free claim estimate – no upfront cost",
  "We handle all insurance paperwork",
  "Direct billing to insurance available",
  "Dedicated claim specialist assigned",
  "Photo documentation included",
  "Typically resolved in 3–5 business days",
];

export function InsuranceClaimAssistant() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    insurance: "",
    authorized: false,
  });
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const fileRef = useRef<HTMLInputElement>(null);

  const handleChange = (field: string, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => { const e = { ...prev }; delete e[field]; return e; });
  };

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoFile(file);
    const reader = new FileReader();
    reader.onload = (ev) => setPhotoPreview(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.phone.replace(/\D/g, "").match(/^\d{10}$/)) errs.phone = "Valid 10-digit phone required";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) errs.email = "Valid email required";
    if (!form.insurance) errs.insurance = "Please select your insurance company";
    if (!form.authorized) errs.authorized = "Authorization is required to proceed";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const leads = JSON.parse(localStorage.getItem("ser_insurance_claims") ?? "[]");
    leads.push({ ...form, photoName: photoFile?.name ?? null, timestamp: new Date().toISOString() });
    localStorage.setItem("ser_insurance_claims", JSON.stringify(leads));
    setSubmitted(true);
  };

  const formatPhone = (val: string) => {
    const d = val.replace(/\D/g, "").slice(0, 10);
    if (d.length <= 3) return d;
    if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
    return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
  };

  return (
    <section className="py-20 px-4 sm:px-6 bg-[#1A1A1B]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-xs uppercase tracking-widest text-[#B87333] font-semibold mb-3">Insurance Claims</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">
            Storm Damage? We Work With Your Insurance
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            We've helped hundreds of Scottsdale homeowners navigate the insurance claim process — at no cost to you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Benefits sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-4"
          >
            <div className="glass-card p-6">
              <h3 className="font-serif text-lg font-bold text-white mb-4">What We Handle</h3>
              <ul className="space-y-3">
                {BENEFITS.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <svg className="w-4 h-4 text-[#B87333] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-300 text-sm">{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card p-5 border border-[#B87333]/20">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-full bg-[#B87333]/20 flex items-center justify-center">
                  <svg className="w-4 h-4 text-[#B87333]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-white font-semibold text-sm">Fast Response</p>
              </div>
              <p className="text-gray-400 text-xs">
                A dedicated claims specialist will contact you within 2 hours of submission.
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <div className="glass-card p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-white mb-2">Claim Request Received</h3>
                    <p className="text-gray-400 text-sm leading-relaxed max-w-sm mx-auto">
                      ✓ Your claim specialist will contact <span className="text-white font-medium">{form.name}</span> at{" "}
                      <span className="text-white font-medium">{form.phone}</span> within 2 hours.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1.5">Full Name *</label>
                        <input
                          type="text"
                          value={form.name}
                          onChange={(e) => handleChange("name", e.target.value)}
                          placeholder="John Smith"
                          className="w-full min-h-[48px] px-4 py-2.5 rounded-2xl bg-[#2F2F31] border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#B87333] transition-colors text-sm"
                        />
                        {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1.5">Phone *</label>
                        <input
                          type="tel"
                          value={form.phone}
                          onChange={(e) => handleChange("phone", formatPhone(e.target.value))}
                          placeholder="(480) 555-0100"
                          className="w-full min-h-[48px] px-4 py-2.5 rounded-2xl bg-[#2F2F31] border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#B87333] transition-colors text-sm"
                        />
                        {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-1.5">Email *</label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        placeholder="john@example.com"
                        className="w-full min-h-[48px] px-4 py-2.5 rounded-2xl bg-[#2F2F31] border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#B87333] transition-colors text-sm"
                      />
                      {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-1.5">Insurance Company *</label>
                      <select
                        value={form.insurance}
                        onChange={(e) => handleChange("insurance", e.target.value)}
                        className="w-full min-h-[48px] px-4 py-2.5 rounded-2xl bg-[#2F2F31] border border-white/10 text-white focus:outline-none focus:border-[#B87333] transition-colors text-sm appearance-none"
                      >
                        <option value="" className="text-gray-500">Select your insurer…</option>
                        {INSURANCE_COMPANIES.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                      {errors.insurance && <p className="text-red-400 text-xs mt-1">{errors.insurance}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-1.5">Storm Damage Photo (optional)</label>
                      <div
                        onClick={() => fileRef.current?.click()}
                        className="w-full min-h-[100px] rounded-2xl border-2 border-dashed border-white/15 hover:border-[#B87333]/50 transition-colors cursor-pointer flex flex-col items-center justify-center gap-2 p-4"
                      >
                        {photoPreview ? (
                          <img src={photoPreview} alt="Preview" className="max-h-32 rounded-xl object-cover" />
                        ) : (
                          <>
                            <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <p className="text-gray-500 text-xs">Click to upload damage photo</p>
                            <p className="text-gray-600 text-xs">JPG, PNG up to 10MB</p>
                          </>
                        )}
                      </div>
                      <input ref={fileRef} type="file" accept="image/*" onChange={handlePhoto} className="hidden" />
                    </div>

                    <div>
                      <label className="flex items-start gap-3 cursor-pointer">
                        <div className="relative mt-0.5">
                          <input
                            type="checkbox"
                            checked={form.authorized}
                            onChange={(e) => handleChange("authorized", e.target.checked)}
                            className="sr-only"
                          />
                          <div
                            className={`w-5 h-5 rounded-md border-2 transition-all flex items-center justify-center ${
                              form.authorized ? "bg-[#B87333] border-[#B87333]" : "border-white/30"
                            }`}
                          >
                            {form.authorized && (
                              <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                              </svg>
                            )}
                          </div>
                        </div>
                        <span className="text-gray-300 text-sm leading-snug">
                          I authorize Scottsdale Elite Roofing to contact my insurance company on my behalf regarding storm damage repair.
                        </span>
                      </label>
                      {errors.authorized && <p className="text-red-400 text-xs mt-1">{errors.authorized}</p>}
                    </div>

                    <button
                      type="submit"
                      className="w-full min-h-[52px] rounded-2xl bg-[#B87333] text-white font-bold text-base hover:bg-[#9a6028] transition-colors duration-200"
                    >
                      Submit Claim Request
                    </button>

                    <p className="text-center text-xs text-gray-500">
                      No upfront cost. No obligation. Licensed AZROC contractor · #188504
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
