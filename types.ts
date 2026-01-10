export type Priority = "Low" | "Medium" | "High";
export type Category = "Work" | "Personal" | "Health" | "Learning" | "Finance";
export type Feeling =
  | "Confident"
  | "Stressed"
  | "Excited"
  | "Neutral"
  | "Tired";

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  priority: Priority;
  category: Category;
  feeling: Feeling;
  completed: boolean;
  rewardsGiven: boolean;
  reminders: string[];
  subtasks: Subtask[];
  pointReward: number; // Was xpReward
  createdAt: number;
}

export interface Habit {
  id: string;
  title: string;
  streak: number;
  completedDates: string[]; // Array of ISO date strings (YYYY-MM-DD)
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  points: number; // Unified
  streak: number;
  unlockedItems: string[]; // IDs of unlocked store items
  activeTheme: string; // ID of the active theme
  writingStreak?: number;
  lastWritten?: string;
}

export interface DailyEntry {
  id: string;
  content: string;
  mood: string;
  date: string;
  createdAt: string;
}

export interface DailyStats {
  day: string;
  completed: number;
  total: number;
}

export enum FilterType {
  ALL = "All",
  TODAY = "Today",
  UPCOMING = "Upcoming",
  COMPLETED = "Completed",
}

export type StoreItemType = "theme" | "avatar";

export interface StoreItem {
  id: string;
  type: StoreItemType;
  name: string;
  description: string;
  price: number; // Was cost
  value: string; // CSS variable string for themes, URL for avatars
  secondaryValue?: string; // Secondary color for themes
  previewColor?: string; // For UI preview
}
