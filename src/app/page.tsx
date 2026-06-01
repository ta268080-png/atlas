"use client";

import dynamic from "next/dynamic";
import Navigation from "@/components/sections/Navigation";
import Hero from "@/components/sections/Hero";
import TrustStats from "@/components/sections/TrustStats";
import Services from "@/components/sections/Services";
import CommandCenter from "@/components/sections/CommandCenter";
import Pricing from "@/components/sections/Pricing";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";

// Dynamic import for 3D scene (no SSR)
const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 bg-background flex items-center justify-center z-0">
      <div className="w-16 h-16 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
    </div>
  ),
});

export default function Home() {
  return (
    <main className="relative">
      {/* 3D Background Scene */}
      <HeroScene />

      {/* Navigation */}
      <Navigation />

      {/* Content Sections */}
      <Hero />
      <TrustStats />
      <Services />
      <CommandCenter />
      <Pricing />
      <Testimonials />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}
