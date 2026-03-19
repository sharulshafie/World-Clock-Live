import React, { useState, useEffect, useRef, useCallback } from "react";
import { DateTime } from "luxon";
import { Search, X } from "lucide-react";
import { searchCities, CityEntry } from "@/lib/cities";
import { cn } from "@/lib/utils";

interface TimezoneSelectorProps {
  timezone: string;
  city: string;
  onSelect: (entry: CityEntry) => void;
}

export function TimezoneSelector({ timezone, city, onSelect }: TimezoneSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<CityEntry[]>([]);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>();

  // Debounced search — runs on every keystroke
  useEffect(() => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setResults(searchCities(query, 8));
      setFocusedIndex(-1);
    }, 200);
    return () => clearTimeout(debounceRef.current);
  }, [query]);

  // Click-outside closes dropdown
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [isOpen]);

  const open = useCallback(() => {
    setIsOpen(true);
    setQuery("");
    setResults([]);
    setFocusedIndex(-1);
    setTimeout(() => inputRef.current?.focus(), 20);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setQuery("");
    setFocusedIndex(-1);
  }, []);

  const select = useCallback(
    (entry: CityEntry) => {
      onSelect(entry);
      close();
    },
    [onSelect, close]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      close();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setFocusedIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setFocusedIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      const target = focusedIndex >= 0 ? results[focusedIndex] : results[0];
      if (target) select(target);
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={open}
        className="flex items-center gap-1 text-[10px] font-semibold bg-muted border-2 border-border text-muted-foreground rounded-sm px-2 py-1 cursor-pointer hover:border-primary hover:text-primary transition-colors"
        aria-label={`Change timezone (currently ${city})`}
        title="Change city / timezone"
      >
        <Search className="w-2.5 h-2.5 shrink-0" />
        <span>Change</span>
      </button>
    );
  }

  return (
    <div ref={containerRef} className="relative">
      {/* Search input */}
      <div className="flex items-center gap-0 border-2 border-primary bg-muted rounded-sm overflow-hidden">
        <Search className="w-3 h-3 text-primary ml-2 shrink-0" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search city…"
          className="text-[11px] font-medium bg-transparent text-foreground px-2 py-1 w-28 focus:outline-none placeholder:text-muted-foreground"
        />
        <button
          onClick={close}
          className="px-1.5 py-1 text-muted-foreground hover:text-foreground transition-colors shrink-0"
          aria-label="Close search"
        >
          <X className="w-3 h-3" />
        </button>
      </div>

      {/* Results dropdown */}
      {results.length > 0 && (
        <div className="absolute right-0 top-full mt-1 z-50 w-80 border-2 border-border bg-card overflow-hidden rounded-sm">
          {results.map((entry, i) => {
            const timeStr = DateTime.now().setZone(entry.timezone).toFormat("HH:mm");
            const isFocused = i === focusedIndex;

            return (
              <button
                key={`${entry.city}-${entry.timezone}`}
                onMouseDown={(e) => {
                  e.preventDefault();
                  select(entry);
                }}
                onMouseEnter={() => setFocusedIndex(i)}
                className={cn(
                  "w-full flex items-center justify-between px-3 py-2 text-left transition-colors border-b border-border last:border-b-0",
                  isFocused
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-primary hover:text-primary-foreground"
                )}
              >
                <div className="flex flex-col min-w-0 flex-1">
                  <span className="text-[12px] font-bold truncate">
                    {entry.city}, {entry.country}
                  </span>
                  <span
                    className={cn(
                      "text-[10px] font-mono truncate",
                      isFocused ? "text-primary-foreground/70" : "text-muted-foreground"
                    )}
                  >
                    {entry.timezone}
                  </span>
                </div>
                <span className="font-mono text-[13px] font-bold ml-3 shrink-0 tabular-nums">
                  {timeStr}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* No results */}
      {query.trim().length >= 2 && results.length === 0 && (
        <div className="absolute right-0 top-full mt-1 z-50 w-80 border-2 border-border bg-card px-3 py-3 rounded-sm">
          <span className="text-[11px] text-muted-foreground font-medium">
            No cities found for "{query}"
          </span>
        </div>
      )}
    </div>
  );
}
