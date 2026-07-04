export default function BrowserFrame({
  url,
  children,
}: {
  url: string;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-surface-2 shadow-2xl shadow-black/40">
      <div className="flex items-center gap-2 border-b border-border bg-surface px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="ml-3 flex-1 truncate rounded-md border border-border bg-background/60 px-3 py-1 font-mono text-xs text-muted">
          {url}
        </div>
      </div>
      <div className="overflow-x-auto bg-background/40 p-4 sm:p-6">
        {children}
      </div>
    </div>
  );
}
