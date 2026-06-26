import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { DbNotice } from "@/components/admin/DbNotice";
import { Button } from "@/components/ui/button";
import { formatDateTime, cabinLabel } from "@/lib/format";
import {
  updateLeadStatusAction,
  toggleSuppressionAction,
} from "@/lib/admin-actions";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function getLead(id: string) {
  try {
    const lead = await prisma.lead.findUnique({ where: { id } });
    if (!lead) return { lead: null, suppressed: false, dbError: false };
    const sup = await prisma.suppression.findUnique({
      where: { phone: lead.phone },
    });
    return { lead, suppressed: Boolean(sup), dbError: false };
  } catch {
    return { lead: null, suppressed: false, dbError: true };
  }
}

function Field({
  label,
  value,
}: {
  label: string;
  value?: React.ReactNode;
}) {
  return (
    <div>
      <dt className="text-xs text-muted-ink">{label}</dt>
      <dd className="text-sm break-words">{value || "—"}</dd>
    </div>
  );
}

export default async function LeadDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { lead, suppressed, dbError } = await getLead(id);
  if (dbError) return <DbNotice />;
  if (!lead) notFound();

  const attribution: [string, string | null][] = [
    ["UTM source", lead.utmSource],
    ["UTM medium", lead.utmMedium],
    ["UTM campaign", lead.utmCampaign],
    ["UTM term", lead.utmTerm],
    ["UTM content", lead.utmContent],
    ["gclid", lead.gclid],
    ["gbraid", lead.gbraid],
    ["wbraid", lead.wbraid],
    ["fbclid", lead.fbclid],
    ["Landing page", lead.landingPage],
    ["Referrer", lead.referrer],
  ];
  const attr = attribution.filter(([, v]) => Boolean(v));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link href="/admin/leads" className="text-sm text-gold hover:underline">
          ← Back to leads
        </Link>
        <span className="rounded-full bg-black/5 px-3 py-1 text-xs">
          {lead.status}
        </span>
      </div>

      <div className="rounded-lg border border-black/10 bg-white p-6">
        <h1 className="flex items-center gap-3 font-serif text-2xl font-bold">
          <a href={`tel:${lead.phone}`} className="hover:text-gold">
            {lead.phone}
          </a>
          {suppressed ? (
            <span className="rounded bg-danger/10 px-2 py-0.5 text-xs font-semibold text-danger">
              SUPPRESSED
            </span>
          ) : null}
        </h1>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Field label="Name" value={lead.name} />
          <Field label="Email" value={lead.email} />
          <Field
            label="Route"
            value={
              lead.fromCode && lead.toCode
                ? `${lead.fromCode} → ${lead.toCode}`
                : null
            }
          />
          <Field
            label="Dates"
            value={[lead.departDate, lead.returnDate].filter(Boolean).join(" – ")}
          />
          <Field label="Cabin" value={cabinLabel(lead.cabin)} />
          <Field label="Passengers" value={lead.passengers} />
          <Field label="Trip type" value={lead.tripType} />
          <Field label="Source" value={lead.source} />
          <Field label="Created" value={formatDateTime(lead.createdAt)} />
        </dl>
      </div>

      <div className="flex flex-wrap gap-4">
        <form
          action={updateLeadStatusAction}
          className="flex items-end gap-2 rounded-lg border border-black/10 bg-white p-4"
        >
          <input type="hidden" name="id" value={lead.id} />
          <div>
            <label className="text-xs text-muted-ink">Status</label>
            <select
              name="status"
              defaultValue={lead.status}
              className="block rounded-md border border-input px-2 py-1.5 text-sm"
            >
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="closed">Closed</option>
            </select>
          </div>
          <Button type="submit" size="sm">
            Save
          </Button>
        </form>

        <form
          action={toggleSuppressionAction}
          className="flex items-end rounded-lg border border-black/10 bg-white p-4"
        >
          <input type="hidden" name="id" value={lead.id} />
          <input type="hidden" name="phone" value={lead.phone} />
          <input type="hidden" name="suppress" value={(!suppressed).toString()} />
          <Button
            type="submit"
            variant="outline"
            size="sm"
            className={suppressed ? "" : "text-danger"}
          >
            {suppressed ? "Remove suppression" : "Suppress (do not call)"}
          </Button>
        </form>
      </div>

      <div className="rounded-lg border border-black/10 bg-white p-6">
        <h2 className="font-semibold">Consent evidence (TCPA)</h2>
        <dl className="mt-3 grid gap-4 sm:grid-cols-2">
          <Field label="Call consent" value={lead.callConsent ? "Yes" : "No"} />
          <Field
            label="Consent at"
            value={lead.consentAt ? formatDateTime(lead.consentAt) : null}
          />
          <Field label="IP address" value={lead.consentIp} />
          <Field label="User agent" value={lead.consentUserAgent} />
          <Field label="Consent URL" value={lead.consentUrl} />
          <Field label="Consent text" value={lead.consentText} />
        </dl>
      </div>

      {attr.length > 0 ? (
        <div className="rounded-lg border border-black/10 bg-white p-6">
          <h2 className="font-semibold">Attribution</h2>
          <dl className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {attr.map(([label, value]) => (
              <Field key={label} label={label} value={value} />
            ))}
          </dl>
        </div>
      ) : null}
    </div>
  );
}
