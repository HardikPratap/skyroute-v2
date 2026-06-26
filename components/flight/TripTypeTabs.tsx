"use client";

import { cn } from "@/lib/utils";

const TRIPS = [
  { value: "round", label: "Round-Trip" },
  { value: "oneway", label: "One-Way" },
] as const;

export function TripTypeTabs({
  value,
  onChange,
  onDark,
}: {
  value: string;
  onChange: (v: string) => void;
  onDark?: boolean;
}) {
  return (
    <div className="flex gap-4 text-sm font-medium">
      {TRIPS.map((t) => (
        <button
          key={t.value}
          type="button"
          aria-pressed={value === t.value}
          onClick={() => onChange(t.value)}
          className={cn(
            "pb-1 transition-colors",
            value === t.value
              ? onDark
                ? "border-b-2 border-gold text-cream"
                : "border-b-2 border-gold text-ink"
              : onDark
                ? "text-cream/70 hover:text-cream"
                : "text-muted-ink hover:text-ink"
          )}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
