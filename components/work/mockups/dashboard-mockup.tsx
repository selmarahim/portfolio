const stats = [
  { label: "MRR", value: "$84,200", delta: "+12.4%", up: true },
  { label: "Active Users", value: "12,480", delta: "+4.1%", up: true },
  { label: "Churn", value: "2.1%", delta: "-0.4%", up: true },
  { label: "ARPU", value: "$48", delta: "+1.8%", up: true },
];

const bars = [42, 58, 51, 66, 73, 61, 78, 84, 70, 88, 95, 90];

const rows = [
  { name: "Nova Retail", plan: "Growth", amount: "$1,240", status: "Active" },
  { name: "Bramble Co.", plan: "Scale", amount: "$3,900", status: "Active" },
  { name: "Kite Studio", plan: "Starter", amount: "$290", status: "Trial" },
  { name: "Redline Labs", plan: "Growth", amount: "$1,240", status: "Past due" },
];

const statusStyle: Record<string, string> = {
  Active: "border-accent-2/40 text-accent-2",
  Trial: "border-accent/40 text-accent",
  "Past due": "border-[#ff8a8a]/40 text-[#ff8a8a]",
};

export default function DashboardMockup() {
  return (
    <div className="flex min-w-[640px] gap-6 text-foreground sm:min-w-0">
      <div className="hidden w-40 shrink-0 flex-col gap-1 sm:flex">
        {["Overview", "Revenue", "Customers", "Cohorts", "Reports", "Settings"].map(
          (item, i) => (
            <div
              key={item}
              className={`rounded-lg px-3 py-2 text-xs font-medium ${
                i === 0
                  ? "bg-accent/15 text-accent"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {item}
            </div>
          )
        )}
      </div>

      <div className="flex-1 space-y-5">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-border bg-surface p-4"
            >
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                {stat.label}
              </p>
              <p className="mt-2 text-lg font-semibold">{stat.value}</p>
              <p className="mt-1 text-xs text-accent-2">{stat.delta}</p>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-border bg-surface p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium">Revenue growth</p>
            <p className="font-mono text-xs text-muted">Last 12 months</p>
          </div>
          <div className="mt-4 flex h-28 items-end gap-2">
            {bars.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-sm bg-gradient-to-t from-accent/70 to-accent-2/70"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-surface">
          <div className="border-b border-border px-4 py-3 text-sm font-medium">
            Recent accounts
          </div>
          <div className="divide-y divide-border">
            {rows.map((row) => (
              <div
                key={row.name}
                className="flex items-center justify-between px-4 py-3 text-sm"
              >
                <div>
                  <p className="font-medium">{row.name}</p>
                  <p className="text-xs text-muted">{row.plan} plan</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs text-muted">
                    {row.amount}
                  </span>
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[11px] ${statusStyle[row.status]}`}
                  >
                    {row.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
