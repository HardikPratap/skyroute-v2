import Link from "next/link";

export function PagePlaceholder({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <section className="mx-auto max-w-3xl px-6 py-20 text-center">
      <h1 className="font-serif text-3xl font-bold sm:text-4xl">{title}</h1>
      {description ? (
        <p className="mt-4 text-muted-ink">{description}</p>
      ) : null}
      <p className="mt-8 text-sm text-muted-ink">
        This page is on the way. In the meantime, our experts can help by phone.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/contacts"
          className="rounded-md bg-gold px-5 py-2.5 font-semibold text-ink hover:bg-gold-dark"
        >
          Get a free quote
        </Link>
        <Link
          href="/"
          className="rounded-md px-5 py-2.5 font-semibold text-ink ring-1 ring-black/15 hover:bg-cream"
        >
          Back home
        </Link>
      </div>
    </section>
  );
}
