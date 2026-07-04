const nodes = [
  { kind: "Trigger", title: "New lead created", color: "bg-accent" },
  { kind: "Condition", title: "Score > 80", color: "bg-accent-2" },
  { kind: "Action", title: "Push to CRM", color: "bg-accent" },
  { kind: "Notify", title: "Alert #sales on Slack", color: "bg-accent-2" },
];

const runs = [
  { name: "New lead created", time: "2 min ago", status: "Success" },
  { name: "Invoice overdue reminder", time: "18 min ago", status: "Success" },
  { name: "Order fulfillment sync", time: "41 min ago", status: "Failed" },
  { name: "Weekly report digest", time: "3 hr ago", status: "Success" },
];

const statusStyle: Record<string, string> = {
  Success: "border-accent-2/40 text-accent-2",
  Failed: "border-[#ff8a8a]/40 text-[#ff8a8a]",
};

export default function AutomationMockup() {
  return (
    <div className="min-w-[640px] space-y-6 text-foreground sm:min-w-0">
      <div className="rounded-xl border border-border bg-surface p-5">
        <p className="text-sm font-medium">Workflow — Inbound lead routing</p>
        <div className="mt-5 flex items-center gap-2 overflow-x-auto pb-2">
          {nodes.map((node, i) => (
            <div key={node.title} className="flex items-center gap-2">
              <div className="w-40 shrink-0 rounded-lg border border-border bg-surface-2 p-3">
                <div className="flex items-center gap-2">
                  <span className={`h-1.5 w-1.5 rounded-full ${node.color}`} />
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                    {node.kind}
                  </span>
                </div>
                <p className="mt-1.5 text-xs font-medium leading-snug">
                  {node.title}
                </p>
              </div>
              {i < nodes.length - 1 && (
                <span className="shrink-0 text-muted">→</span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-border bg-surface">
        <div className="border-b border-border px-4 py-3 text-sm font-medium">
          Run history
        </div>
        <div className="divide-y divide-border">
          {runs.map((run) => (
            <div
              key={run.name}
              className="flex items-center justify-between px-4 py-3 text-sm"
            >
              <div>
                <p className="font-medium">{run.name}</p>
                <p className="text-xs text-muted">{run.time}</p>
              </div>
              <span
                className={`rounded-full border px-2 py-0.5 text-[11px] ${statusStyle[run.status]}`}
              >
                {run.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
