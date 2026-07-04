import type { Metadata } from "next";
import ProjectHero from "@/components/work/project-hero";
import BrowserFrame from "@/components/work/browser-frame";
import AutomationMockup from "@/components/work/mockups/automation-mockup";
import Section from "@/components/work/section";
import OverviewCards from "@/components/work/overview-cards";
import OutcomeBanner from "@/components/work/outcome-banner";
import WhatIBuilt from "@/components/work/what-i-built";
import FeatureGrid from "@/components/work/feature-grid";
import TechPills from "@/components/work/tech-pills";
import ProjectNav from "@/components/work/project-nav";
import ProjectCta from "@/components/work/project-cta";

export const metadata: Metadata = {
  title: "Flowbot — Smart Workflow Automation Tool",
  description:
    "A visual workflow builder that connects your tools and automates repetitive, multi-step business processes.",
};

const features = [
  {
    title: "Visual workflow builder",
    description:
      "Chain triggers, conditions, and actions on a drag-and-drop canvas — no code required.",
  },
  {
    title: "50+ app integrations",
    description:
      "Connect CRMs, payment providers, spreadsheets, and messaging tools out of the box.",
  },
  {
    title: "Conditional logic",
    description:
      "Branch workflows based on field values, lead scores, or any custom rule you define.",
  },
  {
    title: "Scheduled & event-based triggers",
    description:
      "Run workflows on a cron schedule, or react instantly to incoming webhooks.",
  },
  {
    title: "Automatic retries & alerting",
    description:
      "Failed steps retry with backoff, and the right person gets paged if they keep failing.",
  },
  {
    title: "Full run history",
    description:
      "Every execution is logged with inputs, outputs, and timing for easy debugging.",
  },
];

const tech = [
  "Next.js",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "BullMQ",
  "Webhooks",
];

const whatIBuilt = [
  "A drag-and-drop workflow canvas (React with a custom node graph) for chaining triggers, conditions, and actions visually.",
  "A Node.js execution engine backed by BullMQ and Redis queues, with automatic retries and backoff on failed steps.",
  "A webhook and cron-based trigger system so workflows react to real events or run on a schedule.",
  "An integration layer connecting CRMs, spreadsheets, and messaging tools through a common adapter interface.",
  "Structured run-history logging — inputs, outputs, and timing — for fast debugging and auditability.",
  "Alerting hooks that page the right person when a workflow fails repeatedly.",
];

export default function AutomationToolPage() {
  return (
    <main className="flex-1">
      <ProjectHero
        eyebrow="Automation Tool"
        title="Flowbot — Smart Workflow Automation Tool"
        tagline="A visual workflow builder that connects your tools and automates the repetitive, multi-step tasks eating your team's week."
      >
        <BrowserFrame url="app.flowbot.io/workflows/inbound-leads">
          <AutomationMockup />
        </BrowserFrame>
      </ProjectHero>

      <Section eyebrow="Overview" title="Manual busywork, replaced by reliable workflows.">
        <OverviewCards
          problem="Ops teams were manually copying data between a CRM, a spreadsheet, and a notification tool every time a new lead or order came in."
          solution="A drag-and-drop workflow builder with triggers, conditions, and actions — plus scheduling, retries, and full run logs — so workflows run themselves reliably."
          result="Automated dozens of hours of manual, error-prone busywork every week across the client's ops team."
        />
        <div className="mt-6">
          <OutcomeBanner outcome="Automated roughly 15 hours of manual data entry per week and cut lead response time from hours to minutes." />
        </div>
      </Section>

      <Section eyebrow="What I built" title="The technical work behind the automation engine.">
        <WhatIBuilt items={whatIBuilt} />
      </Section>

      <Section eyebrow="Features" title="Everything you need to automate a process end-to-end.">
        <FeatureGrid features={features} />
      </Section>

      <Section eyebrow="Tech stack" title="Reliable execution under the hood.">
        <TechPills tech={tech} />
      </Section>

      <ProjectNav currentSlug="automation-tool" />

      <ProjectCta />
    </main>
  );
}
