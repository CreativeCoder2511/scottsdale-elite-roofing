import { useState } from "react";

export interface LeadData {
  zip: string;
  serviceType: string;
  phone: string;
}

export function useLeadForm() {
  const [step, setStep] = useState<1 | 2>(1);
  const [leadData, setLeadData] = useState<Partial<LeadData>>({});
  const [submitted, setSubmitted] = useState(false);

  const submitStep1 = (data: { zip: string; serviceType: string }) => {
    setLeadData((prev) => ({ ...prev, ...data }));
    setStep(2);
  };

  const submitStep2 = (data: { phone: string }) => {
    const finalData: LeadData = {
      zip: leadData.zip!,
      serviceType: leadData.serviceType!,
      phone: data.phone,
    };
    const existing = JSON.parse(localStorage.getItem("ser_leads") ?? "[]");
    existing.push({ ...finalData, timestamp: new Date().toISOString() });
    localStorage.setItem("ser_leads", JSON.stringify(existing));
    setLeadData(finalData);
    setSubmitted(true);
  };

  const reset = () => {
    setStep(1);
    setLeadData({});
    setSubmitted(false);
  };

  return { step, leadData, submitted, submitStep1, submitStep2, reset };
}
