import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

export default function ProjectCta() {
  return (
    <section>
      <div className="mx-auto max-w-6xl px-6 py-20 text-center">
        <Reveal>
          <p className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Want something like this built for your business?
          </p>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            I build production-ready SaaS products, dashboards, and AI tools
            from scratch — scoped tightly, shipped fast.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              render={<Link href="/#contact" />}
              nativeButton={false}
              className="h-11 rounded-full px-6"
            >
              Hire me for a project like this
            </Button>
            <Button
              render={<Link href="/#work" />}
              nativeButton={false}
              variant="outline"
              className="h-11 rounded-full px-6"
            >
              See more work
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
