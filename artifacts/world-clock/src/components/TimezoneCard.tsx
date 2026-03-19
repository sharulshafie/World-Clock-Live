import React from "react";
import { DateTime } from "luxon";
import { ClockConfig, TIMEZONES, getCityLabel } from "@/lib/timezones";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { TimeFormat } from "@/hooks/use-settings";

interface TimezoneCardProps {
  config: ClockConfig;
  effectiveTime: Date;
  timeFormat: TimeFormat;
  onUpdateTimezone: (id: string, timezone: string) => void;
}

export function TimezoneCard({
  config,
  effectiveTime,
  timeFormat,
  onUpdateTimezone,
}: TimezoneCardProps) {
  const dt = DateTime.fromJSDate(effectiveTime).setZone(config.timezone);
  // localDt = effective time in the user's local zone — for date comparison
  const localDt = DateTime.fromJSDate(effectiveTime);

  const is12h = timeFormat === "12h";
  const hour = dt.toFormat(is12h ? "hh" : "HH");
  const minute = dt.toFormat("mm");
  const second = dt.toFormat("ss");
  const ampm = is12h ? dt.toFormat("a").toUpperCase() : null;

  const dateStr = dt.toFormat("EEE, MMM dd, yyyy");

  // Timezone abbreviation via Intl (accurate for real timezones)
  const abbrFormatter = new Intl.DateTimeFormat("en-US", {
    timeZone: config.timezone,
    timeZoneName: "short",
  });
  const abbrParts = abbrFormatter.formatToParts(effectiveTime);
  const abbr = abbrParts.find((p) => p.type === "timeZoneName")?.value || "";

  // Date color: compare calendar date (YYYY-MM-DD) — NOT milliseconds.
  // startOf("day") in different TZs gives different UTC ms, so use ISO date strings
  // which compare correctly as "2026-03-18" < "2026-03-19".
  const tzDate = dt.toISODate();
  const localDate = localDt.toISODate();
  const dateIsBeforeLocal = !!tzDate && !!localDate && tzDate < localDate;

  const cityLabel = getCityLabel(config.timezone);

  return (
    <div className="rounded-md border-2 border-border bg-card text-card-foreground overflow-hidden">
      <div className="h-[3px] bg-primary" />

      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="min-w-0 flex-1">
            <div className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground truncate">
              {config.timezone.replace(/_/g, " ")}
            </div>
            <div className="text-sm font-bold text-foreground mt-0.5 truncate">{cityLabel}</div>
          </div>

          <div className="relative shrink-0">
            <select
              value={config.timezone}
              onChange={(e) => onUpdateTimezone(config.id, e.target.value)}
              className="appearance-none text-[11px] font-medium bg-muted border-2 border-border text-foreground rounded-sm pl-2 pr-6 py-1 cursor-pointer focus:outline-none focus:border-primary transition-colors"
            >
              {TIMEZONES.map((tz) => (
                <option key={tz} value={tz} className="bg-card text-foreground">
                  {tz.replace(/_/g, " ")}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 text-muted-foreground pointer-events-none" />
          </div>
        </div>

        <div className="font-mono text-3xl sm:text-4xl font-bold tracking-tight text-foreground flex items-baseline select-none gap-0.5">
          <span>{hour}</span>
          <span className="text-primary font-light">:</span>
          <span>{minute}</span>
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
          {ampm && (
            <span className="text-base font-bold text-primary ml-1.5 self-end mb-0.5">
              {ampm}
            </span>
          )}
        </div>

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
