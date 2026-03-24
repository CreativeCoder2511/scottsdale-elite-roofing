import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthorityStrip } from "@/components/AuthorityStrip";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { ServiceGrid } from "@/components/ServiceGrid";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { FinancingCalculator } from "@/components/FinancingCalculator";
import { LeadForm } from "@/components/LeadForm";
import { Footer } from "@/components/Footer";
import { StickyCallBar } from "@/components/StickyCallBar";
import { useWeather } from "@/hooks/useWeather";

const queryClient = new QueryClient();

function RoofingSite() {
  const { mode, manualOverride, setManualOverride, temp, condition } = useWeather();

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#1A1A1B", color: "#F5F5F5" }}>
      <AuthorityStrip />
      <Navbar />
      <main>
        <Hero
          mode={mode}
          manualOverride={manualOverride}
          setManualOverride={setManualOverride}
          temp={temp}
          condition={condition}
        />
        <TrustBar />
        <ServiceGrid />
        <BeforeAfterSlider />
        <FinancingCalculator />
        <LeadForm />
      </main>
      <Footer />
      <StickyCallBar />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <RoofingSite />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
