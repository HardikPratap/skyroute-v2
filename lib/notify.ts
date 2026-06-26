// New-lead notification. Awaited by the route AFTER the DB insert, but never
// throws — a failed notify must not fail (or roll back) the lead write. The DB
// is the source of truth; /admin/leads is the fallback. Graceful: with no
// channel configured it logs to the server console.

export type LeadNotice = {
  id: string;
  phone: string;
  source: string;
  fromCode?: string | null;
  toCode?: string | null;
};

export async function notifyNewLead(notice: LeadNotice): Promise<void> {
  const route =
    notice.fromCode && notice.toCode
      ? ` (${notice.fromCode}→${notice.toCode})`
      : "";
  const text = `New lead${route}: ${notice.phone} · via ${notice.source} · id ${notice.id}`;

  try {
    const slack = process.env.SLACK_WEBHOOK_URL;
    if (slack) {
      await fetch(slack, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      return;
    }

    // No channel configured -> the lead still lands in /admin (source of truth).
    // No PII in logs: the phone lives only in the Slack body above.
    console.log(
      `[notify] new lead ${notice.id} via ${notice.source} (no channel configured)`
    );
  } catch (err) {
    console.error("[notify] failed (lead still saved):", err);
  }
}
