export function formatMoney(cents: number, currency = "USD"): string {
  return (cents / 100).toLocaleString("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  });
}

export function formatDateTime(d: Date | string): string {
  const date = typeof d === "string" ? new Date(d) : d;
  return date.toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

const CABINS: Record<number, string> = {
  1: "Economy",
  2: "Premium",
  3: "Business",
  4: "First",
};

export function cabinLabel(cabin?: number | null): string {
  if (!cabin) return "—";
  return CABINS[cabin] ?? `Cabin ${cabin}`;
}
