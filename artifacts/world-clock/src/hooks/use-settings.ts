import { useState, useEffect, useCallback } from "react";

export type TimeFormat = "12h" | "24h";

const FORMAT_KEY = "world-clock-format";
const OFFSET_KEY = "world-clock-offset";
const SECONDS_KEY = "world-clock-seconds";

export function useSettings() {
  const [timeFormat, setTimeFormat] = useState<TimeFormat>(() => {
    try {
      const stored = localStorage.getItem(FORMAT_KEY);
      if (stored === "12h" || stored === "24h") return stored;
    } catch { /* ignore */ }
    return "24h";
  });

  const [offsetMinutes, setOffsetMinutes] = useState<number>(() => {
    try {
      const stored = localStorage.getItem(OFFSET_KEY);
      if (stored !== null) {
        const parsed = parseInt(stored, 10);
        if (!isNaN(parsed) && parsed >= -720 && parsed <= 720) return parsed;
      }
    } catch { /* ignore */ }
    return 0;
  });

  const [showSeconds, setShowSeconds] = useState<boolean>(() => {
    try {
      const stored = localStorage.getItem(SECONDS_KEY);
      if (stored === "false") return false;
    } catch { /* ignore */ }
    return true;
  });

  useEffect(() => {
    localStorage.setItem(FORMAT_KEY, timeFormat);
  }, [timeFormat]);

  useEffect(() => {
    localStorage.setItem(OFFSET_KEY, String(offsetMinutes));
  }, [offsetMinutes]);

  useEffect(() => {
    localStorage.setItem(SECONDS_KEY, String(showSeconds));
  }, [showSeconds]);

  const toggleFormat = useCallback(() => {
    setTimeFormat((f) => (f === "24h" ? "12h" : "24h"));
  }, []);

  const toggleSeconds = useCallback(() => {
    setShowSeconds((s) => !s);
  }, []);

  return {
    timeFormat,
    toggleFormat,
    offsetMinutes,
    setOffsetMinutes,
    showSeconds,
    toggleSeconds,
  };
}

export function formatOffset(minutes: number): string {
  if (minutes === 0) return "Live";
  const sign = minutes > 0 ? "+" : "-";
  const abs = Math.abs(minutes);
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  return m === 0 ? `${sign}${h}h` : `${sign}${h}h ${m}m`;
}

/** Snap a Date to the nearest 15-minute interval */
export function snapTo15(date: Date): Date {
  const STEP = 15 * 60 * 1000;
  return new Date(Math.round(date.getTime() / STEP) * STEP);
}
