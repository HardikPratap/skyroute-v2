"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

const WD = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const MONTHS_SHORT = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function iso(y: number, m: number, d: number): string {
  return `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}
function todayIso(): string {
  const t = new Date();
  return iso(t.getFullYear(), t.getMonth(), t.getDate());
}
function fmt(s?: string): string {
  if (!s) return "";
  const [y, m, d] = s.split("-").map(Number);
  return `${MONTHS_SHORT[m - 1]} ${d}, ${y}`;
}
function shift(v: { y: number; m: number }, delta: number) {
  const total = v.y * 12 + v.m + delta;
  return { y: Math.floor(total / 12), m: ((total % 12) + 12) % 12 };
}
function monthGrid(y: number, m: number): (number | null)[] {
  const startWd = new Date(y, m, 1).getDay();
  const days = new Date(y, m + 1, 0).getDate();
  const cells: (number | null)[] = Array.from({ length: startWd }, () => null);
  for (let d = 1; d <= days; d++) cells.push(d);
  while (cells.length % 7) cells.push(null);
  return cells;
}

function Month({
  y,
  m,
  depart,
  ret,
  hovered,
  today,
  onPick,
  onHover,
}: {
  y: number;
  m: number;
  depart: string;
  ret: string;
  hovered: string | null;
  today: string;
  onPick: (d: string) => void;
  onHover: (d: string | null) => void;
}) {
  // when a start is picked but no end yet, hovering previews the tentative range
  const previewing = !!depart && !ret && !!hovered && hovered > depart;
  return (
    <div>
      <p className="text-center text-xs font-semibold tracking-wide uppercase sm:text-sm">
        {MONTHS[m]} {y}
      </p>
      <div className="mt-2 grid grid-cols-7 gap-y-0.5 text-center text-xs">
        {WD.map((w) => (
          <div key={w} className="py-1 font-medium text-muted-ink">
            {w}
          </div>
        ))}
        {monthGrid(y, m).map((d, i) => {
          if (d === null) return <div key={i} />;
          const di = iso(y, m, d);
          const past = di < today;
          const isEnd = di === depart || di === ret;
          const committed = !!depart && !!ret && di > depart && di < ret;
          const preview = previewing && di > depart && di < (hovered as string);
          const inRange = committed || preview;
          const isHoverEnd = previewing && di === hovered;
          return (
            <button
              key={i}
              type="button"
              disabled={past}
              onClick={() => onPick(di)}
              onMouseEnter={() => !past && onHover(di)}
              aria-pressed={isEnd}
              className={cn(
                "h-8 text-xs transition-colors duration-fast sm:h-9 sm:text-sm",
                // contiguous range fill: square the inner edges, round the ends
                inRange && "bg-gold/20",
                di === depart && (ret || previewing) && "rounded-l-md",
                (di === ret || isHoverEnd) && "rounded-r-md",
                !inRange && "rounded-md",
                past && "cursor-not-allowed text-muted-ink/30",
                isEnd && "bg-gold-dark font-bold text-white",
                isHoverEnd && !isEnd && "bg-gold/40 font-semibold text-ink",
                !past && !isEnd && !isHoverEnd && !inRange && "hover:bg-cream"
              )}
            >
              {d}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function FieldButton({
  label,
  value,
  placeholder,
  active,
  disabled,
  onClick,
}: {
  label: string;
  value: string;
  placeholder: string;
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "flex w-full min-w-0 flex-col rounded-md border bg-white px-2.5 py-1.5 text-left sm:px-3 sm:py-2",
        active ? "border-gold-dark ring-1 ring-gold-dark/30" : "border-input",
        disabled && "opacity-40"
      )}
    >
      <span className="text-xs font-medium text-muted-ink">{label}</span>
      <span className="flex min-w-0 items-center gap-1.5 text-sm font-medium text-ink">
        <Calendar className="size-3.5 shrink-0 text-muted-ink" aria-hidden />
        {value ? (
          <span className="truncate">{value}</span>
        ) : (
          <span className="truncate text-muted-ink/60">{placeholder}</span>
        )}
      </span>
    </button>
  );
}

export function DateRangePicker({
  trip,
  depart,
  ret,
  onChange,
}: {
  trip: string;
  depart: string;
  ret: string;
  onChange: (v: { depart: string; ret: string }) => void;
}) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const t = new Date();
  const [view, setView] = useState({ y: t.getFullYear(), m: t.getMonth() });
  const ref = useRef<HTMLDivElement>(null);
  const today = todayIso();
  const round = trip === "round";

  useEffect(() => {
    if (!open) return;
    function onDoc(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  function pick(d: string) {
    if (d < today) return;
    setHovered(null);
    if (!round) {
      onChange({ depart: d, ret: "" });
      setOpen(false);
      return;
    }
    if (!depart || (depart && ret)) {
      onChange({ depart: d, ret: "" }); // start a new range
    } else if (d >= depart) {
      onChange({ depart, ret: d }); // complete it
      setOpen(false);
    } else {
      onChange({ depart: d, ret: "" }); // earlier than start -> restart
    }
  }

  const right = shift(view, 1);

  return (
    <div ref={ref} className="relative grid grid-cols-2 gap-2 sm:gap-3">
      <FieldButton
        label="Departure"
        value={fmt(depart)}
        placeholder="Add date"
        active={open}
        onClick={() => setOpen(true)}
      />
      <FieldButton
        label={round ? "Return" : "One-way"}
        value={round ? fmt(ret) : "—"}
        placeholder={round ? "Add date" : ""}
        active={open && round}
        disabled={!round}
        onClick={() => round && setOpen(true)}
      />

      {open ? (
        <div className="absolute top-full right-0 z-40 mt-2 w-[min(40rem,calc(100vw-2rem))] origin-top animate-in rounded-xl border border-black/10 bg-white p-3 shadow-2xl fade-in-0 zoom-in-95 slide-in-from-top-1 duration-fast ease-standard sm:left-0 sm:right-auto sm:p-4">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setView((v) => shift(v, -1))}
              disabled={view.y === t.getFullYear() && view.m === t.getMonth()}
              aria-label="Previous month"
              className="rounded-md p-1 hover:bg-cream disabled:opacity-30"
            >
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <p className="text-sm font-medium text-muted-ink">
              {round
                ? "Select departure, then return"
                : "Select your departure date"}
            </p>
            <button
              type="button"
              onClick={() => setView((v) => shift(v, 1))}
              aria-label="Next month"
              className="rounded-md p-1 hover:bg-cream"
            >
              <ChevronRight className="size-5" aria-hidden />
            </button>
          </div>
          <div
            className="mt-3 grid gap-4 sm:grid-cols-2 sm:gap-6"
            onMouseLeave={() => setHovered(null)}
          >
            <Month
              {...{ y: view.y, m: view.m, depart, ret, hovered, today, onPick: pick, onHover: setHovered }}
            />
            <Month
              {...{ y: right.y, m: right.m, depart, ret, hovered, today, onPick: pick, onHover: setHovered }}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
