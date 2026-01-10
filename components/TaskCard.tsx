import React from "react";
import { Task } from "../types";
import { CATEGORY_ICONS, PRIORITY_COLORS, FEELING_EMOJIS } from "../constants";
import {
  Calendar,
  Clock,
  Bell,
  CheckCircle2,
  Circle,
  ListChecks,
  Sparkles,
} from "lucide-react";

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
  onClick: (task: Task) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onToggle,
  onClick,
}) => {
  const Icon = CATEGORY_ICONS[task.category] || CATEGORY_ICONS["Personal"]; // Fallback
  const FeelingIcon = FEELING_EMOJIS[task.feeling] || FEELING_EMOJIS["Neutral"]; // Fallback

  const subtasksTotal = task.subtasks?.length || 0;
  const subtasksCompleted =
    task.subtasks?.filter((s) => s.completed).length || 0;

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!task.completed) {
      const audio = new Audio(
        "https://assets.mixkit.co/sfx/preview/mixkit-modern-technology-select-3124.mp3",
      );
      audio.volume = 0.5;
      audio.play().catch((e) => console.error("Audio play failed", e));
    }
    onToggle(task.id);
  };

  return (
    <div
      className={`group relative p-4 rounded-2xl transition-all duration-300 mb-4 cursor-pointer border border-transparent hover:border-primary/20 hover:shadow-lg
        ${
          task.completed
            ? "bg-gray-50/50 dark:bg-dark-surface/30 opacity-75"
            : "bg-white/60 backdrop-blur-sm dark:bg-dark-surface shadow-md shadow-stone-200/40 dark:shadow-none"
        }
      `}
      onClick={() => onClick(task)}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3 flex-1">
          <button
            onClick={handleToggle}
            className={`mt-1 transition-all duration-300 transform active:scale-90 ${
              task.completed
                ? "text-primary"
                : "text-gray-300 hover:text-primary"
            }`}
          >
            {task.completed ? (
              <CheckCircle2 size={24} className="fill-current" />
            ) : (
              <Circle size={24} />
            )}
          </button>

          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3
                className={`font-semibold text-lg ${task.completed ? "line-through text-gray-500" : "text-gray-800 dark:text-white"}`}
              >
                {task.title}
              </h3>
              {task.xpReward > 0 && !task.completed && (
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-amber-100 text-amber-600 dark:bg-amber-900/30 flex items-center gap-0.5 uppercase tracking-tighter">
                  <Sparkles size={10} />+{task.xpReward} Points
                </span>
              )}
            </div>

            <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-3 font-medium">
              {task.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400 font-bold uppercase tracking-tight">
              <div className="flex items-center gap-1">
                <Calendar size={14} />
                <span>{task.date}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock size={14} />
                <span>{task.time}</span>
              </div>
              {subtasksTotal > 0 && (
                <div
                  className={`flex items-center gap-1 ${subtasksCompleted === subtasksTotal ? "text-green-500" : ""}`}
                >
                  <ListChecks size={14} />
                  <span>
                    {subtasksCompleted}/{subtasksTotal} Steps
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-end gap-2">
          <span
            className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide ${PRIORITY_COLORS[task.priority] || PRIORITY_COLORS["Medium"]}`}
          >
            {task.priority || "Medium"}
          </span>
          <div
            className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-500"
            title={task.category || "Personal"}
          >
            <Icon size={16} />
          </div>
        </div>
      </div>
    </div>
  );
};
