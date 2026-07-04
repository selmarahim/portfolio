import { Reveal, RevealStagger, RevealItem } from "@/components/motion/reveal";

const stackGroups = [
  {
    label: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    label: "Backend",
    items: ["Node.js", "PostgreSQL", "Prisma", "REST / GraphQL APIs"],
  },
  {
    label: "Product & Payments",
    items: ["Stripe", "Auth (NextAuth/Clerk)", "Vercel", "Docker"],
  },
  {
    label: "AI & Automation",
    items: ["OpenAI / Claude APIs", "Workflow automation", "Web scraping", "CI/CD"],
  },
];

export default function TechStack() {
  return (
    <section id="stack" className="scroll-mt-24 border-b border-border/60">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <Reveal className="max-w-2xl">
          <h2 className="text-sm font-mono uppercase tracking-wider text-accent-2">
            Tech stack
          </h2>
          <p className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Modern tools, production discipline.
          </p>
        </Reveal>

        <RevealStagger className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stackGroups.map((group) => (
            <RevealItem key={group.label}>
              <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
                {group.label}
              </h3>
              <ul className="mt-4 space-y-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-border bg-surface px-3 py-2 text-sm text-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
