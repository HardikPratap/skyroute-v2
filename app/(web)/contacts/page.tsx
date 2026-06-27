import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { QuoteForm } from "@/components/lead/QuoteForm";
import { getContactLink } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Contact Us — Travel Solution",
  description: "Message a travel expert or leave your details for a callback.",
  alternates: { canonical: "/contacts" },
};

export default async function ContactsPage() {
  const contactUrl = await getContactLink();
  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-xl px-4 py-16">
        <h1 className="font-serif text-3xl font-bold">
          Contact a travel expert
        </h1>
        <p className="mt-2 text-muted-ink">
          Message us directly 24/7, or leave your details below and we&apos;ll
          reach out.
        </p>

        <a
          href={contactUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 rounded-md bg-dark px-5 py-3 font-semibold text-cream hover:opacity-90"
        >
          <MessageCircle className="size-4" aria-hidden />
          Contact Us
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
