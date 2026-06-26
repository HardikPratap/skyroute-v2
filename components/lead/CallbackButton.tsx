"use client";

import { PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useCallbackModal } from "./callback-context";

export function CallbackButton({
  className,
  children = "Free Call Back",
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  const { open } = useCallbackModal();
  return (
    <Button
      type="button"
      onClick={() => open("callback_modal")}
      className={cn("bg-dark text-cream hover:bg-dark hover:opacity-90", className)}
    >
      <PhoneCall className="size-4" aria-hidden />
      {children}
    </Button>
  );
}
