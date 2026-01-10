import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Circle } from "lucide-react";
import { Task } from "../types";
import { PRIORITY_COLORS } from "../constants";

interface CalendarViewProps {
  tasks: Task[];
  onDateSelect: (date: string) => void;
  selectedDate: string | null;
}

export const CalendarView: React.FC<CalendarViewProps> = ({
  tasks,
  onDateSelect,
  selectedDate,
}) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const daysInMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0,
  ).getDate();
  const firstDayOfMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1,
  ).getDay(); // 0 = Sunday

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const prevMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1),
    );
  };

  const nextMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1),
    );
  };

  const renderDays = () => {
    const days = [];
    // Padding for empty cells before first day of month
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`} className="h-24 bg-transparent"></div>);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dateString = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      const dayTasks = tasks.filter((t) => t.date === dateString);
      const isSelected = selectedDate === dateString;
      const isToday = dateString === new Date().toISOString().split("T")[0];

      days.push(
        <div
          key={day}
          onClick={() => onDateSelect(dateString)}
          className={`h-24 p-2 border border-slate-100 dark:border-slate-800 relative cursor-pointer transition-all hover:bg-slate-50 dark:hover:bg-white/5 group ${
            isSelected ? "bg-primary/5 ring-2 ring-inset ring-primary" : ""
          } ${isToday ? "bg-slate-50 dark:bg-white/5" : ""}`}
        >
          <div className="flex justify-between items-start">
            <span
              className={`text-sm font-medium w-6 h-6 flex items-center justify-center rounded-full ${
                isToday ? "bg-primary text-white" : "text-slate-500"
              }`}
            >
              {day}
            </span>
          </div>

          <div className="mt-1 space-y-1 overflow-y-auto max-h-[50px] custom-scrollbar">
            {dayTasks.map((task) => (
              <div key={task.id} className="flex items-center gap-1">
                <div
                  className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                    task.completed
                      ? "bg-slate-300"
                      : task.priority === "High"
                        ? "bg-rose-500"
                        : task.priority === "Medium"
                          ? "bg-amber-500"
                          : "bg-emerald-500"
                  }`}
                ></div>
                <span
                  className={`text-[10px] truncate ${task.completed ? "text-slate-300 line-through" : "text-slate-600 dark:text-slate-400"}`}
                >
                  {task.title}
                </span>
              </div>
            ))}
          </div>
        </div>,
      );
    }
    return days;
  };

  return (
    <div className="glass-card rounded-3xl overflow-hidden animate-in fade-in zoom-in duration-300">
      {/* Header */}
      <div className="flex items-center justify-between p-6 bg-white dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-700">
        <h3 className="text-xl font-bold text-slate-800 dark:text-white">
          {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
        </h3>
        <div className="flex gap-2">
          <button
            onClick={prevMonth}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl transition-colors"
          >
            <ChevronLeft
              size={20}
              className="text-slate-600 dark:text-slate-300"
            />
          </button>
          <button
            onClick={nextMonth}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl transition-colors"
          >
            <ChevronRight
              size={20}
              className="text-slate-600 dark:text-slate-300"
            />
          </button>
        </div>
      </div>

      {/* Grid Header */}
      <div className="grid grid-cols-7 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-100 dark:border-slate-700">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div
            key={d}
            className="py-3 text-center text-xs font-bold text-slate-400 uppercase tracking-wider"
          >
            {d}
          </div>
        ))}
      </div>

      {/* Grid Body */}
      <div className="grid grid-cols-7 bg-white dark:bg-slate-900">
        {renderDays()}
      </div>
    </div>
  );
};
