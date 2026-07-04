// Sample case studies — replace with your real projects, links and screenshots.
import type { ComponentType } from "react";
import DashboardMockup from "@/components/work/mockups/dashboard-mockup";
import AutomationMockup from "@/components/work/mockups/automation-mockup";
import AiAssistantMockup from "@/components/work/mockups/ai-assistant-mockup";

export type Project = {
  slug: string;
  name: string;
  eyebrow: string;
  summary: string;
  outcome: string;
  tech: string[];
  href: string;
  previewUrl: string;
  Preview: ComponentType;
};

export const projects: Project[] = [
  {
    slug: "saas-dashboard",
    name: "Insight — Business Analytics Dashboard",
    eyebrow: "SaaS Dashboard",
    summary:
      "A real-time SaaS dashboard turning scattered billing and product data into clear insights.",
    outcome:
      "Weekly reporting time dropped from ~5 hours to under 15 minutes.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Stripe API"],
    href: "/work/saas-dashboard",
    previewUrl: "app.insight.io/dashboard",
    Preview: DashboardMockup,
  },
  {
    slug: "automation-tool",
    name: "Flowbot — Smart Workflow Automation Tool",
    eyebrow: "Automation Tool",
    summary:
      "A visual workflow builder that connects apps and automates repetitive business processes.",
    outcome:
      "Automated ~15 hours of manual data entry per week across the ops team.",
    tech: ["Next.js", "TypeScript", "Node.js", "BullMQ"],
    href: "/work/automation-tool",
    previewUrl: "app.flowbot.io/workflows/inbound-leads",
    Preview: AutomationMockup,
  },
  {
    slug: "ai-content-assistant",
    name: "Scribe — AI Content Assistant",
    eyebrow: "AI Content Assistant",
    summary:
      "An AI writing assistant embedded in the editor that drafts and rewrites content in your brand voice.",
    outcome:
      "Cut first-draft turnaround by roughly 70% while staying on-brand.",
    tech: ["Next.js", "TypeScript", "OpenAI API", "Vercel AI SDK"],
    href: "/work/ai-content-assistant",
    previewUrl: "app.scribe.ai/documents/q3-launch",
    Preview: AiAssistantMockup,
  },
];
