import { RevealStagger, RevealItem } from "@/components/motion/reveal";

export default function WhatIBuilt({ items }: { items: string[] }) {
  return (
    <RevealStagger className="grid gap-4 sm:grid-cols-2">
      {items.map((item, i) => (
        <RevealItem key={item}>
          <div className="flex gap-3 rounded-xl border border-border bg-surface p-4">
            <span className="font-mono text-xs text-accent-2">
              {String(i + 1).padStart(2, "0")}
            </span>
            <p className="text-sm leading-6 text-foreground/90">{item}</p>
          </div>
        </RevealItem>
      ))}
    </RevealStagger>
  );
}
