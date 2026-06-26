import { BadgeDollarSign, Headset, Award, Luggage } from "lucide-react";

const FEATURES = [
  {
    icon: BadgeDollarSign,
    title: "Price Match Promise",
    text: "Found a better deal? We'll match it!",
  },
  {
    icon: Headset,
    title: "24/7 Customer Support",
    text: "Speak to our travel experts anytime, anywhere.",
  },
  {
    icon: Award,
    title: "ClubMiles Rewards",
    text: "Stack points & airline miles to save.",
  },
  {
    icon: Luggage,
    title: "Easy Cancellations",
    text: "Convenient options online and 24/7 global concierge.",
  },
];

export function TrustConfidence() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      {/* confidence band — static 4-up features (as before) */}
      <div className="rounded-2xl border border-black/10 bg-white p-6 sm:p-8">
        <h2 className="font-sans text-2xl font-bold text-ink sm:text-3xl">
          Book with Confidence. Trusted by 40M+ Travelers
        </h2>
        <div className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <div key={f.title} className="flex gap-3">
              <f.icon className="size-7 shrink-0 text-dark" aria-hidden />
              <div>
                <p className="font-bold text-ink">{f.title}</p>
                <p className="mt-0.5 text-sm text-muted-ink">{f.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
