import { Reveal, RevealStagger, RevealItem } from "@/components/motion/reveal";

const steps = [
  {
    step: "01",
    title: "Discovery call",
    description:
      "We talk through your goals, scope, and constraints. You get a clear plan and a fixed quote or estimate — no surprises.",
  },
  {
    step: "02",
    title: "Design & architecture",
    description:
      "I map out the data model, API surface, and UI before writing production code, so we don't rebuild later.",
  },
  {
    step: "03",
    title: "Build in the open",
    description:
      "Weekly check-ins with a staging link you can click through. You see progress continuously, not at the end.",
  },
  {
    step: "04",
    title: "Ship & support",
    description:
      "Deployed, documented, and handed off cleanly — with an option for ongoing maintenance and iteration.",
  },
];

export default function Process() {
  return (
    <section id="process" className="scroll-mt-24 border-b border-border/60">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <Reveal className="max-w-2xl">
          <h2 className="text-sm font-mono uppercase tracking-wider text-accent-2">
            How we&apos;ll work together
          </h2>
          <p className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            A straightforward process, start to finish.
          </p>
        </Reveal>

        <RevealStagger className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item) => (
            <RevealItem key={item.step}>
              <span className="font-mono text-3xl font-semibold text-border">
                {item.step}
              </span>
              <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {item.description}
              </p>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
