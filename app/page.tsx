import { Background } from "@/components/Background";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { ThreePillars } from "@/components/ThreePillars";
import { HowItWorks } from "@/components/HowItWorks";
import { WhyArsis } from "@/components/WhyArsis";
import { Workforces } from "@/components/Workforces";
import { SecondBrain } from "@/components/SecondBrain";
import { Marketplace } from "@/components/Marketplace";
import { CRM } from "@/components/CRM";
import { Industries } from "@/components/Industries";
import { Pricing } from "@/components/Pricing";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { DemoCTA } from "@/components/DemoCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Background />
      <ScrollProgress />
      <Navbar />
      <main className="relative noise">
        <Hero />
        <Problem />
        <ThreePillars />
        <HowItWorks />
        <WhyArsis />
        <Workforces />
        <SecondBrain />
        <Marketplace />
        <CRM />
        <Industries />
        <Pricing />
        <Testimonials />
        <FAQ />
        <DemoCTA />
        <Footer />
      </main>
    </>
  );
}
