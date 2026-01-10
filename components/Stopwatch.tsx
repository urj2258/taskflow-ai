import React, { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw, Flag, Timer } from "lucide-react";

export const Stopwatch: React.FC = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (isRunning) {
      timerRef.current = window.setInterval(() => {
        setTime((prev) => prev + 10);
      }, 10);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning]);

  const toggleTimer = () => setIsRunning(!isRunning);

  const resetTimer = () => {
    setIsRunning(false);
    setTime(0);
    setLaps([]);
  };

  const addLap = () => {
    setLaps([time, ...laps]);
  };

  const formatTime = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const milliseconds = Math.floor((ms % 1000) / 10);
    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}.${milliseconds.toString().padStart(2, "0")}`;
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-8 py-8 animate-in fade-in duration-500 w-full">
      {/* Timer Display */}
      <div className="relative w-80 h-80 flex items-center justify-center">
        {/* Decorative Rings */}
        <div className="absolute inset-0 rounded-full border-4 border-slate-100 dark:border-slate-800"></div>
        <div
          className="absolute inset-4 rounded-full border-2 border-dashed border-primary/30 animate-spin-slow"
          style={{ animationDuration: "10s" }}
        ></div>

        <div className="flex flex-col items-center">
          <Timer size={48} className="text-primary mb-4 opacity-80" />
          <div className="text-6xl font-bold text-slate-800 dark:text-white font-mono tracking-tighter">
            {formatTime(time)}
          </div>
          <p className="text-slate-400 mt-2 font-medium tracking-wide uppercase text-sm">
            Stopwatch
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-6">
        <button
          onClick={addLap}
          disabled={!isRunning}
          className="p-4 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-500 disabled:opacity-50 transition-colors"
        >
          <Flag size={24} />
        </button>

        <button
          onClick={toggleTimer}
          className={`w-20 h-20 rounded-3xl flex items-center justify-center shadow-xl hover:scale-105 active:scale-95 transition-all ${
            isRunning
              ? "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400"
              : "bg-primary text-white shadow-primary/30"
          }`}
        >
          {isRunning ? (
            <Pause size={32} fill="currentColor" />
          ) : (
            <Play size={32} fill="currentColor" className="ml-1" />
          )}
        </button>

        <button
          onClick={resetTimer}
          className="p-4 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-500 transition-colors"
        >
          <RotateCcw size={24} />
        </button>
      </div>

      {/* Laps */}
      {laps.length > 0 && (
        <div className="w-full max-w-xs bg-white/50 dark:bg-dark-surface/50 rounded-2xl p-4 max-h-48 overflow-y-auto custom-scrollbar backdrop-blur-sm border border-white/20">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            Laps
          </h4>
          <div className="space-y-2">
            {laps.map((lapTime, index) => (
              <div
                key={index}
                className="flex justify-between items-center text-sm p-2 rounded-lg hover:bg-white/40 dark:hover:bg-white/5 transition-colors"
              >
                <span className="text-slate-500">
                  Lap {laps.length - index}
                </span>
                <span className="font-mono font-bold text-slate-700 dark:text-slate-200">
                  {formatTime(lapTime)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
