"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Fade + lift the hero copy away as the camera zooms out
  const contentOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.4], [0, -80]);
  const contentScale = useTransform(scrollYProgress, [0, 0.4], [1, 0.92]);
  const indicatorOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[200vh] flex items-start justify-center z-10"
    >
      {/* Hero content overlay */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center">
        <motion.div
          style={{
            opacity: contentOpacity,
            y: contentY,
            scale: contentScale,
          }}
          className="text-center max-w-5xl mx-auto px-6"
        >
          {/* Badge */}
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

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight mb-6 drop-shadow-[0_2px_30px_rgba(0,0,0,0.6)]"
          >
            <span className="block">BUILD YOUR</span>
            <span className="block gradient-text">BUSINESS ON</span>
            <span className="block">AUTOPILOT</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-lg md:text-xl text-subtext max-w-2xl mx-auto mb-10 leading-relaxed drop-shadow-[0_2px_20px_rgba(0,0,0,0.8)]"
          >
            Atlas AI creates intelligent automation systems that eliminate
            repetitive work, accelerate growth, and operate businesses 24/7
            without limits.
          </motion.p>

          {/* CTAs */}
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

        {/* Scroll indicator */}
        <motion.div
          style={{ opacity: indicatorOpacity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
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
    </section>
  );
}
