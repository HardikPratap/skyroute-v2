import { Phone } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Pure-CSS ringing phone (white): a handset that wiggles like it's ringing,
 * with an expanding pulse ring. No WASM / CDN (the dotLottie player needs
 * 'wasm-unsafe-eval' + a CDN connect-src that the production CSP blocks, so it
 * never rendered on prod) — this works everywhere.
 */
export function CallRingingIcon({ className }: { className?: string }) {
  return (
    <span
      className={cn("relative inline-flex items-center justify-center", className)}
      aria-hidden
    >
      {/* expanding "ringing" pulse */}
      <span className="absolute inset-0 rounded-full bg-white/25 motion-safe:animate-ping" />
      {/* handset, wiggling like a ringing phone */}
      <Phone className="relative size-5 fill-white text-white motion-safe:animate-[wiggle_1.4s_ease-in-out_infinite] sm:size-3.5" />
    </span>
  );
}
