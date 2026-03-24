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
import { RoofHealthCalculator } from "@/components/RoofHealthCalculator";
import { WeatherWidget } from "@/components/WeatherWidget";
import { NeighborhoodGallery } from "@/components/NeighborhoodGallery";
import { InsuranceClaimAssistant } from "@/components/InsuranceClaimAssistant";
import { useWeather } from "@/hooks/useWeather";

const queryClient = new QueryClient();

function RoofingSite() {
  const { mode, manualOverride, setManualOverride, temp, condition, windSpeed, humidity, weatherId } = useWeather();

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

        {/* Weather Alerts & Widget */}
        <section className="py-10 px-4 sm:px-6 bg-[#2F2F31]/20">
          <div className="max-w-4xl mx-auto">
            <WeatherWidget
              temp={temp}
              condition={condition}
              windSpeed={windSpeed}
              humidity={humidity}
              weatherId={weatherId}
            />
          </div>
        </section>

        <ServiceGrid />
        <RoofHealthCalculator />
        <BeforeAfterSlider />
        <NeighborhoodGallery />
        <FinancingCalculator />
        <InsuranceClaimAssistant />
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
