"use client";

import { motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";
import TiltCard from "@/components/ui/TiltCard";

// Unique icon per service
const ICONS = [
  // AI Chatbots
  "M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-4 4v-4z",
  // Voice AI
  "M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z",
  // Sales
  "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
  // Support
  "M18.364 5.636a9 9 0 010 12.728m0 0l-2.829-2.829m2.829 2.829L21 21M15.536 8.464a5 5 0 010 7.072m0 0l-2.829-2.829m-4.243 2.829a4.978 4.978 0 01-1.414-2.83m-1.414 5.658a9 9 0 01-2.167-9.238m7.824 6.36L8 21",
  // CRM
  "M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m6-5.13a4 4 0 11-8 0 4 4 0 018 0zm6 3a3 3 0 11-6 0 3 3 0 016 0z",
  // Workflow
  "M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z",
  // Appointment
  "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
  // Marketing
  "M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z",
  // Lead Qualification
  "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
  // Research
  "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
];

const GLOW_COLORS = [
  "0, 245, 255",
  "123, 97, 255",
  "0, 255, 178",
  "102, 255, 255",
];

function ServiceCard({
  service,
  index,
}: {
  service: (typeof SERVICES)[number];
  index: number;
}) {
  const glow = GLOW_COLORS[index % GLOW_COLORS.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateX: -15 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      style={{ perspective: 1000 }}
    >
      <TiltCard glowColor={glow} className="h-full rounded-2xl">
        <div className="glass rounded-2xl p-6 md:p-7 h-full relative overflow-hidden group border border-white/10 hover:border-primary/40 transition-colors duration-500">
          {/* Animated corner accents */}
          <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-primary/0 group-hover:border-primary/60 rounded-tl-2xl transition-all duration-500" />
          <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-primary/0 group-hover:border-primary/60 rounded-br-2xl transition-all duration-500" />

          {/* Floating glow orb */}
          <div
            className="absolute -top-16 -right-16 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
            style={{ background: `rgba(${glow}, 0.25)` }}
          />

          {/* Icon — lifted in 3D space */}
          <div
            className="relative mb-5"
            style={{ transform: "translateZ(40px)" }}
          >
            <div
              className="w-14 h-14 rounded-xl flex items-center justify-center border transition-all duration-500 group-hover:scale-110"
              style={{
                background: `linear-gradient(135deg, rgba(${glow}, 0.15), transparent)`,
                borderColor: `rgba(${glow}, 0.3)`,
                boxShadow: `0 0 20px rgba(${glow}, 0.1)`,
              }}
            >
              <svg
                className="w-7 h-7"
                style={{ color: `rgb(${glow})` }}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.6}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d={ICONS[index % ICONS.length]}
                />
              </svg>
            </div>
          </div>

          {/* Text — lifted slightly */}
          <div style={{ transform: "translateZ(25px)" }}>
            <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
              {service.title}
            </h3>
            <p className="text-subtext text-sm leading-relaxed">
              {service.description}
            </p>
          </div>

          {/* Index number watermark */}
          <span className="absolute bottom-4 right-5 text-4xl font-black text-white/[0.03] group-hover:text-white/[0.06] transition-colors">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
      </TiltCard>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section className="relative z-10 py-32" id="services">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-primary text-sm font-medium uppercase tracking-widest mb-4">
            Our Services
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            AI-Powered <span className="gradient-text">Solutions</span>
          </h2>
          <p className="text-subtext text-lg max-w-2xl mx-auto">
            Every service is designed to eliminate manual work and create
            autonomous business systems that scale without limits.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
