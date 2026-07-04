import { Card } from "@/components/ui/card";
import { RevealStagger, RevealItem } from "@/components/motion/reveal";

export default function OverviewCards({
  problem,
  solution,
  result,
}: {
  problem: string;
  solution: string;
  result: string;
}) {
  const items = [
    { label: "Problem", value: problem },
    { label: "Solution", value: solution },
    { label: "Result", value: result, accent: true },
  ];

  return (
    <RevealStagger className="grid gap-6 lg:grid-cols-3">
      {items.map((item) => (
        <RevealItem key={item.label}>
          <Card className="h-full">
            <h3
              className={`font-mono text-xs uppercase tracking-wider ${
                item.accent ? "text-accent-2" : "text-muted"
              }`}
            >
              {item.label}
            </h3>
            <p
              className={`mt-3 text-sm leading-6 ${
                item.accent ? "font-medium text-foreground" : "text-foreground/90"
              }`}
            >
              {item.value}
            </p>
          </Card>
        </RevealItem>
      ))}
    </RevealStagger>
  );
}
