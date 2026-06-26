import Link from "next/link";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { marketing } from "@/lib/marketing";

/**
 * Trustpilot-style green review badge for the lead popups. Renders ONLY when a
 * real rating is configured in lib/marketing.ts (rating === null -> nothing, so
 * no fabricated rating ever ships). Green stars per the review convention.
 */
export function ReviewBadge({ className }: { className?: string }) {
  const { rating } = marketing;
  if (!rating) return null;

  const filled = Math.round(Number(rating.value)) || 5;
  const inner = (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-star/10 px-2.5 py-1",
        className
      )}
    >
      <span className="text-sm font-bold text-ink">Excellent</span>
      <span className="flex text-star" aria-hidden>
        {Array.from({ length: 5 }, (_, i) => (
          <Star
            key={i}
            className={i < filled ? "size-3.5 fill-current" : "size-3.5"}
          />
        ))}
      </span>
      <span className="text-xs font-medium text-muted-ink">
        {rating.count} reviews
      </span>
    </span>
  );

  return rating.href ? (
    <Link href={rating.href} target="_blank" rel="noopener noreferrer">
      {inner}
    </Link>
  ) : (
    inner
  );
}
