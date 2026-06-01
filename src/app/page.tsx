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
      {/* 3D Background Scene — fixed, fades as user scrolls into content */}
      <HeroScene />

      {/* Navigation */}
      <Navigation />

      {/* Hero — transparent so the living 3D banner shows through */}
      <Hero />

      {/*
        Content sections. The gradient backdrop starts subtle (revealing the
        zoomed-out 3D civilization) then becomes solid so every section is
        fully visible and readable.
      */}
      <div className="relative z-10">
        {/* Smooth handoff overlay from 3D hero to solid content */}
        <div className="absolute inset-x-0 top-0 h-[120vh] bg-gradient-to-b from-transparent via-background/85 to-background pointer-events-none -z-10" />
        <div className="absolute inset-0 top-[120vh] bg-background pointer-events-none -z-10" />

        <TrustStats />
        <Services />
        <CommandCenter />
        <Pricing />
        <Testimonials />
        <FAQ />
        <FinalCTA />
        <Footer />
      </div>
    </main>
  );
}
