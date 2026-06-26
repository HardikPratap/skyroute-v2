export function DbNotice() {
  return (
    <div className="rounded-lg border border-danger/30 bg-danger/5 p-6 text-sm text-ink">
      <p className="font-semibold">Database not connected.</p>
      <p className="mt-1 text-muted-ink">
        Set <code className="rounded bg-black/5 px-1">DATABASE_URL</code> (Neon)
        and run <code className="rounded bg-black/5 px-1">npm run db:migrate</code>{" "}
        to view leads.
      </p>
    </div>
  );
}
