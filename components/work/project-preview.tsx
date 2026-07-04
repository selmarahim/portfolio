import type { ComponentType } from "react";

export default function ProjectPreview({
  url,
  Mockup,
}: {
  url: string;
  Mockup: ComponentType;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface-2">
      <div className="flex items-center gap-1.5 border-b border-border bg-surface px-3 py-2">
        <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 truncate font-mono text-[10px] text-muted">
          {url}
        </span>
      </div>
      <div className="pointer-events-none relative h-40 overflow-hidden bg-background/40">
        <div className="absolute left-3 top-3 w-[640px] origin-top-left scale-[0.48]">
          <Mockup />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-surface-2/80 via-transparent to-transparent" />
      </div>
    </div>
  );
}
