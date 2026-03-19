import React from "react";
import { TimeFormat } from "@/hooks/use-settings";

interface FormatToggleProps {
  timeFormat: TimeFormat;
  onToggle: () => void;
}

export function FormatToggle({ timeFormat, onToggle }: FormatToggleProps) {
  return (
    <button
      onClick={onToggle}
      className="flex items-center gap-0 border-2 border-border bg-card text-foreground font-bold text-[11px] tracking-widest rounded-sm overflow-hidden hover:border-primary transition-colors"
      aria-label="Toggle time format"
    >
      <span
        className={`px-2.5 py-2 transition-colors ${
          timeFormat === "12h"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground"
        }`}
      >
        12H
      </span>
      <span className="w-px h-full bg-border self-stretch" />
      <span
        className={`px-2.5 py-2 transition-colors ${
          timeFormat === "24h"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground"
        }`}
      >
        24H
      </span>
    </button>
  );
}
