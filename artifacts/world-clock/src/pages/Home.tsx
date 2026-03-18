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
        <header className="mb-8 lg:mb-10">
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 bg-primary rounded-sm shrink-0" />
            <h1 className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">
              World Clock Dashboard
            </h1>
          </div>
          <div className="mt-2 h-px bg-border w-full" />
        </header>

        <main className="grid grid-cols-1 xl:grid-cols-[1fr_auto_1fr] gap-8 lg:gap-12 items-center">
          <div className="flex flex-col gap-4">
            {leftClocks.map((config) => (
              <TimezoneCard
                key={config.id}
                config={config}
                currentTime={currentTime}
                onUpdateTimezone={updateClockTimezone}
              />
            ))}
          </div>

          <div className="flex justify-center xl:px-8">
            <CenterClock currentTime={currentTime} />
          </div>

          <div className="flex flex-col gap-4">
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

        <footer className="mt-10 pt-6 border-t border-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-primary rounded-full" />
            <div className="w-2 h-2 bg-blue-600 rounded-full" />
            <div className="w-2 h-2 bg-yellow-400 rounded-full" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            Live — Updates every second
          </span>
        </footer>
      </div>
    </div>
  );
}
