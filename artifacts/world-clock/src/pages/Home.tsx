import React, { useState, useMemo, useCallback } from "react";
import { useClocks, useCurrentTime } from "@/hooks/use-clocks";
import { useTheme } from "@/hooks/use-theme";
import { useSettings, snapToNearest15 } from "@/hooks/use-settings";
import { CenterClock } from "@/components/CenterClock";
import { TimezoneCard } from "@/components/TimezoneCard";
import { ThemeToggle } from "@/components/ThemeToggle";
import { FormatToggle } from "@/components/FormatToggle";
import { SecondsToggle } from "@/components/SecondsToggle";
import { TimeShiftSlider } from "@/components/TimeShiftSlider";

export default function Home() {
  useTheme();
  const { clocks, updateClockTimezone } = useClocks();
  const {
    timeFormat, toggleFormat,
    offsetMinutes, setOffsetMinutes,
    showSeconds, toggleSeconds,
  } = useSettings();

  // Live ticking clock (always running)
  const currentTime = useCurrentTime();

  // Frozen base: non-null when in offset mode (slider has been touched)
  // null = live mode (ticks with currentTime)
  const [frozenBaseTime, setFrozenBaseTime] = useState<Date | null>(() => {
    // If offset was persisted, start frozen at current time snapped to 15-min
    return offsetMinutes !== 0 ? snapToNearest15(new Date()) : null;
  });

  // effectiveTime: what all clocks display
  const effectiveTime = useMemo(() => {
    const base = frozenBaseTime ?? currentTime;
    return new Date(base.getTime() + offsetMinutes * 60 * 1000);
  }, [frozenBaseTime, currentTime, offsetMinutes]);

  // Called when user first touches/clicks the slider
  const handleSliderDragStart = useCallback(() => {
    if (!frozenBaseTime) {
      // Snap current real time to nearest 15-min, then freeze it
      setFrozenBaseTime(snapToNearest15(currentTime));
    }
  }, [frozenBaseTime, currentTime]);

  // Called when slider value changes (while dragging)
  const handleSliderChange = useCallback((minutes: number) => {
    setOffsetMinutes(minutes);
  }, [setOffsetMinutes]);

  // Reset: clear offset AND unfreeze (resume live ticking)
  const handleSliderReset = useCallback(() => {
    setOffsetMinutes(0);
    setFrozenBaseTime(null);
  }, [setOffsetMinutes]);

  const isFrozen = frozenBaseTime !== null;
  const leftClocks = clocks.slice(0, 4);
  const rightClocks = clocks.slice(4, 8);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top-right controls */}
      <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
        <SecondsToggle showSeconds={showSeconds} onToggle={toggleSeconds} />
        <FormatToggle timeFormat={timeFormat} onToggle={toggleFormat} />
        <ThemeToggle />
      </div>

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

        <main className="grid grid-cols-1 xl:grid-cols-[1fr_auto_1fr] gap-6 lg:gap-10 items-start">
          <div className="flex flex-col gap-3">
            {leftClocks.map((config) => (
              <TimezoneCard
                key={config.id}
                config={config}
                effectiveTime={effectiveTime}
                timeFormat={timeFormat}
                showSeconds={showSeconds}
                onUpdateTimezone={updateClockTimezone}
              />
            ))}
          </div>

          {/* Center column: clock + slider */}
          <div className="flex flex-col items-center gap-4 xl:px-6">
            <CenterClock
              effectiveTime={effectiveTime}
              timeFormat={timeFormat}
              showSeconds={showSeconds}
            />
            <div className="w-full max-w-sm">
              <TimeShiftSlider
                offsetMinutes={offsetMinutes}
                isFrozen={isFrozen}
                onChange={handleSliderChange}
                onDragStart={handleSliderDragStart}
                onReset={handleSliderReset}
              />
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {rightClocks.map((config) => (
              <TimezoneCard
                key={config.id}
                config={config}
                effectiveTime={effectiveTime}
                timeFormat={timeFormat}
                showSeconds={showSeconds}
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
            {isFrozen ? "Paused · Time Shift Active" : "Live · Updates every second"}
          </span>
        </footer>
      </div>
    </div>
  );
}
