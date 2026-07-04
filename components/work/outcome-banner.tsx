import { Reveal } from "@/components/motion/reveal";

export default function OutcomeBanner({ outcome }: { outcome: string }) {
  return (
    <Reveal>
      <div className="flex flex-col gap-2 rounded-xl border border-accent-2/30 bg-accent-2/5 p-5 sm:flex-row sm:items-center sm:gap-4">
        <span className="font-mono text-xs uppercase tracking-wider text-accent-2">
          Outcome for client
        </span>
        <p className="text-sm font-medium leading-6 text-foreground sm:text-base">
          {outcome}
        </p>
      </div>
    </Reveal>
  );
}
