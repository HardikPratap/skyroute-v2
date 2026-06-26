import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    q: "What exactly is Travel Solution, and what type of agency are you?",
    a: "We're an independent travel agency specializing in heavily discounted economy and business class airfare. We negotiate private, unpublished fares and pass the savings to you — booking is completed by phone with a dedicated expert.",
  },
  {
    q: "Are you affiliated with any airline? Do you have a preferred carrier?",
    a: "No. We're independent, which lets us compare fares across many carriers and find the best option for your route and dates rather than pushing one airline.",
  },
  {
    q: "Why should a traveler use an independent agency instead of booking directly?",
    a: "Our negotiated fares are often well below public prices, and a dedicated expert handles routing, seat selection, changes, and support — things a self-serve booking site won't do for you.",
  },
  {
    q: "How do I start a booking?",
    a: "Search your route or leave your number, and a travel expert calls you back with the best available unpublished fare. There's no payment or commitment online — booking is completed by phone.",
  },
  {
    q: "Are the prices you quote guaranteed?",
    a: "Fares shown online are indicative. Your final price is confirmed by your travel expert at the time of booking and is subject to live availability.",
  },
  {
    q: "What payment methods do you accept?",
    a: "Payment is taken securely by your travel agent over the phone at the time of booking (major credit and debit cards). We never collect payment on the website.",
  },
  {
    q: "Can you book flights on any airline?",
    a: "We ticket all major carriers. Tell us where you're flying and your expert will find the best economy or business class option for your route and dates.",
  },
  {
    q: "What happens if my flight is cancelled or delayed by the airline?",
    a: "Your dedicated agent helps you rebook and navigate the airline's policy. Airline rules and fare conditions apply, but you have a real person to call rather than a help-desk queue.",
  },
];

export function FaqAccordion() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <h2 className="text-center font-serif text-3xl font-bold">
        Frequently Asked Questions
      </h2>
      <Accordion multiple={false} className="mt-8 space-y-2">
        {FAQS.map((f, i) => (
          <AccordionItem
            key={f.q}
            value={`faq-${i}`}
            className="w-full rounded-lg border border-black/10 bg-cream/50 px-4"
          >
            <AccordionTrigger className="text-left text-sm font-medium">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="text-sm text-muted-ink">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </section>
  );
}
