import Link from "next/link";
import { projects } from "@/lib/projects";
import { Reveal } from "@/components/motion/reveal";

export default function ProjectNav({ currentSlug }: { currentSlug: string }) {
  const others = projects.filter((p) => p.slug !== currentSlug);

  return (
    <section className="border-b border-border/60">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <Reveal className="max-w-2xl">
          <h2 className="text-sm font-mono uppercase tracking-wider text-accent-2">
            More work
          </h2>
          <p className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            Other case studies.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {others.map((project) => (
            <Link
              key={project.slug}
              href={project.href}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/50"
            >
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-muted">
                  {project.eyebrow}
                </span>
                <p className="mt-2 text-lg font-semibold leading-snug">
                  {project.name}
                </p>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {project.summary}
                </p>
              </div>
              <span className="mt-5 text-sm font-medium text-accent-2 transition-transform group-hover:translate-x-1">
                View case study →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
