import Link from "next/link";
import { projects } from "@/lib/projects";
import {
  Card,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Reveal, RevealStagger, RevealItem } from "@/components/motion/reveal";

export default function Projects() {
  return (
    <section id="work" className="scroll-mt-24 border-b border-border/60 bg-surface/40">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <Reveal className="max-w-2xl">
          <h2 className="text-sm font-mono uppercase tracking-wider text-accent-2">
            Selected work
          </h2>
          <p className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Case studies from recent builds.
          </p>
          <p className="mt-3 text-sm text-muted">
            Concept builds designed and shipped end-to-end to demonstrate the
            same product thinking and engineering used on client work.
          </p>
        </Reveal>

        <RevealStagger className="mt-12 grid gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <RevealItem key={project.slug} className="h-full">
              <Card className="flex h-full flex-col hover:border-accent/50">
                <div className="flex items-start justify-between gap-3">
                  <CardTitle>{project.name}</CardTitle>
                  <Badge variant="outline" className="shrink-0">
                    Concept
                  </Badge>
                </div>
                <CardDescription className="mt-2">
                  {project.summary}
                </CardDescription>

                <CardContent>
                  <dl className="space-y-3 text-sm">
                    <div>
                      <dt className="font-mono text-xs uppercase tracking-wider text-muted">
                        Problem
                      </dt>
                      <dd className="mt-1 text-foreground/90">{project.problem}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs uppercase tracking-wider text-muted">
                        Solution
                      </dt>
                      <dd className="mt-1 text-foreground/90">{project.solution}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs uppercase tracking-wider text-accent-2">
                        Result
                      </dt>
                      <dd className="mt-1 font-medium text-foreground">
                        {project.result}
                      </dd>
                    </div>
                  </dl>
                </CardContent>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>

                <Link
                  href={project.href}
                  className="mt-6 text-sm font-medium text-accent-2 hover:opacity-80"
                >
                  View case study →
                </Link>
              </Card>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
