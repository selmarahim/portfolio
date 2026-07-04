import { Reveal } from "@/components/motion/reveal";

export default function Section({
  eyebrow,
  title,
  border = true,
  children,
}: {
  eyebrow: string;
  title: string;
  border?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className={border ? "border-b border-border/60" : undefined}>
      <div className="mx-auto max-w-6xl px-6 py-16">
        <Reveal className="max-w-2xl">
          <h2 className="text-sm font-mono uppercase tracking-wider text-accent-2">
            {eyebrow}
          </h2>
          <p className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            {title}
          </p>
        </Reveal>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
