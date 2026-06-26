import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { DbNotice } from "@/components/admin/DbNotice";
import { formatDateTime } from "@/lib/format";
import { cn } from "@/lib/utils";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const FILTERS = [
  { label: "All", value: "" },
  { label: "New", value: "new" },
  { label: "Contacted", value: "contacted" },
  { label: "Closed", value: "closed" },
];

async function getLeads(status?: string) {
  const where =
    status && ["new", "contacted", "closed"].includes(status)
      ? { status }
      : {};
  try {
    const [leads, suppressedRows, total] = await Promise.all([
      prisma.lead.findMany({
        where,
        orderBy: { createdAt: "desc" },
        take: 100,
      }),
      prisma.suppression.findMany({ select: { phone: true } }),
      prisma.lead.count({ where }),
    ]);
    return {
      leads,
      suppressed: new Set(suppressedRows.map((s) => s.phone)),
      total,
    };
  } catch {
    return { leads: null, suppressed: new Set<string>(), total: 0 };
  }
}

export default async function LeadsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const { leads, suppressed, total } = await getLeads(status);
  const capped = leads !== null && leads.length === 100 && total > 100;

  return (
    <div>
      <h1 className="font-serif text-2xl font-bold">
        Leads
        {leads !== null ? (
          <span className="ml-2 text-base font-normal text-muted-ink">
            ({total})
          </span>
        ) : null}
      </h1>
      {capped ? (
        <p className="mt-1 text-xs text-danger">
          Showing the 100 most recent of {total}. Filter by status to narrow.
        </p>
      ) : null}

      <div className="mt-4 flex gap-2">
        {FILTERS.map((f) => {
          const active = (status ?? "") === f.value;
          return (
            <Link
              key={f.label}
              href={f.value ? `/admin/leads?status=${f.value}` : "/admin/leads"}
              className={cn(
                "rounded-full border px-3 py-1 text-sm",
                active
                  ? "border-gold bg-gold/10 text-ink"
                  : "border-black/10 text-muted-ink hover:text-ink"
              )}
            >
              {f.label}
            </Link>
          );
        })}
      </div>

      {leads === null ? (
        <div className="mt-6">
          <DbNotice />
        </div>
      ) : leads.length === 0 ? (
        <p className="mt-8 text-sm text-muted-ink">No leads yet.</p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-lg border border-black/10 bg-white">
          <table className="w-full text-sm">
            <thead className="border-b border-black/10 text-left text-muted-ink">
              <tr>
                <th className="px-4 py-2 font-medium">Phone</th>
                <th className="px-4 py-2 font-medium">Route</th>
                <th className="px-4 py-2 font-medium">Source</th>
                <th className="px-4 py-2 font-medium">Status</th>
                <th className="px-4 py-2 font-medium">Created</th>
                <th className="px-4 py-2"></th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id} className="border-b border-black/5">
                  <td className="px-4 py-2 font-medium">
                    <a href={`tel:${lead.phone}`} className="hover:text-gold">
                      {lead.phone}
                    </a>
                    {suppressed.has(lead.phone) ? (
                      <span className="ml-2 rounded bg-danger/10 px-1.5 py-0.5 text-[10px] font-semibold text-danger">
                        SUPPRESSED
                      </span>
                    ) : null}
                  </td>
                  <td className="px-4 py-2 text-muted-ink">
                    {lead.fromCode && lead.toCode
                      ? `${lead.fromCode}→${lead.toCode}`
                      : "—"}
                  </td>
                  <td className="px-4 py-2 text-muted-ink">{lead.source}</td>
                  <td className="px-4 py-2">{lead.status}</td>
                  <td className="px-4 py-2 text-muted-ink">
                    {formatDateTime(lead.createdAt)}
                  </td>
                  <td className="px-4 py-2 text-right">
                    <Link
                      href={`/admin/leads/${lead.id}`}
                      className="text-gold hover:underline"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
