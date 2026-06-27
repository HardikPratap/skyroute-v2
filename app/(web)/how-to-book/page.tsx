import type { Metadata } from "next";
import Link from "next/link";
import { Search, PhoneCall, ListChecks, Plane, MessageCircle } from "lucide-react";
import { ContactLink } from "@/components/lead/ContactLink";

export const metadata: Metadata = {
  title: "How It Works — Travel Solution",
  description:
    "Tell us your trip, an expert calls you back with unpublished economy & business class fares, you pick on the call, and book by phone. Real people, no booking engines.",
  alternates: { canonical: "/how-to-book" },
};

const STEPS = [
  {
    icon: Search,
    title: "Tell us your trip",
    body: "Search a route or request a callback. Share where and roughly when you want to fly — no payment, no obligation.",
  },
  {
    icon: PhoneCall,
    title: "An expert calls you back",
    body: "A US-based travel expert calls within minutes during business hours with hand-picked, unpublished economy & business class fares.",
  },
  {
    icon: ListChecks,
    title: "Pick on the call",
    body: "Compare itineraries with your expert and choose the one that fits. They answer questions and lock in the best available price.",
  },
  {
    icon: Plane,
    title: "Book by phone",
    body: "Confirm and pay securely with your agent over the phone. No online checkout, no booking engines — real people, start to finish.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="bg-cream">
      <section className="mx-auto max-w-5xl px-4 py-14 sm:py-20">
        <div className="text-center">
          <h1 className="font-serif text-3xl font-bold sm:text-4xl">
            How it works
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-muted-ink">
            We&apos;re a call-back travel service for economy &amp; business class.
            You get a
            real expert and unpublished fares — not a self-serve booking engine.
          </p>
        </div>

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              className="relative rounded-lg border border-black/10 bg-white p-6 transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <span className="absolute -top-3 left-6 rounded-full bg-gold px-2.5 py-0.5 text-sm font-bold text-ink">
                {i + 1}
              </span>
              <step.icon className="size-7 text-gold-dark" aria-hidden />
              <h2 className="mt-3 font-serif text-lg font-bold">{step.title}</h2>
              <p className="mt-2 text-sm text-muted-ink">{step.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ContactLink className="inline-flex items-center justify-center gap-2 rounded-md bg-dark px-6 py-3 font-bold text-cream transition hover:opacity-90">
            <MessageCircle className="size-4" aria-hidden />
            Contact Us
          </ContactLink>
          <Link
            href="/offers"
            className="inline-flex items-center justify-center rounded-md px-6 py-3 font-bold text-ink ring-1 ring-black/15 transition hover:bg-white"
          >
            Browse offers
          </Link>
        </div>
      </section>
    </div>
  );
}
