import type { Metadata } from "next";
import ProjectHero from "@/components/work/project-hero";
import BrowserFrame from "@/components/work/browser-frame";
import AiAssistantMockup from "@/components/work/mockups/ai-assistant-mockup";
import Section from "@/components/work/section";
import OverviewCards from "@/components/work/overview-cards";
import FeatureGrid from "@/components/work/feature-grid";
import TechPills from "@/components/work/tech-pills";
import ProjectCta from "@/components/work/project-cta";

export const metadata: Metadata = {
  title: "Scribe — AI Content Assistant",
  description:
    "An AI writing assistant embedded in the editor that drafts, rewrites, and repurposes content in your brand's voice.",
};

const features = [
  {
    title: "Brand voice presets",
    description:
      "Train the assistant on your tone once — every generation and rewrite matches it automatically.",
  },
  {
    title: "Inline AI rewriting",
    description:
      "Select any paragraph to instantly rewrite, expand, shorten, or simplify it in place.",
  },
  {
    title: "Multi-format generation",
    description:
      "Turn one draft into a blog post, a tweet thread, and an email in a single click.",
  },
  {
    title: "Smart prompt library",
    description:
      "Reusable prompt templates for common content types, campaigns, and launches.",
  },
  {
    title: "Version history",
    description:
      "Compare AI suggestions against the original draft and revert to any previous version.",
  },
  {
    title: "One-click export",
    description:
      "Publish or export straight to Markdown, HTML, or your CMS of choice.",
  },
];

const tech = [
  "Next.js",
  "TypeScript",
  "OpenAI API",
  "Vercel AI SDK",
  "PostgreSQL",
];

export default function AiContentAssistantPage() {
  return (
    <main className="flex-1">
      <ProjectHero
        eyebrow="AI Content Assistant"
        title="Scribe — AI Content Assistant"
        tagline="An AI writing assistant embedded in the editor — drafts, rewrites, and repurposes content in your brand's voice."
      >
        <BrowserFrame url="app.scribe.ai/documents/q3-launch">
          <AiAssistantMockup />
        </BrowserFrame>
      </ProjectHero>

      <Section eyebrow="Overview" title="On-brand content, without the extra editing pass.">
        <OverviewCards
          problem="The content team spent most of their time on first drafts and tone edits instead of strategy, and every writer's voice sounded a little different."
          solution="An AI assistant built into a live editor with brand-voice presets, one-click rewrite/expand/summarize actions, and multi-format export."
          result="Cut first-draft time dramatically while keeping every piece of content on-brand, without an extra editing pass."
        />
      </Section>

      <Section eyebrow="Features" title="An editor that writes alongside your team.">
        <FeatureGrid features={features} />
      </Section>

      <Section eyebrow="Tech stack" title="Powered by production LLM infrastructure." border={false}>
        <TechPills tech={tech} />
      </Section>

      <ProjectCta />
    </main>
  );
}
