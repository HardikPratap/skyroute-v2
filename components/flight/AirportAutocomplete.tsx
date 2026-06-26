"use client";

import { useId, useState, type Ref } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { searchAirports, findAirport, type Airport } from "@/lib/airports";
import { cn } from "@/lib/utils";

export function AirportAutocomplete({
  label,
  value,
  onChange,
  onSelect,
  placeholder,
  required,
  inputRef,
  alignRight,
}: {
  label: string;
  value: string;
  onChange: (code: string) => void;
  onSelect?: (code: string) => void;
  placeholder?: string;
  required?: boolean;
  inputRef?: Ref<HTMLInputElement>;
  alignRight?: boolean;
}) {
  const [query, setQuery] = useState(() => {
    const a = value ? findAirport(value) : undefined;
    return a ? `${a.city} (${a.code})` : "";
  });
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const debounced = useDebounce(query, 200);
  const results = open ? searchAirports(debounced) : [];
  const baseId = useId();
  const inputId = `${baseId}-input`;
  const listId = `${baseId}-list`;
  const optionId = (i: number) => `${baseId}-opt-${i}`;

  function select(a: Airport) {
    onChange(a.code);
    onSelect?.(a.code);
    setQuery(`${a.city} (${a.code})`);
    setOpen(false);
  }

  function commitFromQuery() {
    if (value || !query.trim()) return;
    // a prior selection leaves "City (CODE)" — recover the exact code
    const m = query.match(/\(([A-Za-z]{3})\)\s*$/);
    if (m) {
      const a = findAirport(m[1]);
      if (a) {
        select(a);
        return;
      }
    }
    // otherwise commit ONLY when the query resolves unambiguously
    const matches = searchAirports(query, 2);
    if (matches.length === 1) select(matches[0]);
  }

  return (
    <div className="relative">
      <label htmlFor={inputId} className="text-xs font-medium text-muted-ink">
        {label}
      </label>
      <input
        ref={inputRef}
        id={inputId}
        type="text"
        role="combobox"
        aria-expanded={open && results.length > 0}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={
          open && results[active] ? optionId(active) : undefined
        }
        autoComplete="off"
        required={required}
        placeholder={placeholder}
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
          setActive(0);
          onChange(""); // invalidate until a valid pick is made / committed
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => {
          commitFromQuery();
          setOpen(false);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setOpen(false);
            return;
          }
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setOpen(true);
            setActive((i) => Math.min(i + 1, results.length - 1));
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActive((i) => Math.max(i - 1, 0));
          } else if (e.key === "Home") {
            if (results.length) {
              e.preventDefault();
              setActive(0);
            }
          } else if (e.key === "End") {
            if (results.length) {
              e.preventDefault();
              setActive(results.length - 1);
            }
          } else if (e.key === "Enter" && open) {
            // never let Enter submit the search form from this field;
            // fall back to the LIVE query (results may lag the 200ms debounce)
            e.preventDefault();
            const pick = results[active] ?? searchAirports(query, 1)[0];
            if (pick) select(pick);
          }
        }}
        className="w-full bg-transparent text-base font-medium text-ink outline-none placeholder:text-muted-ink/60 sm:text-sm"
      />
      {open && results.length > 0 ? (
        <ul
          id={listId}
          role="listbox"
          className={cn(
            "absolute z-20 mt-1 max-h-64 w-[min(18rem,calc(100vw-2rem))] animate-in overflow-auto rounded-md border border-black/10 bg-white py-1 shadow-lg fade-in-0 slide-in-from-top-1 duration-fast",
            alignRight ? "right-0" : "left-0"
          )}
        >
          {results.map((a, i) => (
            <li
              key={a.code}
              id={optionId(i)}
              role="option"
              aria-selected={i === active}
              onPointerDown={(e) => {
                e.preventDefault(); // fire before blur closes the list
                select(a);
              }}
              onMouseEnter={() => setActive(i)}
              className={`flex cursor-pointer items-center justify-between gap-3 px-3 py-2 text-sm ${
                i === active ? "bg-cream" : ""
              }`}
            >
              <span>
                <span className="font-medium">{a.city}</span>{" "}
                <span className="text-muted-ink">{a.name}</span>
              </span>
              <span className="font-mono text-xs text-muted-ink">{a.code}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
