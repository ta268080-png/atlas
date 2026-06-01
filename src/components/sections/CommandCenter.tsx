"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

function MetricCard({
  label,
  value,
  change,
  delay,
}: {
  label: string;
  value: string;
  change: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="glass rounded-xl p-5 hover:border-primary/30 transition-all group"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-subtext text-xs uppercase tracking-wider">
          {label}
        </span>
        <span className="text-accent text-xs font-medium">{change}</span>
      </div>
      <div className="text-2xl md:text-3xl font-bold text-glow">{value}</div>
      {/* Mini chart simulation */}
      <div className="mt-3 flex items-end gap-0.5 h-8">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="flex-1 bg-primary/30 rounded-sm group-hover:bg-primary/50 transition-colors"
            style={{
              height: `${30 + Math.random() * 70}%`,
              transitionDelay: `${i * 50}ms`,
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}

function LiveFeed() {
  const [activities, setActivities] = useState([
    { action: "Lead Qualified", agent: "Sales AI", time: "2s ago" },
    { action: "Email Sent", agent: "Marketing AI", time: "5s ago" },
    { action: "Call Completed", agent: "Voice AI", time: "8s ago" },
    { action: "Ticket Resolved", agent: "Support AI", time: "12s ago" },
    { action: "Report Generated", agent: "Analytics AI", time: "15s ago" },
  ]);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="glass rounded-xl p-5 h-full"
    >
      <div className="flex items-center gap-2 mb-4">
        <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
        <span className="text-sm font-medium">Live Activity Feed</span>
      </div>
      <div className="space-y-3">
        {activities.map((activity, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 + i * 0.1 }}
            className="flex items-center justify-between py-2 border-b border-white/5 last:border-0"
          >
            <div>
              <span className="text-sm text-white">{activity.action}</span>
              <span className="text-xs text-primary ml-2">
                {activity.agent}
              </span>
            </div>
            <span className="text-xs text-subtext">{activity.time}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default function CommandCenter() {
  const metrics = [
    { label: "Revenue", value: "$2.4M", change: "+24%" },
    { label: "Active Leads", value: "12,847", change: "+18%" },
    { label: "Conversions", value: "3,241", change: "+32%" },
    { label: "Tasks Automated", value: "48,920", change: "+56%" },
    { label: "Active AI Agents", value: "127", change: "+12" },
    { label: "AI Decisions", value: "1.2M", change: "+89%" },
    { label: "Customer Satisfaction", value: "98.7%", change: "+4.2%" },
    { label: "Health Score", value: "96/100", change: "+8" },
  ];

  return (
    <section className="relative z-10 py-32" id="dashboard">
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
            Command Center
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            AI <span className="gradient-text">Command Center</span>
          </h2>
          <p className="text-subtext text-lg max-w-2xl mx-auto">
            Real-time visibility into every AI agent, every automation, and
            every metric that matters to your business.
          </p>
        </motion.div>

        {/* Dashboard */}
        <div className="glass-strong rounded-2xl p-6 md:p-8 border border-primary/10">
          {/* Dashboard header */}
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-accent rounded-full animate-pulse" />
              <span className="text-sm font-medium">
                Atlas AI Dashboard — Live
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-subtext">
              <span>Last updated: Just now</span>
            </div>
          </div>

          {/* Metrics grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {metrics.map((metric, i) => (
              <MetricCard
                key={metric.label}
                label={metric.label}
                value={metric.value}
                change={metric.change}
                delay={i * 0.1}
              />
            ))}
          </div>

          {/* Bottom section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Main chart area */}
            <div className="md:col-span-2 glass rounded-xl p-5">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium">
                  Revenue & Automation Growth
                </span>
                <span className="text-xs text-accent">+340% YoY</span>
              </div>
              {/* Chart visualization */}
              <div className="flex items-end gap-1 h-40">
                {Array.from({ length: 24 }).map((_, i) => {
                  const height = 20 + Math.sin(i * 0.5) * 30 + i * 2.5;
                  return (
                    <div key={i} className="flex-1 flex flex-col gap-0.5">
                      <div
                        className="w-full bg-gradient-to-t from-primary/40 to-primary/80 rounded-sm"
                        style={{ height: `${height}%` }}
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Live feed */}
            <LiveFeed />
          </div>
        </div>
      </div>
    </section>
  );
}
