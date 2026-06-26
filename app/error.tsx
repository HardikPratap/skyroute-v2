"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // TODO(phase-7): report to Sentry. For now, surface it in server/client logs.
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-1 flex-col items-center justify-center bg-cream px-6 text-center">
      <p className="text-sm font-semibold tracking-widest text-danger uppercase">
        Error
      </p>
      <h1 className="mt-2 font-serif text-3xl font-bold">
        Something went wrong
      </h1>
      <p className="mt-2 text-muted-ink">
        Please try again, or call us and we&apos;ll help.
      </p>
      <div className="mt-6 flex gap-3">
        <Button type="button" onClick={reset}>
          Try again
        </Button>
        <Link
          href="/"
          className="inline-flex items-center rounded-md border border-black/15 px-5 py-2 font-semibold hover:bg-white"
        >
          Home
        </Link>
      </div>
    </main>
  );
}
