"use client";

import { cn } from "@/lib/utils";
import { useContactLink } from "./contact-context";

/**
 * "Contact Us" CTA. Opens the admin-configured messaging link (Messenger /
 * Instagram DM / WhatsApp) in a new tab. Style is fully controlled by className,
 * so it drops into any call-to-action slot across the site.
 */
export function ContactLink({
  className,
  children,
  "aria-label": ariaLabel,
}: {
  className?: string;
  children: React.ReactNode;
  "aria-label"?: string;
}) {
  const href = useContactLink();
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={cn("transition active:translate-y-px", className)}
    >
      {children}
    </a>
  );
}
