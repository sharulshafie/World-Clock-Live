import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { extractTimeParts } from "@/lib/utils";
import { Globe } from "lucide-react";

interface CenterClockProps {
  currentTime: Date;
}

export function CenterClock({ currentTime }: CenterClockProps) {
  const localTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const { hour, minute, second, offset } = extractTimeParts(currentTime);

  const dateFormatter = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="w-full flex flex-col items-center justify-center gap-6 py-8">
      <div className="flex items-center gap-2 px-4 py-2 border-2 border-border bg-card text-foreground text-sm font-medium rounded-md">
        <Globe className="w-4 h-4 text-primary shrink-0" />
        <span className="font-semibold">Local Time</span>
        <span className="text-border mx-1 select-none">|</span>
        <span className="text-muted-foreground text-xs">
          {localTimezone.replace(/_/g, " ")} ({offset})
        </span>
      </div>

      <div className="font-mono text-[5rem] sm:text-[7rem] lg:text-[9rem] leading-none font-bold text-foreground tracking-tighter flex items-center justify-center select-none">
        <span>{hour[0]}</span>
        <span>{hour[1]}</span>
        <span className="text-primary mx-1 sm:mx-2 -translate-y-2 font-light">:</span>
        <span>{minute[0]}</span>
        <span>{minute[1]}</span>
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
      </div>

      <div className="text-lg sm:text-xl text-muted-foreground font-light tracking-wide">
        {dateFormatter.format(currentTime)}
      </div>
    </div>
  );
}
