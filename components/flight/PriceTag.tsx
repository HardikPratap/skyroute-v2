import { formatMoney } from "@/lib/format";
import { cn } from "@/lib/utils";

export function PriceTag({
  price,
  oldPrice,
  className,
}: {
  price: number;
  oldPrice?: number | null;
  className?: string;
}) {
  const hasDiscount = oldPrice != null && oldPrice > price;
  const pct = hasDiscount
    ? Math.round((1 - price / (oldPrice as number)) * 100)
    : null;
  const saved = hasDiscount ? (oldPrice as number) - price : 0;

  return (
    <div className={cn("space-y-1", className)}>
      <div className="flex flex-wrap items-baseline gap-2">
        <span className="text-xs text-muted-ink">from</span>
        <span className="font-serif text-2xl font-bold">
          {formatMoney(price)}
        </span>
        {hasDiscount ? (
          <span className="text-sm text-muted-ink line-through">
            {formatMoney(oldPrice as number)}
          </span>
        ) : null}
        {pct ? (
          <span
            aria-label={`${pct}% off`}
            className="rounded bg-gold/15 px-1.5 py-0.5 text-xs font-semibold text-gold-dark"
          >
            −{pct}%
          </span>
        ) : null}
      </div>
      {hasDiscount ? (
        <p className="text-xs font-semibold text-gold-dark">
          Save {formatMoney(saved)} per ticket
        </p>
      ) : (
        <p className="text-xs font-medium text-muted-ink">
          Unpublished fare · confirmed by phone
        </p>
      )}
    </div>
  );
}
