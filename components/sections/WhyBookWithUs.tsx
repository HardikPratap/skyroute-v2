"use client";

import { useRef, useState } from "react";
import { ShieldCheck, Lock, Eye, Headset } from "lucide-react";
import { cn } from "@/lib/utils";

const ITEMS = [
  {
    icon: ShieldCheck,
    title: "Trustworthy",
    text: "Backed by years of premium-travel expertise.",
  },
  {
    icon: Lock,
    title: "Safety",
    text: "Your details handled securely — never sold.",
  },
  {
    icon: Eye,
    title: "Transparency",
    text: "Clear pricing with no hidden fees.",
  },
  {
    icon: Headset,
    title: "Dedicated support",
    text: "Real travel experts, available 24/7.",
  },
];

export function WhyBookWithUs() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function onScroll() {
    const el = trackRef.current;
    if (!el) return;
    const i = Math.round(el.scrollLeft / el.clientWidth);
    setActive(Math.min(ITEMS.length - 1, Math.max(0, i)));
  }

  function goTo(i: number) {
    const child = trackRef.current?.children[i] as HTMLElement | undefined;
    child?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-center font-serif text-3xl font-bold">
        Why Book with Us
      </h2>

      {/* one card per view — swipe through */}
      <div
        ref={trackRef}
        onScroll={onScroll}
        className="mt-8 flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {ITEMS.map((item) => (
          <div key={item.title} className="w-full shrink-0 snap-center px-1">
            <div className="mx-auto max-w-sm rounded-lg border border-black/10 bg-white p-8 text-center">
              <item.icon className="mx-auto size-10 text-gold" aria-hidden />
              <h3 className="mt-4 font-serif text-xl font-bold">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-ink">{item.text}</p>
            </div>
          </div>
        ))}
      </div>

      {/* pagination dots */}
      <div className="mt-6 flex justify-center gap-2">
        {ITEMS.map((item, i) => (
          <button
            key={item.title}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Show ${item.title}`}
            aria-current={i === active}
            className={cn(
              "size-2.5 rounded-full transition-colors",
              i === active ? "bg-gold-dark" : "bg-black/20"
            )}
          />
        ))}
      </div>
    </section>
  );
}
