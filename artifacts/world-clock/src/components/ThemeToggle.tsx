import React from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      onClick={toggleTheme}
      className="fixed top-4 right-4 z-50 flex items-center gap-2 px-3 py-2 rounded-sm border-2 border-border bg-card text-foreground font-semibold uppercase text-[11px] tracking-widest hover:border-primary hover:text-primary transition-colors"
      aria-label="Toggle theme"
    >
      {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
      <span>{isDark ? "Light" : "Dark"}</span>
    </button>
  );
}
