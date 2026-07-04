import { Badge } from "@/components/ui/badge";

export default function TechPills({ tech }: { tech: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tech.map((item) => (
        <Badge key={item} className="px-3 py-1.5">
          {item}
        </Badge>
      ))}
    </div>
  );
}
