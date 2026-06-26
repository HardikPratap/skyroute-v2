import { ShieldCheck } from "lucide-react";
import { trustBadges } from "@/lib/site";
import { cn } from "@/lib/utils";

export function TrustBadgeBar({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-center gap-x-6 gap-y-2",
        className
      )}
    >
      {trustBadges.map((badge) => (
        <span
          key={badge}
          className="flex items-center gap-1.5 text-xs font-medium text-muted-ink"
        >
          <ShieldCheck className="size-4 shrink-0 text-gold" aria-hidden />
          {badge}
        </span>
      ))}
    </div>
  );
}
