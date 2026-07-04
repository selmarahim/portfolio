// Sample case studies — replace with your real projects, links and screenshots.
export type Project = {
  slug: string;
  name: string;
  summary: string;
  problem: string;
  solution: string;
  result: string;
  tech: string[];
  href: string;
};

export const projects: Project[] = [
  {
    slug: "saas-dashboard",
    name: "Insight — Business Analytics Dashboard",
    summary: "A real-time SaaS dashboard turning scattered billing and product data into clear insights.",
    problem:
      "The client's team was stitching together Stripe exports and spreadsheets just to track MRR and churn — slow and error-prone.",
    solution:
      "Built a Next.js dashboard with a Postgres data layer, syncing billing events in real time and visualizing revenue, churn, and cohort retention.",
    result: "Weekly reporting time dropped from hours to a single glance.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Stripe API"],
    href: "/work/saas-dashboard",
  },
  {
    slug: "automation-tool",
    name: "Flowbot — Smart Workflow Automation Tool",
    summary: "A visual workflow builder that connects apps and automates repetitive business processes.",
    problem:
      "An ops team was manually copying data between a CRM, a spreadsheet, and a notification tool every time a new lead came in.",
    solution:
      "Designed and shipped a drag-and-drop workflow builder with triggers, conditions, and actions, plus scheduling, retries, and full run logs.",
    result: "Automated dozens of hours of manual, error-prone busywork every week.",
    tech: ["Next.js", "TypeScript", "Node.js", "BullMQ"],
    href: "/work/automation-tool",
  },
  {
    slug: "ai-content-assistant",
    name: "Scribe — AI Content Assistant",
    summary: "An AI writing assistant embedded in the editor that drafts and rewrites content in your brand voice.",
    problem:
      "A content team spent most of their time on first drafts and tone edits, and every writer's voice sounded different.",
    solution:
      "Built an AI assistant into a live editor with brand-voice presets, one-click rewrite/expand actions, and multi-format export.",
    result: "Cut first-draft time dramatically while keeping content on-brand.",
    tech: ["Next.js", "TypeScript", "OpenAI API", "Vercel AI SDK"],
    href: "/work/ai-content-assistant",
  },
];
