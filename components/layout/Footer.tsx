import Link from "next/link";
import { Phone } from "lucide-react";
import { site, footerColumns, legalLinks } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-dark text-cream/80">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-serif text-lg font-bold text-cream">{site.name}</p>
          <p className="mt-2 text-sm">{site.tagline}</p>
          <a
            href={site.phoneTel}
            className="mt-4 inline-flex items-center gap-2 font-semibold text-gold hover:underline"
          >
            <Phone className="size-4" aria-hidden />
            {site.phone}
          </a>
        </div>

        {footerColumns.map((col) => (
          <div key={col.title}>
            <p className="text-sm font-semibold tracking-wide text-cream uppercase">
              {col.title}
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors duration-fast hover:text-gold">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <p className="text-sm font-semibold tracking-wide text-cream uppercase">
            Legal
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors duration-fast hover:text-gold">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-4 text-xs text-cream/60">
          © {year} {site.name}. Fares are indicative and confirmed by phone. Not
          affiliated with any airline.
        </div>
      </div>
    </footer>
  );
}
