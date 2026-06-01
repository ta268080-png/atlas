export const COLORS = {
  background: "#050816",
  primary: "#00F5FF",
  secondary: "#7B61FF",
  accent: "#00FFB2",
  glow: "#66FFFF",
  text: "#FFFFFF",
  subtext: "#A8B2D1",
} as const;

export const AI_AGENTS = [
  { name: "Sales AI", icon: "💰", description: "Automate outreach, follow-ups, and deal closing" },
  { name: "Marketing AI", icon: "📈", description: "Campaign management and content generation" },
  { name: "Voice AI", icon: "🎙️", description: "Natural voice interactions and call handling" },
  { name: "Recruitment AI", icon: "👥", description: "Candidate sourcing and screening automation" },
  { name: "Finance AI", icon: "💳", description: "Invoicing, reporting, and financial analysis" },
  { name: "Support AI", icon: "🛡️", description: "24/7 customer support and ticket resolution" },
  { name: "Analytics AI", icon: "📊", description: "Real-time insights and predictive analytics" },
  { name: "Operations AI", icon: "⚙️", description: "Process optimization and resource management" },
  { name: "CRM AI", icon: "🗂️", description: "Contact management and relationship tracking" },
  { name: "Research AI", icon: "🔬", description: "Market research and competitive analysis" },
  { name: "Content AI", icon: "✍️", description: "Content creation and SEO optimization" },
  { name: "Automation AI", icon: "🤖", description: "Workflow orchestration and task automation" },
] as const;

export const SERVICES = [
  {
    title: "AI Chatbots",
    description: "Intelligent conversational agents that handle customer queries 24/7 with human-like responses.",
    gradient: "from-primary to-glow",
  },
  {
    title: "Voice AI Agents",
    description: "Natural language voice systems that conduct calls, schedule meetings, and qualify leads.",
    gradient: "from-secondary to-primary",
  },
  {
    title: "AI Sales Agents",
    description: "Autonomous sales representatives that prospect, nurture, and close deals around the clock.",
    gradient: "from-accent to-primary",
  },
  {
    title: "AI Customer Support",
    description: "Instant resolution engines that solve tickets faster than any human team.",
    gradient: "from-primary to-secondary",
  },
  {
    title: "CRM Automation",
    description: "Self-managing relationship systems that track, update, and optimize every customer interaction.",
    gradient: "from-glow to-accent",
  },
  {
    title: "Workflow Automation",
    description: "End-to-end process automation that eliminates manual tasks across your entire operation.",
    gradient: "from-secondary to-accent",
  },
  {
    title: "Appointment Setters",
    description: "AI-powered scheduling systems that book qualified meetings on autopilot.",
    gradient: "from-primary to-accent",
  },
  {
    title: "Marketing Automation",
    description: "Campaign orchestration that generates, tests, and optimizes marketing at scale.",
    gradient: "from-accent to-secondary",
  },
  {
    title: "Lead Qualification",
    description: "Intelligent scoring systems that identify and prioritize your highest-value prospects.",
    gradient: "from-glow to-secondary",
  },
  {
    title: "AI Research Assistants",
    description: "Deep research agents that gather, analyze, and synthesize market intelligence.",
    gradient: "from-secondary to-glow",
  },
] as const;

export const STATS = [
  { value: 500, suffix: "+", label: "Businesses Automated" },
  { value: 20, suffix: "M+", label: "Tasks Automated" },
  { value: 98, suffix: "%", label: "Efficiency Increase" },
  { value: 24, suffix: "/7", label: "AI Workforce" },
] as const;

export const PRICING_PLANS = [
  {
    name: "Starter",
    price: "$999",
    period: "/month",
    popular: false,
    features: [
      "1 AI Chatbot",
      "CRM Integration",
      "Basic Automation",
      "Monthly Reporting",
    ],
  },
  {
    name: "Growth",
    price: "$2,499",
    period: "/month",
    popular: true,
    features: [
      "5 AI Agents",
      "Voice AI",
      "Lead Automation",
      "Custom Dashboard",
      "Priority Support",
    ],
  },
  {
    name: "Scale",
    price: "$4,999",
    period: "/month",
    popular: false,
    features: [
      "Unlimited Automation",
      "Advanced AI Agents",
      "Custom Integrations",
      "Dedicated Support",
      "Full Analytics",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    popular: false,
    features: [
      "Private AI Infrastructure",
      "Enterprise Security",
      "Dedicated Team",
      "Unlimited Scale",
      "Custom AI Ecosystem",
    ],
  },
] as const;

export const TESTIMONIALS = [
  {
    name: "Sarah Chen",
    role: "CEO, TechFlow",
    company: "TechFlow",
    quote: "Atlas AI transformed our entire sales pipeline. We went from 50 manual follow-ups a day to fully automated nurturing sequences that convert 3x better.",
    metric: "+340% Revenue Growth",
  },
  {
    name: "Marcus Rodriguez",
    role: "COO, ScaleUp Labs",
    company: "ScaleUp Labs",
    quote: "We replaced 12 manual processes with Atlas AI agents. Our team now focuses on strategy while AI handles execution flawlessly.",
    metric: "12 Processes Automated",
  },
  {
    name: "Emily Watson",
    role: "VP Sales, CloudFirst",
    company: "CloudFirst",
    quote: "The Voice AI agent books 40+ qualified meetings per week. It's like having a team of SDRs that never sleep.",
    metric: "40+ Meetings/Week",
  },
] as const;

export const CASE_STUDIES = [
  { industry: "E-commerce", revenue: "+280%", leads: "+450%", timeSaved: "120hrs/week", costReduction: "-65%" },
  { industry: "SaaS", revenue: "+340%", leads: "+520%", timeSaved: "90hrs/week", costReduction: "-58%" },
  { industry: "Real Estate", revenue: "+190%", leads: "+380%", timeSaved: "80hrs/week", costReduction: "-52%" },
  { industry: "Healthcare", revenue: "+150%", leads: "+290%", timeSaved: "100hrs/week", costReduction: "-45%" },
  { industry: "Education", revenue: "+220%", leads: "+410%", timeSaved: "70hrs/week", costReduction: "-48%" },
  { industry: "Finance", revenue: "+310%", leads: "+480%", timeSaved: "110hrs/week", costReduction: "-61%" },
] as const;

export const FAQ_ITEMS = [
  {
    question: "How quickly can Atlas AI be deployed?",
    answer: "Most Atlas AI systems are fully operational within 2-4 weeks. Our team handles the entire setup, integration, and training process so your AI workforce is ready to perform from day one.",
  },
  {
    question: "Will AI agents replace my team?",
    answer: "No. Atlas AI augments your team by handling repetitive tasks, allowing your people to focus on high-value strategic work. Think of it as giving every team member a tireless AI assistant.",
  },
  {
    question: "How does Atlas AI integrate with existing tools?",
    answer: "Atlas AI connects seamlessly with 200+ business tools including Salesforce, HubSpot, Slack, Zapier, and custom APIs. Our integration team ensures zero disruption to your current workflow.",
  },
  {
    question: "What happens if an AI agent makes a mistake?",
    answer: "All AI agents operate within defined guardrails with human oversight capabilities. You can set approval workflows for critical decisions and receive real-time alerts for edge cases.",
  },
  {
    question: "Is my data secure with Atlas AI?",
    answer: "Absolutely. We maintain SOC 2 Type II compliance, end-to-end encryption, and enterprise-grade security protocols. Your data never leaves your designated environment.",
  },
  {
    question: "Can I customize AI agent behavior?",
    answer: "Yes. Every AI agent is fully configurable — from communication style and decision thresholds to workflow logic and escalation rules. Your AI workforce adapts to your business, not the other way around.",
  },
] as const;
