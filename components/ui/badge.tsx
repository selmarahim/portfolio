import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border font-mono text-xs whitespace-nowrap",
  {
    variants: {
      variant: {
        muted: "border-border px-2.5 py-1 text-muted",
        outline: "border-border bg-surface px-3 py-1 text-accent-2",
        accent: "border-accent-2/40 bg-accent-2/10 px-2.5 py-1 text-accent-2",
        danger: "border-[#ff8a8a]/40 px-2 py-0.5 text-[11px] text-[#ff8a8a]",
      },
    },
    defaultVariants: {
      variant: "muted",
    },
  }
);

function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant, className }))}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
