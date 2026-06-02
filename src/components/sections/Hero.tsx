"use client";

import { useRef, useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useAtlasStore } from "@/stores/useAtlasStore";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
});

const PHASES = [
  { min: 0.04, label: "Initializing Atlas Core" },
  { min: 0.2, label: "Quantum Rings Online" },
  { min: 0.4, label: "Deploying AI Agents" },
  { min: 0.6, label: "Expanding Business Ecosystem" },
  { min: 0.82, label: "Autonomous Civilization Online" },
];

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const setScrollProgress = useAtlasStore((s) => s.setScrollProgress);

  const [mounted, setMounted] = useState(false);
  const [canvasOpacity, setCanvasOpacity] = useState(1);
  const [phaseIndex, setPhaseIndex] = useState(-1);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Hero copy fades/scales away early so the cinematic scene is unobstructed
  const contentOpacity = useTransform(scrollYProgress, [0, 0.32], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.32], [0, -90]);
  const contentScale = useTransform(scrollYProgress, [0, 0.32], [1, 0.9]);
  const indicatorOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    // Mount/unmount the canvas based on hero visibility — guarantees the
    // 3D scene never renders (or overlaps) once we leave the hero section.
    const observer = new IntersectionObserver(
      ([entry]) => setMounted(entry.isIntersecting),
      { rootMargin: "100px" }
    );
    observer.observe(el);

    const handleScroll = () => {
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      const p = total > 0 ? scrolled / total : 0;
      setScrollProgress(p);

      // Exit transition: settle, then fade the canvas to 0 in the last 8%
      const fade = p > 0.92 ? Math.max(0, 1 - (p - 0.92) / 0.08) : 1;
      setCanvasOpacity(fade);

      // Phase HUD
      let idx = -1;
      for (let i = 0; i < PHASES.length; i++) {
        if (p >= PHASES[i].min) idx = i;
      }
      if (p > 0.97) idx = -1; // hide as we exit
      setPhaseIndex(idx);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [setScrollProgress]);

  return (
    <section ref={heroRef} className="relative h-[200vh] z-10">
      {/* Sticky stage — canvas + copy live ONLY here */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* 3D scene (mounted only while hero is in view, fades on exit) */}
        <div
          className="absolute inset-0 transition-opacity duration-200"
          style={{ opacity: canvasOpacity }}
        >
          {mounted && <HeroScene />}
        </div>

        {/* Radial vignette to anchor the copy */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(5,8,22,0.7)_100%)]" />

        {/* Hero copy */}
        <div className="relative h-full w-full flex items-center justify-center">
          <motion.div
            style={{
              opacity: contentOpacity,
              y: contentY,
              scale: contentScale,
            }}
            className="text-center max-w-5xl mx-auto px-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
            >
              <span className="w-2 h-2 bg-accent rounded-full animate-pulse-glow" />
              <span className="text-sm text-subtext">
                The Future of Business Automation
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight mb-6 drop-shadow-[0_2px_30px_rgba(0,0,0,0.7)]"
            >
              <span className="block">BUILD YOUR</span>
              <span className="block gradient-text">BUSINESS ON</span>
              <span className="block">AUTOPILOT</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="text-lg md:text-xl text-subtext max-w-2xl mx-auto mb-10 leading-relaxed drop-shadow-[0_2px_20px_rgba(0,0,0,0.9)]"
            >
              Atlas AI creates intelligent automation systems that eliminate
              repetitive work, accelerate growth, and operate businesses 24/7
              without limits.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <button className="magnetic-btn relative px-8 py-4 bg-primary/10 border border-primary/50 rounded-lg text-primary font-semibold text-lg hover:bg-primary/20 hover:border-primary transition-all duration-300 glow-primary group">
                <span className="relative z-10 flex items-center gap-2">
                  Book Strategy Call
                  <svg
                    className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </span>
              </button>

              <button className="magnetic-btn px-8 py-4 rounded-lg text-subtext font-medium text-lg hover:text-white border border-white/10 hover:border-white/30 transition-all duration-300 group">
                <span className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-primary"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  Watch Live Demo
                </span>
              </button>
            </motion.div>
          </motion.div>

          {/* Phase status HUD */}
          <AnimatePresence>
            {phaseIndex >= 0 && (
              <motion.div
                key={phaseIndex}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
                className="absolute bottom-16 left-1/2 -translate-x-1/2"
              >
                <div className="flex items-center gap-3 px-5 py-2.5 rounded-full glass-strong border border-primary/20">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 animate-ping" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent" />
                  </span>
                  <span className="text-sm font-medium tracking-wide text-white/90">
                    {PHASES[phaseIndex].label}
                  </span>
                  <span className="text-xs text-primary font-mono">
                    {String(phaseIndex + 1).padStart(2, "0")}/05
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Scroll indicator */}
          <motion.div
            style={{ opacity: indicatorOpacity }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2"
          >
            <div className="flex flex-col items-center gap-2 text-subtext/50">
              <span className="text-xs uppercase tracking-widest">
                Scroll to explore
              </span>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-5 h-8 border border-primary/30 rounded-full flex items-start justify-center p-1"
              >
                <div className="w-1 h-2 bg-primary rounded-full" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
