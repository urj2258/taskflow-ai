import { Priority, Category, Feeling, StoreItem } from "./types";
import {
  Briefcase,
  User,
  Heart,
  BookOpen,
  DollarSign,
  Smile,
  Frown,
  Meh,
  Zap,
  Coffee,
} from "lucide-react";

export const CATEGORY_ICONS: Record<Category, any> = {
  Work: Briefcase,
  Personal: User,
  Health: Heart,
  Learning: BookOpen,
  Finance: DollarSign,
};

export const PRIORITY_COLORS: Record<Priority, string> = {
  Low: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  Medium:
    "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  High: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400",
};

export const FEELING_EMOJIS: Record<Feeling, any> = {
  Confident: Zap,
  Stressed: Frown,
  Excited: Smile,
  Neutral: Meh,
  Tired: Coffee,
};

export const XP_PER_LEVEL = 500;
export const BASE_XP_REWARD = 50;

export const STORE_ITEMS: StoreItem[] = [
  // THEMES
  {
    id: "theme_default",
    type: "theme",
    name: "Sunrise Orange",
    description: "The classic vibrant look.",
    price: 0,
    value: "255 159 67", // Orange
    secondaryValue: "0 150 136", // Teal
    previewColor: "#FF9F43",
  },
  {
    id: "theme_ocean",
    type: "theme",
    name: "Ocean Blue",
    description: "Calm and focused deep blues.",
    price: 500,
    value: "59 130 246", // Blue-500
    secondaryValue: "14 165 233", // Sky-500
    previewColor: "#3B82F6",
  },
  {
    id: "theme_midnight",
    type: "theme",
    name: "Midnight Purple",
    description: "Mysterious and creative.",
    price: 1000,
    value: "147 51 234", // Purple-600
    secondaryValue: "236 72 153", // Pink-500
    previewColor: "#9333EA",
  },
  {
    id: "theme_forest",
    type: "theme",
    name: "Forest Green",
    description: "Natural and refreshing.",
    price: 800,
    value: "34 197 94", // Green-500
    secondaryValue: "16 185 129", // Emerald-500
    previewColor: "#22C55E",
  },
  {
    id: "theme_crimson",
    type: "theme",
    name: "Crimson Red",
    description: "High energy and passion.",
    price: 1200,
    value: "239 68 68", // Red-500
    secondaryValue: "249 115 22", // Orange-500
    previewColor: "#EF4444",
  },
  // NEW THEMES
  {
    id: "theme_sunset",
    type: "theme",
    name: "Sunset Pink",
    description: "Warm and dreamy.",
    price: 1500,
    value: "236 72 153", // Pink-500
    secondaryValue: "244 63 94", // Rose-500
    previewColor: "#EC4899",
  },
  {
    id: "theme_mint",
    type: "theme",
    name: "Mint Fresh",
    description: "Cool and breezy.",
    price: 1800,
    value: "20 184 166", // Teal-500
    secondaryValue: "59 130 246", // Blue-500
    previewColor: "#14B8A6",
  },
  {
    id: "theme_gold",
    type: "theme",
    name: "Royal Gold",
    description: "Luxury and prestige.",
    price: 2500,
    value: "234 179 8", // Yellow-500
    secondaryValue: "168 85 247", // Purple-500
    previewColor: "#EAB308",
  },
  {
    id: "theme_neon",
    type: "theme",
    name: "Neon Cyber",
    description: "Electric future.",
    price: 3000,
    value: "139 92 246", // Violet-500
    secondaryValue: "16 185 129", // Emerald-500
    previewColor: "#8B5CF6",
  },
  {
    id: "theme_berry",
    type: "theme",
    name: "Dark Berry",
    description: "Deep and sophisticated.",
    price: 3500,
    value: "190 24 93", // Pink-700
    secondaryValue: "124 58 237", // Violet-600
    previewColor: "#BE185D",
  },
  {
    id: "theme_sky",
    type: "theme",
    name: "Sky Blue",
    description: "Limitless potential.",
    price: 4000,
    value: "14 165 233", // Sky-500
    secondaryValue: "99 102 241", // Indigo-500
    previewColor: "#0EA5E9",
  },
  {
    id: "theme_lemon",
    type: "theme",
    name: "Lemon Zest",
    description: "Bright and energetic.",
    price: 4500,
    value: "250 204 21", // Yellow-400
    secondaryValue: "248 113 113", // Red-400
    previewColor: "#FACC15",
  },
  {
    id: "theme_graphite",
    type: "theme",
    name: "Graphite",
    description: "Minimalist monochrome.",
    price: 5000,
    value: "71 85 105", // Slate-600
    secondaryValue: "148 163 184", // Slate-400
    previewColor: "#475569",
  },

  // AVATARS
  {
    id: "avatar_1",
    type: "avatar",
    name: "Cyber Punk",
    description: "Futuristic vibe.",
    price: 300,
    value:
      "https://api.dicebear.com/9.x/avataaars/svg?seed=Felix&backgroundColor=b6e3f4",
  },
  {
    id: "avatar_2",
    type: "avatar",
    name: "Zen Master",
    description: "Peaceful and wise.",
    price: 400,
    value:
      "https://api.dicebear.com/9.x/avataaars/svg?seed=Aneka&backgroundColor=c0aede",
  },
  {
    id: "avatar_3",
    type: "avatar",
    name: "Tech Lead",
    description: "Professional and sharp.",
    price: 600,
    value:
      "https://api.dicebear.com/9.x/avataaars/svg?seed=Jude&backgroundColor=ffdfbf",
  },
  // NEW AVATARS
  {
    id: "avatar_4",
    type: "avatar",
    name: "The Artist",
    description: "Creative and colorful.",
    price: 700,
    value:
      "https://api.dicebear.com/9.x/avataaars/svg?seed=Bella&backgroundColor=ffd5dc",
  },
  {
    id: "avatar_5",
    type: "avatar",
    name: "Gamer Pro",
    description: "Ready for the next level.",
    price: 800,
    value:
      "https://api.dicebear.com/9.x/avataaars/svg?seed=Easton&backgroundColor=c0aede",
  },
  {
    id: "avatar_6",
    type: "avatar",
    name: "Explorer",
    description: "Always seeking new tasks.",
    price: 900,
    value:
      "https://api.dicebear.com/9.x/avataaars/svg?seed=Brooklynn&backgroundColor=b6e3f4",
  },
  {
    id: "avatar_7",
    type: "avatar",
    name: "Detective",
    description: "Solving problems daily.",
    price: 1000,
    value:
      "https://api.dicebear.com/9.x/avataaars/svg?seed=Alexander&backgroundColor=d1d4f9",
  },
  {
    id: "avatar_8",
    type: "avatar",
    name: "Astronaut",
    description: "Reach for the stars.",
    price: 1200,
    value:
      "https://api.dicebear.com/9.x/avataaars/svg?seed=Ryker&backgroundColor=b6e3f4&clothing=blazerAndShirt",
  },
  {
    id: "avatar_9",
    type: "avatar",
    name: "Ninja",
    description: "Silent but productive.",
    price: 1500,
    value:
      "https://api.dicebear.com/9.x/avataaars/svg?seed=Sawyer&backgroundColor=d1d4f9",
  },
  {
    id: "avatar_10",
    type: "avatar",
    name: "Wizard",
    description: "Magical productivity.",
    price: 1800,
    value:
      "https://api.dicebear.com/9.x/avataaars/svg?seed=Nolan&backgroundColor=c0aede&top=hat",
  },
  {
    id: "avatar_11",
    type: "avatar",
    name: "Robot",
    description: "Automated efficiency.",
    price: 2000,
    value: "https://api.dicebear.com/9.x/bottts/svg?seed=Caleb",
  },
  {
    id: "avatar_12",
    type: "avatar",
    name: "Pirate",
    description: "Seizing the day.",
    price: 2200,
    value:
      "https://api.dicebear.com/9.x/avataaars/svg?seed=Leo&backgroundColor=ffdfbf&clothing=shirtCrewNeck",
  },
  {
    id: "avatar_13",
    type: "avatar",
    name: "Scientist",
    description: "Experimenting with success.",
    price: 2500,
    value:
      "https://api.dicebear.com/9.x/avataaars/svg?seed=Maria&backgroundColor=b6e3f4&accessories=prescription02",
  },
  {
    id: "avatar_14",
    type: "avatar",
    name: "Chef",
    description: "Cooking up results.",
    price: 2800,
    value:
      "https://api.dicebear.com/9.x/avataaars/svg?seed=George&backgroundColor=ffdfbf&top=bigHair",
  },
  {
    id: "avatar_15",
    type: "avatar",
    name: "Doctor",
    description: "Healing your schedule.",
    price: 3000,
    value:
      "https://api.dicebear.com/9.x/avataaars/svg?seed=Sarah&backgroundColor=d1d4f9",
  },
  {
    id: "avatar_16",
    type: "avatar",
    name: "Musician",
    description: "In rhythm with life.",
    price: 3500,
    value:
      "https://api.dicebear.com/9.x/avataaars/svg?seed=Micah&backgroundColor=c0aede",
  },
  {
    id: "avatar_17",
    type: "avatar",
    name: "Superhero",
    description: "Saving the deadline.",
    price: 4000,
    value:
      "https://api.dicebear.com/9.x/avataaars/svg?seed=Aiden&backgroundColor=b6e3f4",
  },
  {
    id: "avatar_18",
    type: "avatar",
    name: "King",
    description: "Ruling the task list.",
    price: 5000,
    value:
      "https://api.dicebear.com/9.x/avataaars/svg?seed=King&backgroundColor=ffd5dc&top=crown",
  },
  {
    id: "avatar_19",
    type: "avatar",
    name: "Queen",
    description: "Royal efficiency.",
    price: 5000,
    value:
      "https://api.dicebear.com/9.x/avataaars/svg?seed=Queen&backgroundColor=ffd5dc",
  },
  {
    id: "avatar_20",
    type: "avatar",
    name: "Ghost",
    description: "Invisible progress.",
    price: 6666,
    value:
      "https://api.dicebear.com/9.x/avataaars/svg?seed=Ghost&backgroundColor=d1d4f9&skinColor=f8fdff",
  },
  {
    id: "avatar_21",
    type: "avatar",
    name: "Alien",
    description: "Out of this world.",
    price: 7000,
    value:
      "https://api.dicebear.com/9.x/avataaars/svg?seed=Alien&backgroundColor=b6e3f4&skinColor=614335",
  },
  {
    id: "avatar_22",
    type: "avatar",
    name: "Zombie",
    description: "Never stops working.",
    price: 8000,
    value:
      "https://api.dicebear.com/9.x/avataaars/svg?seed=Zombie&backgroundColor=c0aede&skinColor=d08b5b",
  },
];

export const MOCK_TASKS = [
  {
    id: "1",
    title: "Complete Project Proposal",
    description: "Draft the initial proposal for the client meeting on Friday.",
    date: new Date().toISOString().split("T")[0],
    time: "14:00",
    priority: "High",
    category: "Work",
    feeling: "Confident",
    completed: false,
    reminder: true,
    subtasks: [
      { id: "s1", title: "Research competitors", completed: true },
      { id: "s2", title: "Draft outline", completed: false },
    ],
    xpReward: 100,
    createdAt: Date.now(),
  },
  {
    id: "2",
    title: "Morning Jog",
    description: "Run 5km in the park.",
    date: new Date().toISOString().split("T")[0],
    time: "07:00",
    priority: "Medium",
    category: "Health",
    feeling: "Excited",
    completed: true,
    reminder: false,
    subtasks: [],
    xpReward: 50,
    createdAt: Date.now() - 86400000,
  },
  {
    id: "3",
    title: "Read React Documentation",
    description: "Focus on new hooks and patterns.",
    date: new Date(Date.now() + 86400000).toISOString().split("T")[0],
    time: "20:00",
    priority: "Low",
    category: "Learning",
    feeling: "Neutral",
    completed: false,
    reminder: true,
    subtasks: [],
    xpReward: 30,
    createdAt: Date.now() - 100000,
  },
];
