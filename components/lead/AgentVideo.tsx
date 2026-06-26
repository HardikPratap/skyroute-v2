"use client";

import { cn } from "@/lib/utils";

/**
 * Small square ambient video for the lead popups (SkyLux-style "talk to an
 * expert" panel). Defaults to the existing hero clip; drop a real agent / call
 * video at public/agent-call.mp4 and pass src="/agent-call.mp4" to swap it.
 * Muted + loop + playsInline so it autoplays everywhere without sound.
 */
export function AgentVideo({
  src = "/hero.mp4",
  className,
}: {
  src?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-square shrink-0 overflow-hidden rounded-xl bg-dark",
        className
      )}
    >
      <video
        src={src}
        muted
        loop
        autoPlay
        playsInline
        preload="metadata"
        className="size-full object-cover"
        aria-hidden
      />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-dark/85 to-transparent px-2 py-1.5">
        <span className="flex items-center gap-1 text-[10px] font-semibold text-cream">
          <span className="size-1.5 animate-pulse rounded-full bg-star" aria-hidden />
          Experts live now
        </span>
      </div>
    </div>
  );
}
