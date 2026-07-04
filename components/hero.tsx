import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

const trustItems = [
  "Next.js",
  "TypeScript",
  "PostgreSQL",
  "Stripe",
  "REST / GraphQL",
  "OpenAI",
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-border/60">
      <div className="bg-grid absolute inset-0 -z-20" />
      <div className="glow absolute left-1/2 top-[-10rem] -z-10 h-[36rem] w-[36rem] -translate-x-1/2" />

      <div className="mx-auto max-w-6xl px-6 pb-20 pt-24 sm:pt-32">
        <Reveal className="flex flex-col items-start gap-6">
          <span className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-accent-2">
            Open for freelance work — remote, worldwide
          </span>

          <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
            I build <span className="text-gradient">SaaS MVPs, dashboards</span> and
            API integrations that ship.
          </h1>

          <p className="max-w-2xl text-lg leading-8 text-muted">
            Full-stack developer specializing in Next.js and TypeScript. I help
            founders and agencies turn ideas into production-ready web
            applications — clean architecture, fast delivery, no bloat.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              render={<Link href="/#contact" />}
              nativeButton={false}
              className="h-11 rounded-full px-6"
            >
              Get a free project quote
            </Button>
            <Button
              render={<Link href="/#work" />}
              nativeButton={false}
              variant="outline"
              className="h-11 rounded-full px-6"
            >
              View my work
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-muted">
            <span className="font-mono uppercase tracking-wider">Stack</span>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {trustItems.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
