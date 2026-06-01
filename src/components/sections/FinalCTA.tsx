"use client";

import { motion } from "framer-motion";

export default function FinalCTA() {
  return (
    <section className="relative z-10 py-32 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 aurora-bg" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background" />

      {/* Animated orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />

      <div className="relative max-w-5xl mx-auto px-6 text-center">
        {/* Atlas Core representation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-12 flex justify-center"
        >
          <div className="relative w-32 h-32">
            {/* Core */}
            <div className="absolute inset-4 rounded-full bg-gradient-to-br from-primary to-secondary animate-pulse-glow" />
            {/* Ring 1 */}
            <div className="absolute inset-0 rounded-full border border-primary/30 animate-rotate-slow" />
            {/* Ring 2 */}
            <div
              className="absolute -inset-4 rounded-full border border-secondary/20 animate-rotate-slow"
              style={{ animationDirection: "reverse", animationDuration: "30s" }}
            />
            {/* Ring 3 */}
            <div
              className="absolute -inset-8 rounded-full border border-accent/10 animate-rotate-slow"
              style={{ animationDuration: "40s" }}
            />
            {/* Glow */}
            <div className="absolute inset-2 rounded-full bg-primary/20 blur-xl" />
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
        >
          <span className="block">LET AI RUN THE WORK.</span>
          <span className="block gradient-text">YOU RUN THE VISION.</span>
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-xl text-subtext max-w-2xl mx-auto mb-10"
        >
          Join 500+ businesses that have already automated their operations with
          Atlas AI. Your AI transformation starts today.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <button className="magnetic-btn relative px-12 py-5 bg-gradient-to-r from-primary to-secondary rounded-lg text-background font-bold text-lg hover:shadow-[0_0_40px_rgba(0,245,255,0.4)] transition-all duration-500 group">
            <span className="relative z-10 flex items-center gap-3">
              START YOUR AI TRANSFORMATION
              <svg
                className="w-5 h-5 group-hover:translate-x-2 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </span>
          </button>
        </motion.div>

        {/* Bottom trust indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
          className="mt-12 flex items-center justify-center gap-6 text-subtext/50 text-sm"
        >
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                clipRule="evenodd"
              />
            </svg>
            SOC 2 Compliant
          </span>
          <span>|</span>
          <span>No Credit Card Required</span>
          <span>|</span>
          <span>14-Day Free Trial</span>
        </motion.div>
      </div>
    </section>
  );
}
