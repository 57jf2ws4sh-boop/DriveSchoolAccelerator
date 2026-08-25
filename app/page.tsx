import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { ProblemSection } from "@/components/ProblemSection";
import { SolutionSection } from "@/components/SolutionSection";
import { DashboardDemo } from "@/components/DashboardDemo";
import { LearnerDiscovery } from "@/components/LearnerDiscovery";
import { HowItWorks } from "@/components/HowItWorks";
import { GradualAdoption } from "@/components/GradualAdoption";
import { CancellationFlow } from "@/components/CancellationFlow";
import { TrustSafety } from "@/components/TrustSafety";
import { BenefitsChecklist } from "@/components/BenefitsChecklist";
import { FoundingProgramme } from "@/components/FoundingProgramme";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <TrustBar />
        <ProblemSection />
        <SolutionSection />
        <DashboardDemo />
        <LearnerDiscovery />
        <HowItWorks />
        <GradualAdoption />
        <CancellationFlow />
        <TrustSafety />
        <BenefitsChecklist />
        <FoundingProgramme />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
