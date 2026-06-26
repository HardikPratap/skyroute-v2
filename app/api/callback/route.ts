import { callbackSchema } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";
import { recordLead, getClientIp } from "@/lib/lead-intake";

export const runtime = "nodejs"; // Prisma is not edge-compatible

export async function POST(req: Request) {
  let raw: Record<string, unknown>;
  try {
    raw = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }
  if (!raw || typeof raw !== "object") {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  // Honeypot: silently accept and drop bot submissions.
  if (typeof raw.website === "string" && raw.website.length > 0) {
    return Response.json({ ok: true });
  }

  const ip = getClientIp(req);
  const limit = rateLimit(`callback:${ip ?? "unknown"}`, 5, 60_000);
  if (!limit.ok) {
    return Response.json(
      { error: "rate_limited" },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } }
    );
  }

  const parsed = callbackSchema.safeParse(raw);
  if (!parsed.success) {
    return Response.json(
      { error: "validation", message: parsed.error.issues[0]?.message },
      { status: 400 }
    );
  }

  try {
    const { lead } = await recordLead(parsed.data, req);
    return Response.json({ ok: true, id: lead.id }, { status: 201 });
  } catch (err) {
    console.error("[callback] persist failed:", err);
    return Response.json({ error: "server_error" }, { status: 500 });
  }
}
