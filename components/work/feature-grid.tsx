import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { RevealStagger, RevealItem } from "@/components/motion/reveal";

type Feature = { title: string; description: string };

export default function FeatureGrid({ features }: { features: Feature[] }) {
  return (
    <RevealStagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {features.map((feature) => (
        <RevealItem key={feature.title}>
          <Card className="h-full hover:border-accent/50">
            <CardTitle className="text-base">{feature.title}</CardTitle>
            <CardDescription className="mt-2">
              {feature.description}
            </CardDescription>
          </Card>
        </RevealItem>
      ))}
    </RevealStagger>
  );
}
