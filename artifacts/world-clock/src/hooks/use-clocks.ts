import { useState, useEffect } from "react";
import { ClockConfig, DEFAULT_CLOCKS } from "@/lib/timezones";
import { getCityByTimezone } from "@/lib/cities";

const STORAGE_KEY = "world-clock-zones";

function hydrateConfig(c: Partial<ClockConfig> & { id: string; timezone: string }): ClockConfig {
  // If city/country are missing (old saved data), look them up from cities.ts
  const fallback = getCityByTimezone(c.timezone);
  return {
    id: c.id,
    timezone: c.timezone,
    city: c.city ?? fallback?.city ?? c.timezone.split("/").pop()?.replace(/_/g, " ") ?? c.timezone,
    country: c.country ?? fallback?.country ?? c.timezone.split("/")[0],
  };
}

export function useClocks() {
  const [clocks, setClocks] = useState<ClockConfig[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length === 8) {
          return parsed.map((c) => hydrateConfig(c));
        }
      }
    } catch { /* ignore */ }
    return DEFAULT_CLOCKS;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(clocks));
  }, [clocks]);

  const updateClock = (id: string, timezone: string, city: string, country: string) => {
    setClocks((prev) =>
      prev.map((c) => c.id === id ? { ...c, timezone, city, country } : c)
    );
  };

  return { clocks, updateClock };
}

export function useCurrentTime() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const now = new Date();
    const delayToNextSecond = 1000 - now.getMilliseconds();
    let interval: ReturnType<typeof setInterval>;

    const timeout = setTimeout(() => {
      setTime(new Date());
      interval = setInterval(() => setTime(new Date()), 1000);
    }, delayToNextSecond);

    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, []);

  return time;
}
