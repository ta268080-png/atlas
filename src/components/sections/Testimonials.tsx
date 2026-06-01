"use client";

import { motion } from "framer-motion";
import { TESTIMONIALS, CASE_STUDIES } from "@/lib/constants";
import TiltCard from "@/components/ui/TiltCard";

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: (typeof TESTIMONIALS)[number];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: -10 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      style={{ perspective: 1200 }}
    >
      <TiltCard intensity={9} className="h-full rounded-2xl">
        <div className="glass rounded-2xl p-8 relative overflow-hidden group border border-white/10 hover:border-primary/30 transition-colors h-full">
          {/* Metric badge — lifted */}
          <div
            className="absolute top-6 right-6"
            style={{ transform: "translateZ(40px)" }}
          >
            <span className="text-xs font-bold text-accent bg-accent/10 border border-accent/20 px-3 py-1 rounded-full">
              {testimonial.metric}
            </span>
          </div>

          {/* Glow */}
          <div className="absolute -bottom-16 -left-16 w-40 h-40 bg-primary/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

          <div className="relative z-10" style={{ transform: "translateZ(20px)" }}>
            <svg
              className="w-10 h-10 text-primary/30 mb-4"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
            </svg>
            <p className="text-white/90 leading-relaxed mb-6">
              {testimonial.quote}
            </p>

            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 border border-primary/20 flex items-center justify-center">
                <span className="text-sm font-bold text-primary">
                  {testimonial.name[0]}
                </span>
              </div>
              <div>
                <p className="font-semibold text-sm">{testimonial.name}</p>
                <p className="text-subtext text-xs">{testimonial.role}</p>
              </div>
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

function CaseStudyCard({
  study,
  index,
}: {
  study: (typeof CASE_STUDIES)[number];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      style={{ perspective: 1000 }}
    >
      <TiltCard intensity={14} className="rounded-xl">
        <div className="glass rounded-xl p-6 text-center border border-white/10 hover:border-primary/30 transition-colors group">
          <h4
            className="font-bold text-lg mb-4 text-primary"
            style={{ transform: "translateZ(30px)" }}
          >
            {study.industry}
          </h4>
          <div
            className="grid grid-cols-2 gap-3"
            style={{ transform: "translateZ(15px)" }}
          >
            <div>
              <p className="text-xl font-bold text-accent">{study.revenue}</p>
              <p className="text-xs text-subtext">Revenue</p>
            </div>
            <div>
              <p className="text-xl font-bold text-primary">{study.leads}</p>
              <p className="text-xs text-subtext">Leads</p>
            </div>
            <div>
              <p className="text-xl font-bold text-glow">{study.timeSaved}</p>
              <p className="text-xs text-subtext">Time Saved</p>
            </div>
            <div>
              <p className="text-xl font-bold text-secondary">
                {study.costReduction}
              </p>
              <p className="text-xs text-subtext">Cost</p>
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

export default function Testimonials() {
  return (
    <section className="relative z-10 py-32" id="testimonials">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-primary text-sm font-medium uppercase tracking-widest mb-4">
            Results
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Real <span className="gradient-text">Impact</span>
          </h2>
          <p className="text-subtext text-lg max-w-2xl mx-auto">
            See how businesses are transforming their operations with Atlas AI.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {TESTIMONIALS.map((testimonial, i) => (
            <TestimonialCard
              key={testimonial.name}
              testimonial={testimonial}
              index={i}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <h3 className="text-2xl font-bold text-center mb-8">
            Industry <span className="gradient-text">Results</span>
          </h3>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CASE_STUDIES.map((study, i) => (
            <CaseStudyCard key={study.industry} study={study} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
