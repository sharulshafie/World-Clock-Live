import { useState, useEffect, useCallback } from "react";

export type TimeFormat = "12h" | "24h";

const FORMAT_KEY = "world-clock-format";
const OFFSET_KEY = "world-clock-offset";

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

  useEffect(() => {
    localStorage.setItem(FORMAT_KEY, timeFormat);
  }, [timeFormat]);

  useEffect(() => {
    localStorage.setItem(OFFSET_KEY, String(offsetMinutes));
  }, [offsetMinutes]);

  const toggleFormat = useCallback(() => {
    setTimeFormat((f) => (f === "24h" ? "12h" : "24h"));
  }, []);

  return { timeFormat, toggleFormat, offsetMinutes, setOffsetMinutes };
}

export function formatOffset(minutes: number): string {
  if (minutes === 0) return "Live";
  const sign = minutes > 0 ? "+" : "-";
  const abs = Math.abs(minutes);
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  return m === 0 ? `${sign}${h}h` : `${sign}${h}h ${m}m`;
}
