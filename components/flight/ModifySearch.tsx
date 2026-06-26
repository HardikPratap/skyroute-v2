"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { SearchWidget, type SearchPrefill } from "./SearchWidget";

/**
 * "Modify" control on the results page: opens the prefilled search form in a
 * dialog (mobile-friendly — full-width sheet on phones, centered panel on
 * desktop). Submitting the form (or closing) dismisses it. No navigation back
 * to the home page.
 */
export function ModifySearch({ prefill }: { prefill: SearchPrefill }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        className="flex items-center gap-1 font-semibold text-gold-dark underline underline-offset-2 hover:text-ink"
      >
        Modify
        <ChevronDown
          className={cn("size-4 transition-transform", open && "rotate-180")}
          aria-hidden
        />
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto">
          <DialogTitle className="font-serif text-xl font-bold">
            Modify your search
          </DialogTitle>
          <DialogDescription className="sr-only">
            Update your route, dates, cabin or passengers and search again.
          </DialogDescription>
          <div className="mt-3">
            <SearchWidget prefill={prefill} onDone={() => setOpen(false)} />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
