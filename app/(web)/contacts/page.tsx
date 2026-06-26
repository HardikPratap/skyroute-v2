import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { site } from "@/lib/site";
import { QuoteForm } from "@/components/lead/QuoteForm";

export const metadata: Metadata = {
  title: "Contact Us — Travel Solution",
  description: "Leave your number and a travel expert will call you back.",
  alternates: { canonical: "/contacts" },
};

export default function ContactsPage() {
  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-xl px-4 py-16">
        <h1 className="font-serif text-3xl font-bold">
          Contact a travel expert
        </h1>
        <p className="mt-2 text-muted-ink">
          Leave your number below and we&apos;ll call you back, or reach us
          directly 24/7.
        </p>

        <a
          href={site.phoneTel}
          className="mt-5 inline-flex items-center gap-2 rounded-md bg-dark px-5 py-3 font-semibold text-cream hover:opacity-90"
        >
          <Phone className="size-4" aria-hidden />
          {site.phone}
        </a>

        <div className="mt-6 rounded-lg border border-black/10 bg-white p-6">
          <p className="font-semibold">Request a call-back</p>
          <p className="mt-1 text-xs text-muted-ink">
            A travel expert will reach out shortly.
          </p>
          <div className="mt-4">
            <QuoteForm />
          </div>
        </div>
      </div>
    </div>
  );
}
