import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/motion/reveal";

export default function ProjectHero({
  eyebrow,
  title,
  tagline,
  children,
}: {
  eyebrow: string;
  title: string;
  tagline: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border/60">
      <div className="bg-grid absolute inset-0 -z-20" />
      <div className="glow absolute left-1/2 top-[-10rem] -z-10 h-[36rem] w-[36rem] -translate-x-1/2" />

      <div className="mx-auto max-w-6xl px-6 pb-16 pt-24 sm:pt-32">
        <Link
          href="/#work"
          className="text-sm text-muted transition-colors hover:text-foreground"
        >
          ← Back to work
        </Link>

        <Reveal>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="inline-block rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-accent-2">
              {eyebrow}
            </span>
            <Badge variant="outline">Concept build</Badge>
          </div>

          <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            {title}
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
            {tagline}
          </p>
        </Reveal>

        {children && (
          <Reveal delay={0.1} className="mt-12">
            {children}
          </Reveal>
        )}
      </div>
    </section>
  );
}
