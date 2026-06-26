import { verifyCredentials, createSession } from "@/lib/auth";
import { rateLimit } from "@/lib/rate-limit";
import { getClientIp } from "@/lib/lead-intake";
import { crossOriginBlocked } from "@/lib/http";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (crossOriginBlocked(req)) {
    return Response.json({ error: "forbidden" }, { status: 403 });
  }

  const ip = getClientIp(req);
  const limit = rateLimit(`admin-login:${ip ?? "unknown"}`, 5, 5 * 60_000);
  if (!limit.ok) {
    return Response.json(
      { error: "rate_limited" },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } }
    );
  }

  let body: { email?: unknown; password?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  if (
    !body ||
    typeof body.email !== "string" ||
    typeof body.password !== "string" ||
    body.password.length > 200
  ) {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  const ok = await verifyCredentials(body.email, body.password);
  if (!ok) {
    return Response.json({ error: "invalid_credentials" }, { status: 401 });
  }

  await createSession();
  return Response.json({ ok: true });
}
