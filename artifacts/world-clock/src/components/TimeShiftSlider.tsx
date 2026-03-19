import React from "react";
import { cn } from "@/lib/utils";
import { formatOffset } from "@/hooks/use-settings";

interface TimeShiftSliderProps {
  offsetMinutes: number;
  onChange: (minutes: number) => void;
}

export function TimeShiftSlider({ offsetMinutes, onChange }: TimeShiftSliderProps) {
  const isShifted = offsetMinutes !== 0;
  const label = formatOffset(offsetMinutes);

  return (
    <div className="w-full border-2 border-border bg-card rounded-md p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
          Time Shift
        </span>
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "text-sm font-bold tabular-nums",
              isShifted ? "text-primary" : "text-muted-foreground"
            )}
          >
            {label}
          </span>
          {isShifted && (
            <button
              onClick={() => onChange(0)}
              className="text-[10px] font-bold uppercase tracking-widest border border-border text-muted-foreground px-2 py-0.5 rounded-sm hover:border-primary hover:text-primary transition-colors"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      <input
        type="range"
        min={-720}
        max={720}
        step={15}
        value={offsetMinutes}
        onChange={(e) => onChange(parseInt(e.target.value, 10))}
        className="world-clock-slider w-full cursor-pointer"
        aria-label="Global time shift"
      />

      <div className="flex justify-between text-[10px] font-semibold text-muted-foreground">
        <span>−12h</span>
        <span>0</span>
        <span>+12h</span>
      </div>
    </div>
  );
}
