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
  
  const dateFormatter = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className="w-full flex flex-col items-center justify-center space-y-8 py-12">
      <div className="flex flex-col items-center gap-2">
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-primary font-medium tracking-wide text-sm backdrop-blur-md">
          <Globe className="w-4 h-4 opacity-70" />
          <span>Local Time</span>
          <span className="opacity-50 mx-1">•</span>
          <span className="text-muted-foreground">{localTimezone.replace('_', ' ')} ({offset})</span>
        </div>
      </div>

      <div className="relative group">
        {/* Decorative background glow */}
        <div className="absolute -inset-10 bg-primary/20 rounded-[100px] blur-[100px] opacity-50 group-hover:opacity-70 transition-opacity duration-700" />
        
        <div className="relative font-mono text-[5rem] sm:text-[7rem] lg:text-[8.5rem] leading-none font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/70 tracking-tighter text-glow flex items-center justify-center">
          <span className="w-[1.2ch] text-center">{hour[0]}</span>
          <span className="w-[1.2ch] text-center">{hour[1]}</span>
          <span className="opacity-50 text-primary mx-1 sm:mx-2 -translate-y-2">:</span>
          <span className="w-[1.2ch] text-center">{minute[0]}</span>
          <span className="w-[1.2ch] text-center">{minute[1]}</span>
          <span className="opacity-50 text-primary mx-1 sm:mx-2 -translate-y-2">:</span>
          <div className="flex text-primary/90">
            <span className="w-[1.2ch] text-center">{second[0]}</span>
            <AnimatePresence mode="popLayout">
              <motion.span
                key={second[1]}
                initial={{ y: -15, opacity: 0, scale: 0.8 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: 15, opacity: 0, scale: 0.8 }}
                transition={{ type: "spring", stiffness: 300, damping: 25, mass: 2 }}
                className="w-[1.2ch] text-center inline-block origin-bottom"
              >
                {second[1]}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="text-xl sm:text-2xl text-muted-foreground font-light tracking-wide">
        {dateFormatter.format(currentTime)}
      </div>
    </div>
  );
}
