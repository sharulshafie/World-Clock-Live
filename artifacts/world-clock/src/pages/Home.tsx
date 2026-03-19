import React from "react";
import { useClocks, useCurrentTime } from "@/hooks/use-clocks";
import { useTheme } from "@/hooks/use-theme";
import { CenterClock } from "@/components/CenterClock";
import { TimezoneCard } from "@/components/TimezoneCard";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Home() {
  useTheme();
  const { clocks, updateClockTimezone } = useClocks();
  const currentTime = useCurrentTime();

  const leftClocks = clocks.slice(0, 4);
  const rightClocks = clocks.slice(4, 8);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <ThemeToggle />

      <div className="w-full max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <header className="mb-8">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5 shrink-0">
              <div className="w-4 h-4 bg-primary" />
              <div className="w-4 h-4 bg-[#FF3B30]" />
              <div className="w-4 h-4 bg-[#FFD60A]" />
            </div>
            <h1 className="text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground">
              World Clock Dashboard
            </h1>
          </div>
          <div className="mt-3 h-[2px] bg-border w-full" />
        </header>

        <main className="grid grid-cols-1 xl:grid-cols-[1fr_auto_1fr] gap-6 lg:gap-10 items-center">
          <div className="flex flex-col gap-3">
            {leftClocks.map((config) => (
              <TimezoneCard
                key={config.id}
                config={config}
                currentTime={currentTime}
                onUpdateTimezone={updateClockTimezone}
              />
            ))}
          </div>

          <div className="flex justify-center xl:px-6">
            <CenterClock currentTime={currentTime} />
          </div>

          <div className="flex flex-col gap-3">
            {rightClocks.map((config) => (
              <TimezoneCard
                key={config.id}
                config={config}
                currentTime={currentTime}
                onUpdateTimezone={updateClockTimezone}
              />
            ))}
          </div>
        </main>

        <footer className="mt-10 pt-4 border-t-2 border-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-primary" />
            <div className="w-3 h-3 bg-[#FF3B30]" />
            <div className="w-3 h-3 bg-[#FFD60A]" />
          </div>
          <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
            Live · Updates every second
          </span>
        </footer>
      </div>
    </div>
  );
}
