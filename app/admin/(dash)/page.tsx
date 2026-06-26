import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { DbNotice } from "@/components/admin/DbNotice";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function getStats() {
  try {
    const [total, fresh, contacted, closed, suppressed] = await Promise.all([
      prisma.lead.count(),
      prisma.lead.count({ where: { status: "new" } }),
      prisma.lead.count({ where: { status: "contacted" } }),
      prisma.lead.count({ where: { status: "closed" } }),
      prisma.suppression.count(),
    ]);
    return { stats: { total, fresh, contacted, closed, suppressed } };
  } catch {
    return { stats: null };
  }
}

export default async function AdminDashboard() {
  const { stats } = await getStats();
  if (!stats) return <DbNotice />;

  const cards = [
    { label: "New", value: stats.fresh, href: "/admin/leads?status=new" },
    { label: "Contacted", value: stats.contacted, href: "/admin/leads?status=contacted" },
    { label: "Closed", value: stats.closed, href: "/admin/leads?status=closed" },
    { label: "Total leads", value: stats.total, href: "/admin/leads" },
    { label: "Suppressed", value: stats.suppressed, href: "/admin/leads" },
  ];

  return (
    <div>
      <h1 className="font-serif text-2xl font-bold">Dashboard</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {cards.map((c) => (
          <Link
            key={c.label}
            href={c.href}
            className="rounded-lg border border-black/10 bg-white p-4 transition hover:border-gold"
          >
            <p className="text-3xl font-bold">{c.value}</p>
            <p className="mt-1 text-sm text-muted-ink">{c.label}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
