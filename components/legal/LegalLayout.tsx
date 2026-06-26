export function LegalLayout({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-cream">
      <article className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="font-serif text-3xl font-bold">{title}</h1>
        <p className="mt-2 text-sm text-muted-ink">
          Last updated: June 15, 2026
        </p>
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-ink">
          {children}
        </div>
      </article>
    </div>
  );
}

export function LegalSection({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-2">
      <h2 className="font-serif text-lg font-bold">{heading}</h2>
      {children}
    </section>
  );
}
