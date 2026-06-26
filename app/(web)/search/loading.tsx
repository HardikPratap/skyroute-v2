export default function Loading() {
  return (
    <div className="bg-cream">
      {/* summary bar */}
      <div className="border-b border-black/10 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-3">
          <div className="h-4 w-72 max-w-full animate-pulse rounded bg-black/10" />
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 lg:grid-cols-[1fr_24rem]">
        {/* left card */}
        <div className="rounded-lg border border-black/10 bg-white p-6 sm:p-8">
          <div className="mx-auto h-4 w-64 max-w-full animate-pulse rounded bg-black/5" />
          <div className="mt-5 grid grid-cols-4 gap-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[4/3] animate-pulse rounded-md bg-black/10"
              />
            ))}
          </div>
          <div className="mx-auto mt-6 h-8 w-72 max-w-full animate-pulse rounded bg-black/10" />
          <div className="mx-auto mt-5 h-6 w-56 max-w-full animate-pulse rounded bg-black/10" />
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <div className="h-12 w-48 animate-pulse rounded-md bg-black/10" />
            <div className="h-12 w-48 animate-pulse rounded-md bg-black/5" />
          </div>
        </div>

        {/* right card */}
        <div className="rounded-lg border border-black/10 bg-white p-5">
          <div className="h-20 animate-pulse rounded-lg bg-black/10" />
          <div className="mt-4 space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-10 w-full animate-pulse rounded-md bg-black/5"
              />
            ))}
            <div className="h-11 w-full animate-pulse rounded-md bg-black/10" />
          </div>
        </div>
      </div>
    </div>
  );
}
