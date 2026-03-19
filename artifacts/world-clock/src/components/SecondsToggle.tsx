import React from "react";

interface SecondsToggleProps {
  showSeconds: boolean;
  onToggle: () => void;
}

export function SecondsToggle({ showSeconds, onToggle }: SecondsToggleProps) {
  return (
    <button
      onClick={onToggle}
      className="flex items-center gap-0 border-2 border-border bg-card text-foreground font-bold text-[11px] tracking-widest rounded-sm overflow-hidden hover:border-primary transition-colors"
      aria-label="Toggle seconds display"
    >
      <span
        className={`px-2.5 py-2 transition-colors ${
          showSeconds
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground"
        }`}
      >
        :SS
      </span>
      <span className="w-px bg-border self-stretch" />
      <span
        className={`px-2.5 py-2 transition-colors ${
          !showSeconds
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground"
        }`}
      >
        OFF
      </span>
    </button>
  );
}
