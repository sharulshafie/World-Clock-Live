import { useState, useEffect } from "react";
import { ClockConfig, DEFAULT_CLOCKS } from "@/lib/timezones";

const STORAGE_KEY = "world-clock-zones";

export function useClocks() {
  const [clocks, setClocks] = useState<ClockConfig[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length === 8) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn("Failed to load clocks from local storage", e);
    }
    return DEFAULT_CLOCKS;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(clocks));
  }, [clocks]);

  const updateClockLabel = (id: string, newLabel: string) => {
    setClocks((prev) =>
      prev.map((c) => (c.id === id ? { ...c, label: newLabel } : c))
    );
  };

  const updateClockTimezone = (id: string, newTimezone: string) => {
    setClocks((prev) =>
      prev.map((c) => (c.id === id ? { ...c, timezone: newTimezone } : c))
    );
  };

  return {
    clocks,
    updateClockLabel,
    updateClockTimezone,
  };
}

export function useCurrentTime() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    // Sync strictly to the next second boundary for crisp updates
    const now = new Date();
    const delayToNextSecond = 1000 - now.getMilliseconds();
    
    let interval: ReturnType<typeof setInterval>;
    
    const timeout = setTimeout(() => {
      setTime(new Date());
      interval = setInterval(() => {
        setTime(new Date());
      }, 1000);
    }, delayToNextSecond);

    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, []);

  return time;
}
