import React, { useState } from "react";
import { Habit } from "../types";
import { Plus, Check, Flame, Trash2 } from "lucide-react";

interface HabitTrackerProps {
  habits: Habit[];
  onToggle: (id: string) => void;
  onAdd: (title: string) => void;
  onDelete: (id: string) => void;
}

export const HabitTracker: React.FC<HabitTrackerProps> = ({
  habits,
  onToggle,
  onAdd,
  onDelete,
}) => {
  const [newHabit, setNewHabit] = useState("");
  const today = new Date().toISOString().split("T")[0];

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (newHabit.trim()) {
      onAdd(newHabit);
      setNewHabit("");
    }
  };

  return (
    <div className="glass-card p-6 rounded-[2rem]">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
          Daily Habits
        </h3>
        <span className="text-xs font-medium px-2 py-1 bg-primary/10 text-primary rounded-lg">
          {habits.filter((h) => h.completedDates.includes(today)).length}/
          {habits.length} Done
        </span>
      </div>

      <div className="space-y-3 mb-6">
        {habits.map((habit) => {
          const isDone = habit.completedDates.includes(today);
          return (
            <div
              key={habit.id}
              className={`flex items-center justify-between p-3 rounded-2xl transition-all duration-300 group w-full min-w-[260px] ${
                isDone
                  ? "bg-secondary/10 border border-secondary/20"
                  : "bg-white/40 dark:bg-white/5 hover:bg-white/60 border border-transparent hover:border-white/40"
              }`}
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <button
                  onClick={() => onToggle(habit.id)}
                  className={`flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-300 ${
                    isDone
                      ? "bg-secondary text-white shadow-lg shadow-secondary/20 scale-110"
                      : "bg-slate-200 dark:bg-slate-700 text-transparent hover:bg-slate-300"
                  }`}
                >
                  <Check size={16} strokeWidth={3} />
                </button>
                <div className="flex-1 min-w-0">
                  <span
                    className={`block font-medium text-sm transition-colors break-words whitespace-normal ${
                      isDone
                        ? "text-secondary dark:text-teal-400"
                        : "text-slate-700 dark:text-slate-200"
                    }`}
                  >
                    {habit.title}
                  </span>
                  <div className="flex items-center gap-1 text-[10px] text-slate-400 mt-0.5">
                    <Flame
                      size={10}
                      className={
                        habit.streak > 0 ? "text-orange-500" : "text-slate-300"
                      }
                      fill={habit.streak > 0 ? "currentColor" : "none"}
                    />
                    {habit.streak} day streak
                  </div>
                </div>
              </div>

              <button
                onClick={() => onDelete(habit.id)}
                className="flex-shrink-0 ml-2 text-red-400 opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
              >
                <Trash2 size={14} />
              </button>
            </div>
          );
        })}

        {habits.length === 0 && (
          <p className="text-center text-sm text-slate-400 py-2">
            No habits yet. Start small!
          </p>
        )}
      </div>

      <form onSubmit={handleAdd} className="relative">
        <input
          type="text"
          value={newHabit}
          onChange={(e) => setNewHabit(e.target.value)}
          placeholder="Add a new habit..."
          className="w-full pl-4 pr-12 py-3 rounded-xl bg-white/60 dark:bg-dark-surface border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-primary/20 focus:border-primary/50 text-sm outline-none dark:text-white transition-all placeholder-slate-400"
        />
        <button
          type="submit"
          disabled={!newHabit.trim()}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-primary text-white rounded-lg hover:bg-orange-500 disabled:opacity-50 disabled:hover:bg-primary transition-colors"
        >
          <Plus size={16} />
        </button>
      </form>
    </div>
  );
};
