import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DateTime } from "luxon";
import { Globe } from "lucide-react";
import { TimeFormat } from "@/hooks/use-settings";

interface CenterClockProps {
  effectiveTime: Date;
  timeFormat: TimeFormat;
  showSeconds: boolean;
}

export function CenterClock({ effectiveTime, timeFormat, showSeconds }: CenterClockProps) {
  const localTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const dt = DateTime.fromJSDate(effectiveTime).setZone(localTimezone);

  const is12h = timeFormat === "12h";
  const hour = dt.toFormat(is12h ? "hh" : "HH");
  const minute = dt.toFormat("mm");
  const second = dt.toFormat("ss");
  const ampm = is12h ? dt.toFormat("a").toUpperCase() : null;

  const abbrFormatter = new Intl.DateTimeFormat("en-US", {
    timeZone: localTimezone,
    timeZoneName: "shortOffset",
  });
  const abbrParts = abbrFormatter.formatToParts(effectiveTime);
  let offsetStr = abbrParts.find((p) => p.type === "timeZoneName")?.value || "";
  if (offsetStr === "GMT") offsetStr = "UTC+0";
  offsetStr = offsetStr.replace("GMT", "UTC");

  const dateStr = dt.toFormat("EEEE, MMMM d, yyyy");

  return (
    <div className="w-full flex flex-col items-center justify-center gap-5 py-8">
      <div className="flex items-center gap-2 px-4 py-2 border-2 border-border bg-card text-foreground text-sm font-medium rounded-md">
        <Globe className="w-4 h-4 text-primary shrink-0" />
        <span className="font-semibold">Local Time</span>
        <span className="text-muted-foreground mx-1 select-none">|</span>
        <span className="text-muted-foreground text-xs">
          {localTimezone.replace(/_/g, " ")} ({offsetStr})
        </span>
      </div>

      <div className="font-mono text-[5rem] sm:text-[7rem] lg:text-[9rem] leading-none font-bold text-foreground tracking-tighter flex items-center justify-center select-none">
        <span>{hour[0]}</span>
        <span>{hour[1]}</span>
        <span className="text-primary mx-1 sm:mx-2 -translate-y-2 font-light">:</span>
        <span>{minute[0]}</span>
        <span>{minute[1]}</span>

        {showSeconds && (
          <>
            <span className="text-primary mx-1 sm:mx-2 -translate-y-2 font-light">:</span>
            <div className="flex text-muted-foreground">
              <span>{second[0]}</span>
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={second[1]}
                  initial={{ y: -12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 12, opacity: 0 }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                  className="inline-block"
                >
                  {second[1]}
                </motion.span>
              </AnimatePresence>
            </div>
          </>
        )}

        {ampm && (
          <span className="text-[2rem] sm:text-[3rem] lg:text-[4rem] text-primary font-bold ml-3 translate-y-2 sm:translate-y-4">
            {ampm}
          </span>
        )}
      </div>

      <div className="text-lg sm:text-xl text-muted-foreground font-light tracking-wide">
        {dateStr}
      </div>
    </div>
  );
}
