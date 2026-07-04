import Link from "next/link";
import { projects } from "@/lib/projects";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal, RevealStagger, RevealItem } from "@/components/motion/reveal";
import ProjectPreview from "@/components/work/project-preview";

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
            Full-stack builds designed and shipped end-to-end — the same
            product thinking and engineering that goes into client work.
          </p>
        </Reveal>

        <RevealStagger className="mt-12 grid gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <RevealItem key={project.slug} className="h-full">
              <Card className="flex h-full flex-col p-0 hover:border-accent/50">
                <div className="p-3 pb-0">
                  <ProjectPreview url={project.previewUrl} Mockup={project.Preview} />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <CardTitle>{project.name}</CardTitle>
                  <CardDescription className="mt-2">
                    {project.summary}
                  </CardDescription>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                  </div>

                  <Button
                    render={<Link href={project.href} />}
                    nativeButton={false}
                    className="mt-6 h-10 w-full rounded-full"
                  >
                    View case study →
                  </Button>
                </div>
              </Card>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
