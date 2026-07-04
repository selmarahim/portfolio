import type { Metadata } from "next";
import ProjectHero from "@/components/work/project-hero";
import BrowserFrame from "@/components/work/browser-frame";
import DashboardMockup from "@/components/work/mockups/dashboard-mockup";
import Section from "@/components/work/section";
import OverviewCards from "@/components/work/overview-cards";
import OutcomeBanner from "@/components/work/outcome-banner";
import WhatIBuilt from "@/components/work/what-i-built";
import FeatureGrid from "@/components/work/feature-grid";
import TechPills from "@/components/work/tech-pills";
import ProjectNav from "@/components/work/project-nav";
import ProjectCta from "@/components/work/project-cta";

export const metadata: Metadata = {
  title: "Insight — Business Analytics Dashboard",
  description:
    "A real-time SaaS analytics dashboard that turns scattered billing and product data into one clear source of truth.",
};

const features = [
  {
    title: "Real-time revenue tracking",
    description:
      "MRR, ARR, and growth rate update automatically as billing events come in — no manual spreadsheet pulls.",
  },
  {
    title: "Churn & retention cohorts",
    description:
      "Visualize retention curves by signup month, plan tier, or acquisition channel to spot leaks early.",
  },
  {
    title: "Customizable widgets",
    description:
      "Drag-and-drop stat cards and charts so every team can build the exact view they need.",
  },
  {
    title: "Role-based access",
    description:
      "Give finance, product, and support teams their own scoped dashboards with the right level of detail.",
  },
  {
    title: "Automated weekly digests",
    description:
      "Key metrics land in Slack or email every Monday morning — no one has to remember to check.",
  },
  {
    title: "Exportable reports",
    description:
      "One-click CSV and PDF export for board decks, investor updates, and finance reviews.",
  },
];

const tech = [
  "Next.js",
  "TypeScript",
  "PostgreSQL",
  "Tailwind CSS",
  "Stripe API",
  "Recharts",
];

const whatIBuilt = [
  "A Next.js App Router frontend with server components and streaming so data-heavy views still load fast.",
  "A PostgreSQL schema modeling subscriptions, invoices, and usage events, with materialized views for fast MRR and churn queries.",
  "A Stripe webhook listener with signature verification and idempotent event processing to keep billing data reliably in sync.",
  "Recharts-based revenue and cohort visualizations backed by a typed internal API layer.",
  "Role-based access so finance, product, and support teams each see only the data scoped to them.",
  "Scheduled jobs that compile and deliver weekly metric digests over email and Slack.",
];

export default function SaasDashboardPage() {
  return (
    <main className="flex-1">
      <ProjectHero
        eyebrow="SaaS Dashboard"
        title="Insight — Business Analytics Dashboard"
        tagline="A real-time analytics dashboard that turns scattered billing, product, and marketing data into one clear source of truth for founders and ops teams."
      >
        <BrowserFrame url="app.insight.io/dashboard">
          <DashboardMockup />
        </BrowserFrame>
      </ProjectHero>

      <Section eyebrow="Overview" title="From spreadsheets to a single source of truth.">
        <OverviewCards
          problem="Teams were stitching together Stripe exports, spreadsheets, and third-party tools just to answer basic questions like 'what's our churn this month?'"
          solution="A unified dashboard that ingests billing and product data, computes MRR, churn, and cohort retention automatically, and surfaces it in live, shareable views."
          result="Weekly reporting dropped from hours of manual spreadsheet work to a single glance at a live dashboard."
        />
        <div className="mt-6">
          <OutcomeBanner outcome="Weekly reporting time dropped from ~5 hours to under 15 minutes, and churn dips get caught days earlier instead of at month-end close." />
        </div>
      </Section>

      <Section eyebrow="What I built" title="The technical work behind the dashboard.">
        <WhatIBuilt items={whatIBuilt} />
      </Section>

      <Section eyebrow="Features" title="Everything a growth team checks daily.">
        <FeatureGrid features={features} />
      </Section>

      <Section eyebrow="Tech stack" title="Built for real-time data at scale.">
        <TechPills tech={tech} />
      </Section>

      <ProjectNav currentSlug="saas-dashboard" />

      <ProjectCta />
    </main>
  );
}
