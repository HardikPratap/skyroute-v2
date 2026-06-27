"use client";

import { createContext, useContext } from "react";
import { DEFAULT_CONTACT_URL } from "@/lib/settings";

// Holds the admin-editable "Contact Us" link (Messenger / Instagram DM /
// WhatsApp), fetched server-side in the web layout and provided to the client
// CTA components below. Falls back to the default when used outside a provider.
const ContactContext = createContext<string>(DEFAULT_CONTACT_URL);

export function ContactProvider({
  url,
  children,
}: {
  url: string;
  children: React.ReactNode;
}) {
  return (
    <ContactContext.Provider value={url}>{children}</ContactContext.Provider>
  );
}

export function useContactLink(): string {
  return useContext(ContactContext);
}
