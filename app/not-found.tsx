import Link from "next/link";
import { site } from "@/lib/site";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-1 flex-col items-center justify-center bg-cream px-6 text-center">
      <p className="text-sm font-semibold tracking-widest text-gold uppercase">
        404
      </p>
      <h1 className="mt-2 font-serif text-3xl font-bold">Page not found</h1>
      <p className="mt-2 text-muted-ink">
        The page you&apos;re looking for doesn&apos;t exist.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-md bg-gold px-5 py-2.5 font-semibold text-ink hover:bg-gold-dark"
      >
        Back to home
      </Link>
      <p className="mt-4 text-sm text-muted-ink">
        Or call a travel expert:{" "}
        <a href={site.phoneTel} className="font-semibold text-danger hover:underline">
          {site.phone}
        </a>
      </p>
    </main>
  );
}
