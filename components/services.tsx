import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Reveal, RevealStagger, RevealItem } from "@/components/motion/reveal";

const services = [
  {
    title: "SaaS MVPs",
    description:
      "From idea to a working product. I build lean, scalable MVPs so you can validate fast and raise or sell with confidence.",
  },
  {
    title: "Dashboards & internal tools",
    description:
      "Data-heavy dashboards, admin panels, and internal tools that make complex data easy to act on.",
  },
  {
    title: "API integrations & automation",
    description:
      "Stripe, OpenAI, CRMs, payment providers, third-party APIs — wired together reliably, with proper error handling.",
  },
  {
    title: "Web app modernization",
    description:
      "Migrating legacy apps to Next.js/TypeScript, improving performance, and paying down technical debt.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-24 border-b border-border/60 bg-surface/40"
    >
      <div className="mx-auto max-w-6xl px-6 py-20">
        <Reveal className="max-w-2xl">
          <h2 className="text-sm font-mono uppercase tracking-wider text-accent-2">
            What I do
          </h2>
          <p className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Real web applications, not simple websites.
          </p>
        </Reveal>

        <RevealStagger className="mt-12 grid gap-6 sm:grid-cols-2">
          {services.map((service) => (
            <RevealItem key={service.title}>
              <Card className="h-full hover:border-accent/50">
                <CardTitle>{service.title}</CardTitle>
                <CardDescription className="mt-2">
                  {service.description}
                </CardDescription>
              </Card>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
