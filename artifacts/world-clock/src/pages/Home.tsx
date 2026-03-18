import React from "react";
import { useClocks, useCurrentTime } from "@/hooks/use-clocks";
import { CenterClock } from "@/components/CenterClock";
import { ClockCard } from "@/components/ClockCard";
import { motion } from "framer-motion";

export default function Home() {
  const { clocks, updateClockLabel, updateClockTimezone } = useClocks();
  const currentTime = useCurrentTime();

  const leftClocks = clocks.slice(0, 4);
  const rightClocks = clocks.slice(4, 8);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col p-4 sm:p-6 md:p-8 lg:p-12 overflow-x-hidden selection:bg-primary/20">
      
      {/* Decorative top gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[200px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />

      <main className="flex-1 w-full max-w-[1800px] mx-auto grid grid-cols-1 xl:grid-cols-[320px_1fr_320px] 2xl:grid-cols-[380px_1fr_380px] gap-8 lg:gap-12 items-center relative z-10">
        
        {/* Left Panel */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="flex flex-col gap-4 sm:gap-6 order-2 xl:order-1"
        >
          {leftClocks.map((config) => (
            <motion.div key={config.id} variants={itemVariants}>
              <ClockCard
                config={config}
                currentTime={currentTime}
                onUpdateLabel={updateClockLabel}
                onUpdateTimezone={updateClockTimezone}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Center Panel (Focal Point) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center justify-center order-1 xl:order-2 py-8 xl:py-0 relative"
        >
          <CenterClock currentTime={currentTime} />
        </motion.div>

        {/* Right Panel */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="flex flex-col gap-4 sm:gap-6 order-3 xl:order-3"
        >
          {rightClocks.map((config) => (
            <motion.div key={config.id} variants={itemVariants}>
              <ClockCard
                config={config}
                currentTime={currentTime}
                onUpdateLabel={updateClockLabel}
                onUpdateTimezone={updateClockTimezone}
              />
            </motion.div>
          ))}
        </motion.div>

      </main>

      {/* Footer info */}
      <footer className="w-full text-center py-6 mt-auto opacity-50 text-xs font-medium tracking-widest text-muted-foreground relative z-10">
        REAL-TIME WORLD CLOCK DASHBOARD
      </footer>
    </div>
  );
}
