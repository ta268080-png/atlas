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

export default function Home() {
  return (
    <main className="relative">
      {/* Navigation */}
      <Navigation />

      {/*
        Hero is a fully self-contained cinematic 3D experience.
        Its Three.js canvas is sticky INSIDE the hero only and unmounts on exit.
      */}
      <Hero />

      {/*
        Normal website content. Solid background sits above any hero remnants,
        so the 3D scene never overlaps these sections.
      */}
      <div className="relative z-20 bg-background">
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
