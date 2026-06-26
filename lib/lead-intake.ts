import { ipAddress } from "@vercel/functions";
import { prisma } from "./prisma";
import { notifyNewLead } from "./notify";
import { CALL_CONSENT_RECORD } from "./consent-text";
import type { Attribution } from "./attribution";

/**
 * Best-effort client IP: Vercel's platform value when present, else proxy
 * headers. NOTE: off-Vercel (or behind a proxy that doesn't set a trusted
 * forwarded header) this is spoofable — used for rate-limit keying and consent
 * evidence on a best-effort basis, not as a security control.
 */
export function getClientIp(req: Request): string | null {
  const platform = ipAddress(req);
  if (platform) return platform;
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  return req.headers.get("x-real-ip");
}

export type RecordLeadInput = {
  name?: string;
  phone: string;
  email?: string;
  fromCode?: string;
  toCode?: string;
  departDate?: string;
  returnDate?: string;
  cabin?: number;
  pax?: number;
  tripType?: string;
  source: string;
  callConsent: true;
  attribution?: Attribution;
};

export async function recordLead(input: RecordLeadInput, req: Request) {
  const attr = input.attribution ?? {};
  // Consent evidence is pinned server-side (never trusted from the client).
  const consentUrl = req.headers.get("referer") ?? undefined;

  // TCPA do-not-call: a suppressed number is still recorded (audit trail) but
  // does NOT trigger operator outreach.
  const suppressed = await prisma.suppression.findUnique({
    where: { phone: input.phone },
    select: { phone: true },
  });

  const lead = await prisma.lead.create({
    data: {
      name: input.name,
      phone: input.phone,
      email: input.email,
      fromCode: input.fromCode,
      toCode: input.toCode,
      departDate: input.departDate,
      returnDate: input.returnDate,
      cabin: input.cabin,
      passengers: input.pax,
      tripType: input.tripType,
      source: input.source,
      callConsent: input.callConsent,
      consentText: CALL_CONSENT_RECORD,
      consentUrl,
      consentAt: new Date(),
      consentIp: getClientIp(req),
      consentUserAgent: req.headers.get("user-agent") ?? undefined,
      utmSource: attr.utm_source,
      utmMedium: attr.utm_medium,
      utmCampaign: attr.utm_campaign,
      utmTerm: attr.utm_term,
      utmContent: attr.utm_content,
      gclid: attr.gclid,
      gbraid: attr.gbraid,
      wbraid: attr.wbraid,
      fbclid: attr.fbclid,
      landingPage: attr.landingPage,
      referrer: attr.referrer,
    },
  });

  if (!suppressed) {
    // Awaited but non-throwing (see notify.ts) — never blocks the saved lead.
    await notifyNewLead({
      id: lead.id,
      phone: lead.phone,
      source: lead.source,
      fromCode: lead.fromCode,
      toCode: lead.toCode,
    });
  }

  return { lead, suppressed: Boolean(suppressed) };
}
