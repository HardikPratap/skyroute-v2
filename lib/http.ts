/**
 * CSRF mitigation for state-changing POSTs. Blocks only when a cross-origin
 * Origin header is present (the browser CSRF vector). Absent Origin (curl,
 * same-origin navigation) is allowed — an attacker cannot make a browser omit it.
 */
export function crossOriginBlocked(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host !== req.headers.get("host");
  } catch {
    return true;
  }
}
