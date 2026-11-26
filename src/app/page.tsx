import Header from "@/components/layout/Header";
import HeroSection from "@/components/sections/HeroSection";
import PainPointsSection from "@/components/sections/PainPointsSection";
import ValuePillarsSection from "@/components/sections/ValuePillarsSection";
import ModulesSection from "@/components/sections/ModulesSection";
import WorkflowSection from "@/components/sections/WorkflowSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import BenefitsSection from "@/components/sections/BenefitsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import PricingSection from "@/components/sections/PricingSection";
import FAQSection from "@/components/sections/FAQSection";
import ConversionBanner from "@/components/sections/ConversionBanner";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAFAF8]">
      <Header />
      <HeroSection />
      <PainPointsSection />
      <ValuePillarsSection />
      <ModulesSection />
      <WorkflowSection />
      <FeaturesSection />
      <BenefitsSection />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <ConversionBanner />
      <Footer />
    </main>
  );
}
