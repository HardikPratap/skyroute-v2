export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="h-8 w-56 animate-pulse rounded bg-black/10" />
      <div className="mt-2 h-4 w-80 max-w-full animate-pulse rounded bg-black/5" />
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="overflow-hidden rounded-lg border border-black/10 bg-white"
          >
            {/* image band */}
            <div className="h-24 animate-pulse bg-black/10" />
            <div className="space-y-3 p-4">
              {/* price */}
              <div className="h-6 w-28 animate-pulse rounded bg-black/10" />
              {/* meta run */}
              <div className="h-3 w-40 animate-pulse rounded bg-black/5" />
              {/* button */}
              <div className="h-9 w-full animate-pulse rounded-md bg-black/10" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
