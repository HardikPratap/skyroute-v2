// Zero-dependency phone helper — safe to import into client components
// (keeps zod out of the client bundle).

/** Normalize loose US input to E.164, or null if not a valid US number. */
export function normalizeUsPhone(input: string): string | null {
  let d = input.replace(/\D/g, "");
  if (d.length === 11 && d.startsWith("1")) d = d.slice(1);
  if (d.length !== 10) return null;
  // NANP: area-code and exchange first digit must be 2-9
  if (/[01]/.test(d[0]) || /[01]/.test(d[3])) return null;
  // reject N11 service codes as the exchange (e.g. 411, 911)
  if (d[4] === "1" && d[5] === "1") return null;
  return `+1${d}`;
}
