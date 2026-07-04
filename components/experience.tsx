import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Reveal, RevealStagger, RevealItem } from "@/components/motion/reveal";

const experience = [
  {
    company: "Safran",
    role: "Data Project Manager — Continuous Improvement, Industrial Direction",
    period: "2025 – 2026",
    description:
      "Partnered with industrial operations teams to modernize reporting inside a large-scale aerospace engineering environment — building Power BI dashboards for production and quality KPIs and owning data management across multiple industrial data sources, enabling faster, more reliable decisions at scale.",
    tags: ["Power BI", "Data Management", "Continuous Improvement", "Industrial Operations"],
  },
  {
    company: "SFR",
    role: "Data & BI Developer",
    period: "Prior experience",
    description:
      "Designed and built an internal steering/reporting tool giving operational teams live visibility into performance indicators, replacing manual, spreadsheet-driven reporting with a real-time dashboard.",
    tags: ["Reporting", "Dashboards", "Process Improvement"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 border-b border-border/60">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <Reveal className="max-w-2xl">
          <h2 className="text-sm font-mono uppercase tracking-wider text-accent-2">
            Enterprise experience
          </h2>
          <p className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Grounded in large-scale engineering environments.
          </p>
          <p className="mt-3 text-sm text-muted">
            Before and alongside freelance work, I&apos;ve built data and
            reporting systems inside real industrial organizations — the same
            rigor around data quality, stakeholders, and scale carries into
            every project I ship.
          </p>
        </Reveal>

        <RevealStagger className="mt-12 grid gap-6 lg:grid-cols-2">
          {experience.map((role) => (
            <RevealItem key={role.company}>
              <Card className="h-full">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <CardTitle>{role.company}</CardTitle>
                    <p className="mt-1 text-sm font-medium text-foreground/90">
                      {role.role}
                    </p>
                  </div>
                  <Badge variant="outline" className="shrink-0">
                    {role.period}
                  </Badge>
                </div>
                <CardDescription className="mt-4">
                  {role.description}
                </CardDescription>
                <div className="mt-5 flex flex-wrap gap-2">
                  {role.tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
              </Card>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
