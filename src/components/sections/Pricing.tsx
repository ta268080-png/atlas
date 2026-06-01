"use client";

import { motion } from "framer-motion";
import { PRICING_PLANS } from "@/lib/constants";
import TiltCard from "@/components/ui/TiltCard";

function PricingCard({
  plan,
  index,
}: {
  plan: (typeof PRICING_PLANS)[number];
  index: number;
}) {
  const isPopular = plan.popular;
  const glow = isPopular ? "0, 245, 255" : "123, 97, 255";

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateX: -12 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      style={{ perspective: 1200 }}
      className={isPopular ? "md:-mt-4 md:mb-4" : ""}
    >
      <TiltCard
        intensity={8}
        glowColor={glow}
        className="h-full rounded-2xl"
      >
        {/* Popular badge */}
        {isPopular && (
          <div
            className="absolute -top-3 left-1/2 -translate-x-1/2 z-20"
            style={{ transform: "translateZ(60px) translateX(-50%)" }}
          >
            <span className="px-4 py-1 bg-gradient-to-r from-primary to-secondary text-xs font-bold rounded-full text-background uppercase tracking-wider shadow-lg shadow-primary/30">
              Most Popular
            </span>
          </div>
        )}

        <div
          className={`glass rounded-2xl p-8 h-full relative overflow-hidden transition-all duration-500 group ${
            isPopular
              ? "border-primary/40 glow-primary"
              : "border border-white/10 hover:border-secondary/30"
          }`}
        >
          {/* Background glow */}
          <div
            className={`absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent transition-opacity duration-500 ${
              isPopular ? "opacity-100" : "opacity-0 group-hover:opacity-100"
            }`}
          />

          {/* Top glow line */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px"
            style={{
              background: `linear-gradient(90deg, transparent, rgb(${glow}), transparent)`,
              opacity: isPopular ? 0.8 : 0.3,
            }}
          />

          {/* Content lifted in 3D */}
          <div className="relative z-10" style={{ transform: "translateZ(30px)" }}>
            <h3 className="text-lg font-semibold mb-2 text-subtext">
              {plan.name}
            </h3>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-4xl md:text-5xl font-bold">
                {plan.price}
              </span>
              {plan.period && (
                <span className="text-subtext text-sm">{plan.period}</span>
              )}
            </div>

            <ul className="space-y-3 mb-8">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-sm">
                  <span
                    className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center"
                    style={{ background: `rgba(${glow}, 0.15)` }}
                  >
                    <svg
                      className="w-3 h-3"
                      style={{ color: `rgb(${glow})` }}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                  <span className="text-subtext group-hover:text-white transition-colors">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            <button
              className={`w-full py-3 rounded-lg font-semibold text-sm transition-all duration-300 ${
                isPopular
                  ? "bg-primary text-background hover:bg-primary/90 glow-primary"
                  : "border border-primary/30 text-primary hover:bg-primary/10 hover:border-primary/60"
              }`}
            >
              {plan.name === "Enterprise" ? "Contact Sales" : "Get Started"}
            </button>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

export default function Pricing() {
  return (
    <section className="relative z-10 py-32" id="pricing">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-primary text-sm font-medium uppercase tracking-widest mb-4">
            Pricing
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Invest in <span className="gradient-text">Automation</span>
          </h2>
          <p className="text-subtext text-lg max-w-2xl mx-auto">
            Choose the plan that matches your ambition. Every plan includes our
            proprietary AI infrastructure and dedicated onboarding.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
          {PRICING_PLANS.map((plan, i) => (
            <PricingCard key={plan.name} plan={plan} index={i} />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="text-center text-subtext/60 text-sm mt-12"
        >
          All plans include 14-day free trial. No credit card required. Cancel
          anytime.
        </motion.p>
      </div>
    </section>
  );
}
