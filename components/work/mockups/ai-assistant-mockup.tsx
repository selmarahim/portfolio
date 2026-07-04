const tones = ["Professional", "Friendly", "Bold"];

const suggestions = [
  "Tighten the opening line — lead with the outcome, not the feature.",
  "Add a concrete number to back up the second paragraph.",
  "Shorten the closing paragraph by about half.",
];

export default function AiAssistantMockup() {
  return (
    <div className="flex min-w-[640px] gap-6 text-foreground sm:min-w-0">
      <div className="flex-1 rounded-xl border border-border bg-surface p-5">
        <p className="text-sm font-medium">Q3 product launch — draft</p>
        <div className="mt-4 space-y-2.5">
          <div className="h-2.5 w-full rounded bg-surface-2" />
          <div className="h-2.5 w-11/12 rounded bg-surface-2" />
          <div className="h-2.5 w-full rounded bg-surface-2" />
          <div className="rounded-lg border border-accent/40 bg-accent/10 p-3">
            <p className="font-mono text-[10px] uppercase tracking-wider text-accent">
              AI rewrite
            </p>
            <div className="mt-2 space-y-2">
              <div className="h-2.5 w-full rounded bg-accent/20" />
              <div className="h-2.5 w-4/5 rounded bg-accent/20" />
            </div>
          </div>
          <div className="h-2.5 w-10/12 rounded bg-surface-2" />
          <div className="h-2.5 w-full rounded bg-surface-2" />
          <div className="h-2.5 w-9/12 rounded bg-surface-2" />
        </div>
      </div>

      <div className="w-64 shrink-0 space-y-4">
        <div className="rounded-xl border border-border bg-surface p-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
            Brand voice
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {tones.map((tone, i) => (
              <span
                key={tone}
                className={`rounded-full border px-2.5 py-1 text-[11px] ${
                  i === 0
                    ? "border-accent/50 bg-accent/10 text-accent"
                    : "border-border text-muted"
                }`}
              >
                {tone}
              </span>
            ))}
          </div>
          <button className="mt-4 w-full rounded-lg bg-accent py-2 text-xs font-medium text-accent-foreground">
            Generate draft
          </button>
        </div>

        <div className="rounded-xl border border-border bg-surface p-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
            Suggestions
          </p>
          <div className="mt-3 space-y-3">
            {suggestions.map((s) => (
              <div key={s} className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-2" />
                <p className="text-xs leading-5 text-muted">{s}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
