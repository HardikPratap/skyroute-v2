import { destroySession } from "@/lib/auth";
import { crossOriginBlocked } from "@/lib/http";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (crossOriginBlocked(req)) {
    return Response.json({ error: "forbidden" }, { status: 403 });
  }
  await destroySession();
  return Response.json({ ok: true });
}
