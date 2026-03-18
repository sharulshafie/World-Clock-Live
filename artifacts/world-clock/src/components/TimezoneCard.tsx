import React from "react";
import { DateTime } from "luxon";
import { ClockConfig, TIMEZONES, getCityLabel } from "@/lib/timezones";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";

interface TimezoneCardProps {
  config: ClockConfig;
  currentTime: Date;
  onUpdateTimezone: (id: string, timezone: string) => void;
}

export function TimezoneCard({ config, currentTime, onUpdateTimezone }: TimezoneCardProps) {
  const dt = DateTime.fromJSDate(currentTime).setZone(config.timezone);
  const localDt = DateTime.fromJSDate(currentTime);

  const hour = dt.toFormat("HH");
  const minute = dt.toFormat("mm");
  const second = dt.toFormat("ss");
  const dateStr = dt.toFormat("EEE, MMM dd, yyyy");

  const abbrFormatter = new Intl.DateTimeFormat("en-US", {
    timeZone: config.timezone,
    timeZoneName: "short",
  });
  const abbrParts = abbrFormatter.formatToParts(currentTime);
  const abbr = abbrParts.find((p) => p.type === "timeZoneName")?.value || dt.offsetNameShort || "";

  const tzDay = dt.startOf("day").toMillis();
  const localDay = localDt.startOf("day").toMillis();
  const dateIsBeforeLocal = tzDay < localDay;

  const cityLabel = getCityLabel(config.timezone);

  return (
    <div className="rounded-lg border border-border bg-card text-card-foreground overflow-hidden">
      <div className="h-1.5 bg-primary" />
      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="min-w-0">
            <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground truncate">
              {config.timezone}
            </div>
            <div className="text-base font-bold text-foreground mt-0.5 truncate">{cityLabel}</div>
          </div>
          <select
            value={config.timezone}
            onChange={(e) => onUpdateTimezone(config.id, e.target.value)}
            className="text-[11px] bg-muted border border-border text-foreground rounded px-2 py-1 cursor-pointer shrink-0 focus:outline-none focus:ring-1 focus:ring-primary"
          >
            {TIMEZONES.map((tz) => (
              <option key={tz} value={tz} className="bg-card text-foreground">
                {tz.replace(/_/g, " ")}
              </option>
            ))}
          </select>
        </div>

        <div className="font-mono text-3xl sm:text-4xl font-bold tracking-tight text-foreground flex items-baseline">
          <span>{hour}</span>
          <span className="text-primary mx-0.5">:</span>
          <span>{minute}</span>
          <span className="text-muted-foreground mx-0.5">:</span>
          <div className="flex text-muted-foreground">
            <span>{second[0]}</span>
            <AnimatePresence mode="popLayout">
              <motion.span
                key={second[1]}
                initial={{ y: -8, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 8, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="inline-block"
              >
                {second[1]}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        <div className="flex items-center justify-between mt-3">
          <span className="text-[11px] font-bold bg-primary text-primary-foreground px-2 py-0.5 rounded">
            {abbr}
          </span>
          <span
            className={cn(
              "text-xs font-semibold",
              dateIsBeforeLocal ? "text-orange-500" : "text-muted-foreground"
            )}
          >
            {dateStr}
          </span>
        </div>
      </div>
    </div>
  );
}
