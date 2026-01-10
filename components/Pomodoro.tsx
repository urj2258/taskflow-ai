import React, { useState, useEffect, useRef } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  Coffee,
  Brain,
  Volume2,
  VolumeX,
} from "lucide-react";
import { Button } from "./Button";

interface PomodoroProps {
  onSessionComplete?: (points: number) => void;
}

export const Pomodoro: React.FC<PomodoroProps> = ({ onSessionComplete }) => {
  // ... state ...
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<"focus" | "short" | "long">("focus");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const timerRef = useRef<number | null>(null);

  const MODES = {
    focus: {
      time: 25 * 60,
      label: "Focus Time",
      icon: Brain,
      color: "text-primary",
    },
    short: {
      time: 5 * 60,
      label: "Short Break",
      icon: Coffee,
      color: "text-secondary",
    },
    long: {
      time: 15 * 60,
      label: "Long Break",
      icon: Coffee,
      color: "text-blue-500",
    },
  };

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = window.setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      if (soundEnabled) {
        const audio = new Audio(
          "https://assets.mixkit.co/sfx/preview/mixkit-simple-tone-571.mp3",
        );
        audio.play().catch((e) => console.log("Audio play failed", e));
      }

      // Save session if in focus mode
      if (mode === "focus") {
        import("../services/taskService").then(({ saveFocusSession }) => {
          saveFocusSession(25)
            .then((res) => {
              if (res.reward && onSessionComplete) {
                onSessionComplete(res.reward.points);
              } else if (res.reward) {
                // Fallback if no callback
                alert(`Focus Complete! +${res.reward.points} Points`);
              }
            })
            .catch(console.error);
        });
      }
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft, soundEnabled]);

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(MODES[mode].time);
  };

  const changeMode = (newMode: "focus" | "short" | "long") => {
    setMode(newMode);
    setIsActive(false);
    setTimeLeft(MODES[newMode].time);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const CurrentIcon = MODES[mode].icon;

  // Calculate progress for circle
  const totalTime = MODES[mode].time;
  const progress = ((totalTime - timeLeft) / totalTime) * 100;
  // Based on r=120, circumference = 2 * PI * 120 ≈ 753.98
  const circumference = 2 * Math.PI * 120;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center space-y-8 py-8 animate-in fade-in duration-500 w-full">
      <div className="glass-card p-2 rounded-full flex gap-2">
        {(Object.keys(MODES) as Array<keyof typeof MODES>).map((m) => (
          <button
            key={m}
            onClick={() => changeMode(m)}
            className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
              mode === m
                ? "bg-primary text-white shadow-md"
                : "text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/10"
            }`}
          >
            {MODES[m].label}
          </button>
        ))}
      </div>

      <div className="relative group">
        {/* SVG Progress Circle */}
        <div className="relative w-80 h-80">
          {/* Added viewBox to ensure scaling and centering are perfect */}
          <svg
            className="w-full h-full -rotate-90 transform"
            viewBox="0 0 320 320"
          >
            {/* Track */}
            <circle
              cx="160"
              cy="160"
              r="120"
              stroke="currentColor"
              strokeWidth="12"
              fill="transparent"
              className="text-slate-200 dark:text-slate-800"
            />
            {/* Progress */}
            <circle
              cx="160"
              cy="160"
              r="120"
              stroke="currentColor"
              strokeWidth="12"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className={`${MODES[mode].color} transition-all duration-1000 ease-linear`}
            />
          </svg>

          {/* Center Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <CurrentIcon
              size={48}
              className={`${MODES[mode].color} mb-4 opacity-80`}
            />
            <div className="text-7xl font-bold text-slate-800 dark:text-white font-mono tracking-tighter">
              {formatTime(timeLeft)}
            </div>
            <p className="text-slate-400 mt-2 font-medium tracking-wide uppercase text-sm">
              {isActive ? "Running" : "Paused"}
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className="p-4 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-500 transition-colors"
        >
          {soundEnabled ? <Volume2 size={24} /> : <VolumeX size={24} />}
        </button>

        <button
          onClick={toggleTimer}
          className="w-20 h-20 rounded-3xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 flex items-center justify-center shadow-xl hover:scale-105 active:scale-95 transition-all"
        >
          {isActive ? (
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
    </div>
  );
};
