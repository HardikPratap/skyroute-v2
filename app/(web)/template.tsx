"use client";

// Re-mounts per navigation (unlike layout.tsx), so this subtle fade replays on
// every route change. Opacity + 1px only -> no layout shift; reduced-motion off.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div className="animate-in fade-in-0 slide-in-from-bottom-1 duration-slow ease-emphasized motion-reduce:animate-none">
      {children}
    </div>
  );
}
