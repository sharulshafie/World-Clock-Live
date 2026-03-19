import React from "react";
import { DateTime } from "luxon";
import { ClockConfig } from "@/lib/timezones";
import { CityEntry } from "@/lib/cities";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { TimeFormat } from "@/hooks/use-settings";
import { TimezoneSelector } from "@/components/TimezoneSelector";

interface TimezoneCardProps {
  config: ClockConfig;
  effectiveTime: Date;
  timeFormat: TimeFormat;
  showSeconds: boolean;
  onUpdateClock: (id: string, timezone: string, city: string, country: string) => void;
}

export function TimezoneCard({
  config,
  effectiveTime,
  timeFormat,
  showSeconds,
  onUpdateClock,
}: TimezoneCardProps) {
  const dt = DateTime.fromJSDate(effectiveTime).setZone(config.timezone);
  const localDt = DateTime.fromJSDate(effectiveTime);

  const is12h = timeFormat === "12h";
  const hour = dt.toFormat(is12h ? "hh" : "HH");
  const minute = dt.toFormat("mm");
  const second = dt.toFormat("ss");
  const ampm = is12h ? dt.toFormat("a").toUpperCase() : null;

  const dateStr = dt.toFormat("EEE, MMM dd, yyyy");

  // DST-aware abbreviation via Intl API
  const abbrFormatter = new Intl.DateTimeFormat("en-US", {
    timeZone: config.timezone,
    timeZoneName: "short",
  });
  const abbrParts = abbrFormatter.formatToParts(effectiveTime);
  const abbr = abbrParts.find((p) => p.type === "timeZoneName")?.value || "";

  // Compare calendar dates only (YYYY-MM-DD string comparison)
  const tzDate = dt.toISODate();
  const localDate = localDt.toISODate();
  const dateIsBeforeLocal = !!tzDate && !!localDate && tzDate < localDate;

  const handleSelect = (entry: CityEntry) => {
    onUpdateClock(config.id, entry.timezone, entry.city, entry.country);
  };

  return (
    <div className="rounded-md border-2 border-border bg-card text-card-foreground overflow-hidden">
      <div className="h-[3px] bg-primary" />

      <div className="p-4">
        {/* Card header: location info + selector */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="min-w-0 flex-1">
            {/* Country — small uppercase */}
            <div className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground truncate">
              {config.country}
            </div>
            {/* Selected city — bold */}
            <div className="text-sm font-bold text-foreground mt-0.5 truncate">
              {config.city}
            </div>
          </div>

          <div className="shrink-0 mt-0.5">
            <TimezoneSelector
              timezone={config.timezone}
              city={config.city}
              onSelect={handleSelect}
            />
          </div>
        </div>

        {/* Time display */}
        <div className="font-mono text-3xl sm:text-4xl font-bold tracking-tight text-foreground flex items-baseline select-none gap-0.5">
          <span>{hour}</span>
          <span className="text-primary font-light">:</span>
          <span>{minute}</span>

          {showSeconds && (
            <>
              <span className="text-muted-foreground font-light">:</span>
              <div className="flex text-muted-foreground">
                <span>{second[0]}</span>
                <AnimatePresence mode="popLayout">
                  <motion.span
                    key={second[1]}
                    initial={{ y: -6, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 6, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="inline-block"
                  >
                    {second[1]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </>
          )}

          {ampm && (
            <span className="text-base font-bold text-primary ml-1.5 self-end mb-0.5">
              {ampm}
            </span>
          )}
        </div>

        {/* Footer: abbreviation badge + date */}
        <div className="flex items-center justify-between mt-3">
          <span className="text-[11px] font-bold bg-primary text-primary-foreground px-2 py-0.5 rounded-sm tracking-wide">
            {abbr}
          </span>
          <span
            className={cn(
              "text-xs font-medium",
              dateIsBeforeLocal ? "text-orange-500 font-semibold" : "text-muted-foreground"
            )}
          >
            {dateStr}
          </span>
        </div>
      </div>
    </div>
  );
}
