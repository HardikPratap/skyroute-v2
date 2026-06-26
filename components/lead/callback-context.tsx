"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import dynamic from "next/dynamic";

// Code-split the modal (and its qrcode.react dep) out of every page's initial
// bundle — it only loads the first time someone opens the callback card.
const CallbackModal = dynamic(
  () => import("./CallbackModal").then((m) => m.CallbackModal),
  { ssr: false }
);

export type CallbackSource =
  | "callback_modal"
  | "floating_button"
  | "header_phone"
  | "how_it_works";

type CallbackContextValue = {
  isOpen: boolean;
  open: (source?: CallbackSource) => void;
  close: () => void;
};

const CallbackContext = createContext<CallbackContextValue | null>(null);

export function CallbackProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [source, setSource] = useState<CallbackSource>("callback_modal");

  const open = useCallback((s: CallbackSource = "callback_modal") => {
    setSource(s);
    setHasOpened(true);
    setIsOpen(true);
  }, []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ isOpen, open, close }),
    [isOpen, open, close]
  );

  return (
    <CallbackContext.Provider value={value}>
      {children}
      {/* mounted only after the first open, so the chunk never loads otherwise */}
      {hasOpened ? (
        <CallbackModal open={isOpen} onOpenChange={setIsOpen} source={source} />
      ) : null}
    </CallbackContext.Provider>
  );
}

export function useCallbackModal() {
  const ctx = useContext(CallbackContext);
  if (!ctx) {
    throw new Error("useCallbackModal must be used within a CallbackProvider");
  }
  return ctx;
}
