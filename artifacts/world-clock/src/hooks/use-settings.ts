import { useState, useEffect, useCallback } from "react";

export type TimeFormat = "12h" | "24h";

const FORMAT_KEY = "world-clock-format";
const OFFSET_KEY = "world-clock-offset";
const SECONDS_KEY = "world-clock-seconds";

export function useSettings() {
  const [timeFormat, setTimeFormat] = useState<TimeFormat>(() => {
    try {
      const s = localStorage.getItem(FORMAT_KEY);
      if (s === "12h" || s === "24h") return s;
    } catch { /* ignore */ }
    return "24h";
  });

  const [offsetMinutes, setOffsetMinutes] = useState<number>(() => {
    try {
      const s = localStorage.getItem(OFFSET_KEY);
      if (s !== null) {
        const n = parseInt(s, 10);
        if (!isNaN(n) && n >= -720 && n <= 720) return n;
      }
    } catch { /* ignore */ }
    return 0;
  });

  const [showSeconds, setShowSeconds] = useState<boolean>(() => {
    try {
      const s = localStorage.getItem(SECONDS_KEY);
      if (s === "false") return false;
    } catch { /* ignore */ }
    return true;
  });

  useEffect(() => { localStorage.setItem(FORMAT_KEY, timeFormat); }, [timeFormat]);
  useEffect(() => { localStorage.setItem(OFFSET_KEY, String(offsetMinutes)); }, [offsetMinutes]);
  useEffect(() => { localStorage.setItem(SECONDS_KEY, String(showSeconds)); }, [showSeconds]);

  const toggleFormat = useCallback(() => {
    setTimeFormat((f) => (f === "24h" ? "12h" : "24h"));
  }, []);

  const toggleSeconds = useCallback(() => {
    setShowSeconds((s) => !s);
  }, []);

  return {
    timeFormat, toggleFormat,
    offsetMinutes, setOffsetMinutes,
    showSeconds, toggleSeconds,
  };
}

/** Snap a Date to the nearest 15-minute boundary. */
export function snapToNearest15(date: Date): Date {
  const STEP_MS = 15 * 60 * 1000;
  return new Date(Math.round(date.getTime() / STEP_MS) * STEP_MS);
}

export function formatOffset(minutes: number): string {
  if (minutes === 0) return "Live";
  const sign = minutes > 0 ? "+" : "-";
  const abs = Math.abs(minutes);
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  return m === 0 ? `${sign}${h}h` : `${sign}${h}h ${m}m`;
}
