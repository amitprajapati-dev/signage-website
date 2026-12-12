
import Link from "next/link";
import Navbar from "@/components/layout/navbar";
import HeroSection from "@/features/home/components/HeroSection";
import ServicesSection from "@/features/home/components/ServicesSection";
import ProcessSection from "@/features/home/components/ProcessSection";
import IndustriesSection from "@/features/home/components/IndustriesSection";
import PortfolioSection from "@/features/home/components/PortfolioSection";
import CTASection from "@/features/home/components/CTASection";
import Footer from "@/components/layout/Footer";


export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <HeroSection />
      <ServicesSection />
      <ProcessSection />
      <IndustriesSection />
      <PortfolioSection />
      <CTASection />
    </main>
  );
}
