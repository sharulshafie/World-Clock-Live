import React, { useState, useRef, useEffect } from "react";
import { ClockConfig, TIMEZONES } from "@/lib/timezones";
import { extractTimeParts, cn } from "@/lib/utils";
import { Sun, Moon, MapPin, Edit2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ClockCardProps {
  config: ClockConfig;
  currentTime: Date;
  onUpdateLabel: (id: string, label: string) => void;
  onUpdateTimezone: (id: string, timezone: string) => void;
}

export function ClockCard({ config, currentTime, onUpdateLabel, onUpdateTimezone }: ClockCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(config.label);
  const inputRef = useRef<HTMLInputElement>(null);

  const { hour, minute, second, offset } = extractTimeParts(currentTime, config.timezone);
  const numericHour = parseInt(hour, 10);
  const isNight = numericHour < 6 || numericHour >= 18;

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleSave = () => {
    const newLabel = editValue.trim() || config.timezone.split('/').pop()?.replace('_', ' ') || 'Clock';
    onUpdateLabel(config.id, newLabel);
    setEditValue(newLabel);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") {
      setEditValue(config.label);
      setIsEditing(false);
    }
  };

  return (
    <div 
      className={cn(
        "group relative overflow-hidden rounded-2xl border transition-all duration-500",
        isNight 
          ? "bg-gradient-to-br from-slate-900 to-black border-white/5 hover:border-white/10" 
          : "bg-gradient-to-br from-indigo-950/40 to-slate-900 border-primary/10 hover:border-primary/30",
        "shadow-lg hover:shadow-xl hover:shadow-black/40"
      )}
    >
      {/* Decorative subtle pulse */}
      <div className={cn(
        "absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-20 pointer-events-none transition-colors duration-1000",
        isNight ? "bg-indigo-500" : "bg-cyan-400"
      )} />

      <div className="relative p-5 sm:p-6 flex flex-col h-full z-10">
        
        {/* Header: Label & Icon */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1 min-w-0 mr-4">
            {isEditing ? (
              <input
                ref={inputRef}
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onBlur={handleSave}
                onKeyDown={handleKeyDown}
                className="w-full bg-black/40 text-foreground text-lg font-semibold px-2 py-0.5 rounded outline-none ring-2 ring-primary border-none focus:ring-primary transition-all"
              />
            ) : (
              <div 
                className="group/title flex items-center gap-2 cursor-pointer" 
                onClick={() => setIsEditing(true)}
              >
                <h3 className="text-lg font-semibold text-foreground truncate max-w-[200px]" title={config.label}>
                  {config.label}
                </h3>
                <Edit2 className="w-3.5 h-3.5 opacity-0 group-hover/title:opacity-50 transition-opacity" />
              </div>
            )}
            
            <div className="flex items-center gap-1.5 mt-1 text-xs text-muted-foreground font-medium">
              <MapPin className="w-3 h-3" />
              <div className="relative flex-1">
                {/* Custom wrapper for native select to make it look clean */}
                <select
                  value={config.timezone}
                  onChange={(e) => onUpdateTimezone(config.id, e.target.value)}
                  className="appearance-none bg-transparent border-none outline-none cursor-pointer hover:text-foreground transition-colors w-full z-20 relative pr-4"
                  title="Change timezone"
                >
                  {TIMEZONES.map(tz => (
                    <option key={tz} value={tz} className="bg-card text-foreground">
                      {tz.replace('_', ' ')}
                    </option>
                  ))}
                </select>
                <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none opacity-50">
                  ▾
                </div>
              </div>
            </div>
          </div>

          <div className={cn(
            "p-2 rounded-full backdrop-blur-md border border-white/5",
            isNight ? "bg-white/5 text-indigo-300" : "bg-white/10 text-amber-300 shadow-[0_0_15px_rgba(251,191,36,0.2)]"
          )}>
            {isNight ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </div>
        </div>

        {/* Time Display */}
        <div className="mt-auto flex items-baseline gap-2">
          <div className="font-mono text-4xl font-bold tracking-tight text-foreground flex">
            {hour}:{minute}
            <span className="text-muted-foreground/50 mx-0.5">:</span>
            <div className="flex w-[2ch] overflow-hidden text-muted-foreground">
              <span>{second[0]}</span>
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={second[1]}
                  initial={{ y: -10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 10, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="inline-block origin-center"
                >
                  {second[1]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-5 right-5 text-xs font-medium text-muted-foreground/60 bg-black/20 px-2 py-1 rounded-md backdrop-blur-sm">
          {offset}
        </div>
      </div>
    </div>
  );
}
