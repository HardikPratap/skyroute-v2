import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { LogoutButton } from "@/components/admin/LogoutButton";

export default async function AdminDashLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdmin();

  return (
    <div className="flex min-h-full flex-1 flex-col bg-cream">
      <header className="border-b border-black/10 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <div className="flex items-center gap-6">
            <Link href="/admin" className="font-serif text-sm font-bold text-ink">
              Travel Solution · Admin
            </Link>
            <nav className="flex gap-4 text-sm text-muted-ink">
              <Link href="/admin" className="hover:text-ink">
                Dashboard
              </Link>
              <Link href="/admin/leads" className="hover:text-ink">
                Leads
              </Link>
              <Link href="/admin/deals" className="hover:text-ink">
                Deals
              </Link>
              <Link href="/admin/settings" className="hover:text-ink">
                Settings
              </Link>
            </nav>
          </div>
          <LogoutButton />
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        {children}
      </main>
    </div>
  );
}
