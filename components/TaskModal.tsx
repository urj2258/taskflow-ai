import React, { useState, useEffect } from "react";
import { Task, Category, Priority, Feeling, Subtask } from "../types";
import { generateSubtasks, getAiSuggestions } from "../services/taskService";
import { CATEGORY_ICONS, FEELING_EMOJIS, BASE_XP_REWARD } from "../constants";
import { Button } from "./Button";
import {
  X,
  Calendar,
  Clock,
  Bell,
  Trash2,
  Plus,
  Check,
  MinusCircle,
  Wand2,
  Loader2,
} from "lucide-react";

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Task) => void;
  onDelete?: (id: string) => void;
  initialTask?: Task | null;
}

export const TaskModal: React.FC<TaskModalProps> = ({
  isOpen,
  onClose,
  onSave,
  onDelete,
  initialTask,
}) => {
  const [formData, setFormData] = useState<Partial<Task>>({
    title: "",
    description: "",
    date: new Date().toISOString().split("T")[0],
    time: "12:00",
    priority: "Medium",
    category: "Personal",
    feeling: "Neutral",
    reminders: [],
    completed: false,
    subtasks: [],
    pointReward: BASE_XP_REWARD,
  });

  const [newSubtask, setNewSubtask] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (initialTask) {
      setFormData(initialTask);
    } else {
      setFormData({
        title: "",
        description: "",
        date: new Date().toISOString().split("T")[0],
        time: "12:00",
        priority: "Medium",
        category: "Personal",
        feeling: "Neutral",
        reminders: [],
        completed: false,
        subtasks: [],
        pointReward: BASE_XP_REWARD,
      });
    }
    setNewSubtask("");
    setIsGenerating(false); // Reset AI state on open/change
  }, [initialTask, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title) return;

    let calculatedXp = BASE_XP_REWARD;
    if (formData.priority === "High") calculatedXp += 50;
    if (formData.priority === "Medium") calculatedXp += 20;
    calculatedXp += (formData.subtasks?.length || 0) * 10;

    onSave({
      ...formData,
      id: initialTask?.id || Date.now().toString(),
      createdAt: initialTask?.createdAt || Date.now(),
      pointReward: calculatedXp,
    } as Task);
    onClose();
  };

  const addSubtask = () => {
    if (!newSubtask.trim()) return;
    const newItem: Subtask = {
      id: Date.now().toString(),
      title: newSubtask,
      completed: false,
    };
    setFormData({
      ...formData,
      subtasks: [...(formData.subtasks || []), newItem],
    });
    setNewSubtask("");
  };

  const removeSubtask = (index: number) => {
    setFormData({
      ...formData,
      subtasks: formData.subtasks?.filter((_, i) => i !== index),
    });
  };

  const updateSubtaskTitle = (index: number, value: string) => {
    const newSubtasks = [...(formData.subtasks || [])];
    newSubtasks[index] = {
      ...newSubtasks[index],
      title: value,
    };
    setFormData({
      ...formData,
      subtasks: newSubtasks,
    });
  };

  // ...existing code...
  const handleAiBreakdown = async () => {
    console.log("AI BUTTON CLICKED - Responsive Mode");
    if (!formData.title) {
      alert("Please enter a task title first!");
      return;
    }

    // Immediate UI feedback
    setIsGenerating(true);

    // Non-blocking async call
    getAiSuggestions(formData.title)
      .then((data: any) => {
        // Handle response when it arrives
        const suggestions = data.suggestions || data.subtasks || [];

        if (Array.isArray(suggestions) && suggestions.length > 0) {
          const newSubtasks: Subtask[] = suggestions.map((s: string) => ({
            id:
              Date.now().toString() +
              Math.random().toString(36).substring(2, 7),
            title: s,
            completed: false,
          }));

          setFormData((prev) => ({
            ...prev,
            subtasks: [...(prev.subtasks || []), ...newSubtasks],
          }));

          // Optional: Success haptic or toast
        } else {
          alert("AI couldn't generate steps. Try a different title.");
        }
      })
      .catch((err) => {
        console.error("AI Error:", err);
        alert("AI Failed: " + (err.message || "Unknown error"));
      })
      .finally(() => {
        // Enable button again
        setIsGenerating(false);
      });
  };
  // ...existing code...

  const categories: Category[] = [
    "Work",
    "Personal",
    "Health",
    "Learning",
    "Finance",
  ];
  const priorities: Priority[] = ["Low", "Medium", "High"];
  const feelings: Feeling[] = [
    "Confident",
    "Stressed",
    "Excited",
    "Neutral",
    "Tired",
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-4 transition-opacity">
      <div className="glass-panel w-full max-w-lg rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom-10 fade-in duration-300 border-none">
        <div className="sticky top-0 z-10 bg-white/95 dark:bg-[#1e1e2e]/95 backdrop-blur-md px-6 py-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            {initialTask ? "Edit This Task" : "Add New Task"}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
          >
            <X size={20} className="text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="space-y-4">
            <div className="relative">
              <input
                type="text"
                placeholder="What are we doing today?"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                className="w-full text-xl font-bold bg-transparent border-0 border-b-2 border-gray-100 dark:border-gray-800 px-0 py-2 pr-12 focus:ring-0 focus:border-primary placeholder-gray-300 dark:placeholder-gray-600 dark:text-white transition-colors"
                autoFocus
              />
              <button
                type="button"
                onClick={handleAiBreakdown}
                disabled={isGenerating || !formData.title}
                className={`absolute right-0 top-1/2 -translate-y-1/2 p-2.5 rounded-2xl transition-all ${
                  isGenerating
                    ? "bg-slate-100 text-slate-400"
                    : "text-white bg-gradient-to-tr from-purple-500 to-indigo-600 shadow-lg shadow-indigo-500/30 hover:scale-110 active:scale-95"
                }`}
                title="Break this down with AI Magic"
              >
                {isGenerating ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <Wand2 size={18} />
                )}
              </button>
            </div>

            <textarea
              placeholder="Add more details or notes here..."
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="w-full h-24 bg-slate-50 dark:bg-slate-700 rounded-xl p-4 border-0 focus:ring-2 focus:ring-primary/20 text-gray-700 dark:text-gray-200 font-medium resize-none text-sm placeholder-slate-400"
            />
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-sm font-bold text-gray-800 dark:text-gray-200">
                Steps / Key Points
              </label>
              {isGenerating && (
                <span className="text-[10px] font-bold text-indigo-500 animate-pulse bg-indigo-50 dark:bg-indigo-900/20 px-2 py-0.5 rounded-full uppercase">
                  Thinking...
                </span>
              )}
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 divide-y divide-slate-100 dark:divide-slate-700 overflow-hidden">
              {formData.subtasks && formData.subtasks.length > 0 ? (
                formData.subtasks.map((sub, index) => (
                  <div
                    key={sub.id}
                    className="flex items-center gap-3 p-3 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors group"
                  >
                    <span className="text-sm font-semibold text-gray-400 dark:text-gray-500 w-6 shrink-0">
                      {index + 1}.
                    </span>
                    <input
                      type="text"
                      value={sub.title}
                      onChange={(e) =>
                        updateSubtaskTitle(index, e.target.value)
                      }
                      placeholder="Enter step..."
                      className="flex-1 bg-transparent border-0 text-sm font-medium focus:ring-0 p-0 text-gray-700 dark:text-gray-300 placeholder-slate-400"
                    />
                    <button
                      type="button"
                      onClick={() => removeSubtask(index)}
                      className="text-gray-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100 text-lg font-bold px-2"
                      title="Remove step"
                    >
                      −
                    </button>
                  </div>
                ))
              ) : (
                <div className="p-4 text-center text-sm text-gray-400 dark:text-gray-500 italic">
                  No steps added yet. Use the wand or add manually!
                </div>
              )}
            </div>

            <div className="flex gap-2 items-center">
              <input
                type="text"
                value={newSubtask}
                onChange={(e) => setNewSubtask(e.target.value)}
                onKeyDown={(e) =>
                  e.key === "Enter" && (e.preventDefault(), addSubtask())
                }
                placeholder="Add a step manually..."
                className="flex-1 bg-white dark:bg-slate-800 rounded-lg px-4 py-2.5 text-sm border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-primary/20 focus:border-primary text-gray-700 dark:text-white placeholder-slate-400 font-medium"
              />
              <button
                type="button"
                onClick={addSubtask}
                className="px-4 py-2.5 bg-primary text-white rounded-lg hover:bg-primary/90 transition-all font-bold text-sm shadow-sm"
              >
                +
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                When?
              </label>
              <div className="relative">
                <Calendar
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                  className="w-full bg-slate-50 dark:bg-slate-700 rounded-xl py-2.5 pl-10 pr-4 text-sm border-0 focus:ring-2 focus:ring-primary/20 dark:text-white font-bold"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                What Time?
              </label>
              <div className="relative">
                <Clock
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="time"
                  value={formData.time}
                  onChange={(e) =>
                    setFormData({ ...formData, time: e.target.value })
                  }
                  className="w-full bg-slate-50 dark:bg-slate-700 rounded-xl py-2.5 pl-10 pr-4 text-sm border-0 focus:ring-2 focus:ring-primary/20 dark:text-white font-bold"
                />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">
              Type of Task
            </label>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const Icon = CATEGORY_ICONS[cat];
                const isSelected = formData.category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFormData({ ...formData, category: cat })}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 border ${
                      isSelected
                        ? "bg-primary/10 border-primary text-primary shadow-sm"
                        : "bg-white dark:bg-slate-700 border-gray-100 dark:border-gray-600 text-gray-500 dark:text-gray-400 hover:border-gray-200"
                    }`}
                  >
                    <Icon size={14} />
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">
              Importance
            </label>
            <div className="flex gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl">
              {priorities.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setFormData({ ...formData, priority: p })}
                  className={`flex-1 py-2 rounded-xl text-sm font-bold transition-all ${
                    formData.priority === p
                      ? "bg-white text-slate-900 shadow-sm dark:bg-slate-600 dark:text-white"
                      : "text-gray-500 dark:text-gray-400 hover:text-gray-700"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">
              How are you feeling?
            </label>
            <div className="flex justify-between px-2">
              {feelings.map((f) => {
                const Emoji = FEELING_EMOJIS[f];
                const isSelected = formData.feeling === f;
                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFormData({ ...formData, feeling: f })}
                    className={`flex flex-col items-center gap-1.5 p-2 rounded-2xl transition-all ${
                      isSelected
                        ? "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 scale-110 shadow-sm"
                        : "text-gray-300 grayscale hover:grayscale-0 hover:text-indigo-400"
                    }`}
                  >
                    <Emoji size={28} strokeWidth={1.5} />
                    <span className="text-[10px] font-bold uppercase tracking-tighter">
                      {f}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-3 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-700">
            <div className="flex items-center gap-3 mb-1">
              <div className="p-2.5 bg-rose-50 text-rose-500 rounded-xl shadow-sm">
                <Bell size={18} />
              </div>
              <span className="font-bold text-sm text-gray-700 dark:text-gray-200 tracking-tight">
                Email Reminders
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {["24h", "2h", "30m"].map((time) => (
                <label
                  key={time}
                  className={`relative flex items-center justify-center p-3 rounded-xl border-2 cursor-pointer transition-all ${
                    formData.reminders?.includes(time)
                      ? "border-primary bg-primary/5 text-primary"
                      : "border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={formData.reminders?.includes(time) || false}
                    onChange={(e) => {
                      const current = formData.reminders || [];
                      const updated = e.target.checked
                        ? [...current, time]
                        : current.filter((t) => t !== time);
                      setFormData({ ...formData, reminders: updated });
                    }}
                    className="sr-only"
                  />
                  <span className="font-bold text-sm">
                    {time === "24h"
                      ? "24 Hours"
                      : time === "2h"
                        ? "2 Hours"
                        : "30 Mins"}
                  </span>
                  {formData.reminders?.includes(time) && (
                    <div className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full"></div>
                  )}
                </label>
              ))}
            </div>
          </div>

          <div className="pt-4 flex gap-3">
            {initialTask && onDelete && (
              <button
                type="button"
                onClick={() => {
                  if (confirm("Delete this task forever?")) {
                    onDelete(initialTask.id);
                    onClose();
                  }
                }}
                className="p-3 bg-red-50 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white dark:bg-red-900/20 dark:hover:bg-red-600 transition-all shadow-sm"
              >
                <Trash2 size={20} />
              </button>
            )}
            <Button
              type="submit"
              fullWidth
              className="py-4 shadow-xl shadow-primary/20 text-lg"
            >
              {initialTask ? "Save Changes" : "Create Task"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
