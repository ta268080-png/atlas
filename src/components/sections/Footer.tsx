"use client";

import { motion } from "framer-motion";

const footerLinks = {
  Product: ["AI Agents", "Voice AI", "CRM Automation", "Workflows", "Dashboard"],
  Company: ["About", "Careers", "Blog", "Press", "Contact"],
  Resources: ["Documentation", "API Reference", "Case Studies", "Guides", "Community"],
  Legal: ["Privacy", "Terms", "Security", "Compliance"],
};

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <span className="text-xs font-black text-background">A</span>
              </div>
              <span className="text-lg font-bold">
                ATLAS <span className="text-primary">AI</span>
              </span>
            </div>
            <p className="text-subtext text-sm leading-relaxed">
              The operating system for autonomous businesses. AI that works so
              you don&apos;t have to.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold text-sm mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-subtext text-sm hover:text-primary transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-subtext/50 text-sm">
            &copy; 2026 Atlas AI. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {["Twitter", "LinkedIn", "GitHub"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-subtext/50 text-sm hover:text-primary transition-colors"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
