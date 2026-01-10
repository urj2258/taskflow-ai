import React, { useState, useEffect, useMemo } from "react";
import {
  Home,
  ListTodo,
  BarChart2,
  User as UserIcon,
  Plus,
  Search,
  Bell,
  LogOut,
  Brain,
  Trophy,
  Timer,
  Calendar as CalendarIcon,
  LayoutList,
  ShoppingBag,
  Download,
  Coins,
  Check,
  X,
  ShieldCheck,
  AlertCircle,
  Eye,
  EyeOff,
  Loader2,
  Sparkles,
  BookOpen,
} from "lucide-react";
import { Task, FilterType, User, Habit, StoreItem } from "./types";
import { XP_PER_LEVEL, STORE_ITEMS } from "./constants";
import {
  getHabits,
  addHabit,
  deleteHabit,
  toggleHabitForToday,
  loginUser,
  registerUser,
  updateUserProfile,
  getTasks,
  saveTask,
  deleteTask,
  toggleTaskCompletion,
  getWeeklyStats,
  saveFocusSession,
  purchaseStoreItem,
  getStoreItems,
} from "./services/taskService";
import { TaskCard } from "./components/TaskCard";
import { TaskModal } from "./components/TaskModal";
import { Button } from "./components/Button";
import { Pomodoro } from "./components/Pomodoro";
import { Stopwatch } from "./components/Stopwatch";
import { HabitTracker } from "./components/HabitTracker";
import { CalendarView } from "./components/CalendarView";
import { XPStore } from "./components/XPStore";
import { Journal } from "./components/Journal";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

// --- Haptic Feedback Helper ---
const triggerHaptic = (type: "light" | "medium" | "success") => {
  if (!window.navigator.vibrate) return;
  if (type === "light") window.navigator.vibrate(10);
  if (type === "medium") window.navigator.vibrate(20);
  if (type === "success") window.navigator.vibrate([20, 50, 20]);
};

// --- Splash Screen Component ---
const SplashScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-900 overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute top-[-10%] right-[-10%] w-[70%] h-[70%] bg-primary/20 rounded-full blur-[120px] animate-pulse"></div>
      <div
        className="absolute bottom-[-10%] left-[-10%] w-[70%] h-[70%] bg-secondary/20 rounded-full blur-[120px] animate-pulse"
        style={{ animationDelay: "1s" }}
      ></div>

      <div className="relative z-10 flex flex-col items-center">
        {/* Animated Logo Container */}
        <div className="w-24 h-24 bg-gradient-to-tr from-primary to-secondary rounded-[2.5rem] flex items-center justify-center text-white shadow-2xl shadow-primary/20 animate-in zoom-in duration-700 spin-in-12">
          <ListTodo size={48} className="animate-pulse" />
        </div>

        {/* App Branding */}
        <div className="mt-8 text-center space-y-2 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
          <h1 className="text-4xl font-extrabold text-white tracking-tighter">
            Task <span className="text-primary">Manager</span>
          </h1>
          <p className="text-slate-400 font-medium tracking-widest uppercase text-[10px]">
            Organize Your Life with AI
          </p>
        </div>

        {/* Loading Progress Indicator */}
        <div className="mt-12 w-48 h-1.5 bg-white/5 rounded-full overflow-hidden relative">
          <div className="h-full bg-gradient-to-r from-primary to-secondary w-full absolute animate-[shimmer_2s_infinite] origin-left"></div>
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          0% { transform: scaleX(0); opacity: 0.1; }
          50% { transform: scaleX(0.7); opacity: 1; }
          100% { transform: scaleX(1); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

// --- Authentication Screen ---
const AuthScreen: React.FC<{ onLogin: (user: User) => void }> = ({
  onLogin,
}) => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [avatar, setAvatar] = useState(
    STORE_ITEMS.filter((i) => i.type === "avatar")[0].value,
  );

  // Password Validation
  const passwordCriteria = useMemo(
    () => ({
      length: password.length >= 6,
      number: /\d/.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    }),
    [password],
  );

  const passwordStrength = useMemo(() => {
    const score = Object.values(passwordCriteria).filter(Boolean).length;
    if (score === 0)
      return { label: "None", color: "bg-slate-200", width: "0%" };
    if (score === 1)
      return { label: "Weak", color: "bg-red-400", width: "33%" };
    if (score === 2)
      return { label: "Medium", color: "bg-orange-400", width: "66%" };
    return { label: "Strong", color: "bg-green-500", width: "100%" };
  }, [passwordCriteria]);

  const passwordsMatch =
    password === confirmPassword && confirmPassword.length > 0;

  const canSubmit = isLogin
    ? email.includes("@") && password.length > 0
    : name.length > 1 &&
    email.includes("@") &&
    passwordCriteria.length &&
    passwordCriteria.number &&
    passwordCriteria.special &&
    passwordsMatch;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;

    setLoading(true);
    setError(null);
    triggerHaptic("medium");

    try {
      let authData;
      if (isLogin) {
        authData = await loginUser({ email, password });
      } else {
        authData = await registerUser({ name, email, password, avatar });
      }

      if (authData && authData.token) {
        localStorage.setItem("stp_token", authData.token);
        onLogin(authData.user);
        triggerHaptic("success");
      }
    } catch (err: any) {
      let msg = err.message || "Authentication failed";
      if (msg === "Failed to fetch") {
        msg = "Unable to connect to server. Please try again later.";
      }
      setError(msg);
      triggerHaptic("light"); // Error haptic?
    } finally {
      setLoading(false);
    }
  };

  const avatars = STORE_ITEMS.filter((i) => i.type === "avatar");

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center p-4 relative overflow-hidden transition-colors duration-300">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-secondary/15 rounded-full blur-[120px] opacity-40"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-primary/10 rounded-full blur-[120px] opacity-40"></div>
      </div>

      <div className="glass-panel w-full max-w-md p-8 rounded-[2.5rem] animate-in fade-in zoom-in duration-500 z-10 relative">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-tr from-secondary to-teal-400 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg shadow-secondary/20 transform rotate-3">
            <ListTodo size={32} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">
            Task Manager
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            {isLogin
              ? "Welcome back! Let's get things done."
              : "Join our community of planners."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-300 px-4 py-3 rounded-2xl text-sm font-medium flex items-center gap-2 animate-in slide-in-from-top-2">
              <AlertCircle size={16} />
              {error}
            </div>
          )}
          {!isLogin && (
            <div className="animate-in slide-in-from-top-4 duration-300 space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">
                  Choose your Avatar
                </label>
                <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar px-1">
                  {avatars.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setAvatar(item.value);
                        triggerHaptic("light");
                      }}
                      className={`w-14 h-14 rounded-full shrink-0 border-2 transition-all p-0.5 ${avatar === item.value
                          ? "border-primary bg-primary/10 scale-110 shadow-md"
                          : "border-transparent hover:border-slate-200"
                        }`}
                    >
                      <img
                        src={item.value}
                        alt={item.name}
                        className="w-full h-full rounded-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-white focus:ring-2 focus:ring-primary/20 transition-all outline-none dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                  placeholder="e.g. Alex Johnson"
                />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-white focus:ring-2 focus:ring-primary/20 transition-all outline-none dark:bg-slate-800 dark:border-slate-700 dark:text-white"
              placeholder="alex@example.com"
            />
          </div>

          <div className="space-y-1 relative">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-white focus:ring-2 focus:ring-primary/20 transition-all outline-none dark:bg-slate-800 dark:border-slate-700 dark:text-white pr-12"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {!isLogin && password.length > 0 && (
              <div className="px-1 pt-2 space-y-2 animate-in fade-in duration-300">
                <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ${passwordStrength.color}`}
                    style={{ width: passwordStrength.width }}
                  ></div>
                </div>
                <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-tight">
                  <span className="text-slate-400">
                    Strength:{" "}
                    <span
                      className={
                        passwordStrength.label === "Strong"
                          ? "text-green-500"
                          : "text-orange-400"
                      }
                    >
                      {passwordStrength.label}
                    </span>
                  </span>
                  <div className="flex gap-2">
                    <span
                      className={`flex items-center gap-0.5 ${passwordCriteria.length ? "text-green-500" : "text-slate-300"}`}
                    >
                      {passwordCriteria.length ? (
                        <Check size={10} />
                      ) : (
                        <AlertCircle size={10} />
                      )}{" "}
                      6+
                    </span>
                    <span
                      className={`flex items-center gap-0.5 ${passwordCriteria.number ? "text-green-500" : "text-slate-300"}`}
                    >
                      {passwordCriteria.number ? (
                        <Check size={10} />
                      ) : (
                        <AlertCircle size={10} />
                      )}{" "}
                      Num
                    </span>
                    <span
                      className={`flex items-center gap-0.5 ${passwordCriteria.special ? "text-green-500" : "text-slate-300"}`}
                    >
                      {passwordCriteria.special ? (
                        <Check size={10} />
                      ) : (
                        <AlertCircle size={10} />
                      )}{" "}
                      Spec
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {!isLogin && (
            <div className="space-y-1 animate-in slide-in-from-top-2 duration-300">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className={`w-full px-4 py-3 rounded-2xl bg-slate-50 border text-slate-900 placeholder-slate-400 focus:bg-white focus:ring-2 focus:ring-primary/20 transition-all outline-none dark:bg-slate-800 dark:text-white ${confirmPassword.length > 0
                      ? passwordsMatch
                        ? "border-green-200 dark:border-green-900"
                        : "border-red-200 dark:border-red-900"
                      : "border-slate-200 dark:border-slate-700"
                    }`}
                  placeholder="••••••••"
                />
                {confirmPassword.length > 0 && (
                  <div className="absolute right-4 top-1/2 -translate-y-1/2">
                    {passwordsMatch ? (
                      <div className="bg-green-100 dark:bg-green-900/50 p-1 rounded-full">
                        <Check
                          size={14}
                          className="text-green-600 dark:text-green-400"
                        />
                      </div>
                    ) : (
                      <div className="bg-red-100 dark:bg-red-900/50 p-1 rounded-full">
                        <X
                          size={14}
                          className="text-red-600 dark:text-red-400"
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>
              {confirmPassword.length > 0 && !passwordsMatch && (
                <p className="text-[10px] text-red-500 font-bold ml-1 animate-in fade-in">
                  Passwords do not match
                </p>
              )}
            </div>
          )}

          <Button
            type="submit"
            fullWidth
            className="mt-6 shadow-xl shadow-primary/20 py-4 text-lg"
            disabled={loading || !canSubmit}
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <Loader2 className="animate-spin" size={20} />
                Processing...
              </div>
            ) : isLogin ? (
              "Sign In"
            ) : (
              "Create Account"
            )}
          </Button>
        </form>

        <div className="mt-8 text-center border-t border-slate-100 dark:border-slate-800 pt-6">
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              triggerHaptic("light");
              setPassword("");
              setConfirmPassword("");
              setName("");
              setError(null);
            }}
            className="text-sm text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors font-bold"
          >
            {isLogin
              ? "Don't have an account? Sign up"
              : "Already have an account? Sign in"}
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Main App Component ---
export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [habits, setHabits] = useState<Habit[]>([]);
  const [filter, setFilter] = useState<FilterType>(FilterType.ALL);
  const [activeTab, setActiveTab] = useState<
    "home" | "tasks" | "focus" | "stats" | "store" | "profile" | "journal"
  >("home");
  const [focusMode, setFocusMode] = useState<"pomodoro" | "stopwatch">(
    "pomodoro",
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [darkMode, setDarkMode] = useState(false);
  const [xpGained, setXpGained] = useState<number | null>(null);
  const [storeItems, setStoreItems] = useState<StoreItem[]>([]);

  const [viewMode, setViewMode] = useState<"list" | "calendar">("list");
  const [calendarSelectedDate, setCalendarSelectedDate] = useState<
    string | null
  >(null);

  useEffect(() => {
    // Initial loading sequence
    const initTimer = setTimeout(() => {
      setShowSplash(false);
      triggerHaptic("light");
    }, 2500);

    const savedUser = localStorage.getItem("stp_user");
    const token = localStorage.getItem("stp_token");

    if (savedUser && token) {
      const parsedUser = JSON.parse(savedUser);
      if (!parsedUser.unlockedItems) parsedUser.unlockedItems = [];
      setUser(parsedUser);
      // Refresh data
      getTasks().then(setTasks);
      getHabits().then(setHabits);
      getStoreItems().then(setStoreItems);

      // Fetch fresh user data to ensure points are synced
      import("./services/taskService").then(({ getUser }) => {
        getUser()
          .then((freshUser: User) => {
            setUser(freshUser);
            localStorage.setItem("stp_user", JSON.stringify(freshUser));
          })
          .catch(console.error);
      });
    }

    if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setDarkMode(true);
    }

    return () => clearTimeout(initTimer);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    if (user && user.activeTheme) {
      // Look in fetched store items first, then fallback to constants if needed (though should be same)
      const themeItem =
        storeItems.find((i) => i.id === user.activeTheme) ||
        STORE_ITEMS.find((i) => i.id === user.activeTheme);
      if (themeItem) {
        document.documentElement.style.setProperty(
          "--color-primary",
          themeItem.value,
        );
        if (themeItem.secondaryValue) {
          document.documentElement.style.setProperty(
            "--color-secondary",
            themeItem.secondaryValue,
          );
        }
      }
    }
  }, [darkMode, user?.activeTheme]);

  const handleLogin = (newUser: User) => {
    setUser(newUser);
    localStorage.setItem("stp_user", JSON.stringify(newUser));
    // Load initial data for this user
    getTasks().then(setTasks);
    getHabits().then(setHabits);
    getStoreItems().then(setStoreItems);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("stp_user");
    localStorage.removeItem("stp_token");
    document.documentElement.style.removeProperty("--color-primary");
    document.documentElement.style.removeProperty("--color-secondary");
  };

  // updateUserXP removed

  const handleStorePurchase = async (item: StoreItem) => {
    if (!user) return;
    if (user.points < item.price) {
      alert("You need more points for this!");
      return;
    }

    try {
      const result = await purchaseStoreItem(item.id);
      // result = { success, user, unlockedItemIds }

      setUser(result.user);
      localStorage.setItem("stp_user", JSON.stringify(result.user));

      const audio = new Audio(
        "https://assets.mixkit.co/sfx/preview/mixkit-winning-chimes-2015.mp3",
      );
      audio.play().catch(console.error);
      triggerHaptic("success");
      alert(`You've got the ${item.name}!`);
    } catch (error) {
      console.error(error);
      alert("Purchase failed. Please try again.");
    }
  };

  const handleSessionComplete = (earnedPoints: number) => {
    if (!user) return;

    setXpGained(earnedPoints); // Re-use toast

    const newPoints = user.points + earnedPoints;

    // Optimistic or just wait for backend sync?
    // Since we don't have full backend user response from here (passed from child), we optimistically update.
    // Ideally child passes the updated user.
    // For now:
    const updatedUser = { ...user, points: newPoints };
    setUser(updatedUser);
    localStorage.setItem("stp_user", JSON.stringify(updatedUser));
  };

  const handleStoreEquip = (item: StoreItem) => {
    if (!user) return;
    triggerHaptic("light");

    let updatedUser = { ...user };

    if (item.type === "theme") {
      updatedUser.activeTheme = item.id;
    } else if (item.type === "avatar") {
      updatedUser.avatar = item.value;
    }

    setUser(updatedUser);
    localStorage.setItem("stp_user", JSON.stringify(updatedUser));
  };

  const handleExportData = () => {
    triggerHaptic("medium");
    const data = {
      user,
      tasks,
      habits,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `my-tasks-backup-${new Date().toISOString().split("T")[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleTaskSave = async (task: Task) => {
    triggerHaptic("medium");
    const updatedTasks = await saveTask(task);
    setTasks(updatedTasks);
    setEditingTask(null);
  };

  const handleTaskDelete = async (id: string) => {
    triggerHaptic("medium");
    const updatedTasks = await deleteTask(id);
    setTasks(updatedTasks);
  };

  const handleTaskToggle = async (id: string) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;

    // Optimistically update UI immediately
    const originalTasks = [...tasks];
    const originalUser = { ...user! };

    // Determine if we should optimistically award points
    const isCompleting = !task.completed;
    const shouldAwardPoints = isCompleting && !task.rewardsGiven;
    const pointsToAdd = shouldAwardPoints ? task.pointReward || 50 : 0;

    // Optimistic Task Update
    // We must also mark rewardsGiven=true optimistically so subsequent toggles don't add more points
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
            ...t,
            completed: isCompleting,
            rewardsGiven: shouldAwardPoints ? true : t.rewardsGiven,
          }
          : t,
      ),
    );

    // Optimistic User Update (Points)
    if (shouldAwardPoints) {
      const optimisticUser = { ...user!, points: user!.points + pointsToAdd };
      setUser(optimisticUser);

      triggerHaptic("success");
      setXpGained(pointsToAdd);

      // Play sound immediately
      const audio = new Audio(
        "https://assets.mixkit.co/sfx/preview/mixkit-unlock-game-notification-253.mp3",
      );
      audio.play().catch(() => { });
    } else {
      triggerHaptic("medium");
    }

    try {
      // Background sync
      const res = await toggleTaskCompletion(id);

      // Update with authoritative server state only if needed
      // To strictly prevent double-counting or drift, we can sync the user object if returned.
      if (res.user) {
        localStorage.setItem("stp_user", JSON.stringify(res.user));
        // We keep our optimistic user state unless there's a huge discrepancy,
        // but strictly speaking, the server is the source of truth.
        // To avoid visual jumps, we might check if points differ significantly.
        // For now, let's effectively "confirm" it.
        setUser(res.user);
      }
    } catch (error) {
      console.error("Toggle error", error);
      // Revert on failure
      setTasks(originalTasks);
      setUser(originalUser);
      setXpGained(null);
      alert("Sync failed. Reverting changes.");
    }

    // Hide XP toast after delay
    if (shouldAwardPoints) {
      setTimeout(() => setXpGained(null), 2000);
    }
  };

  const handleHabitAdd = async (title: string) => {
    triggerHaptic("medium");
    const newHabits = await addHabit(title);
    setHabits(newHabits);
  };
  const handleHabitDelete = async (id: string) => {
    triggerHaptic("light");
    const newHabits = await deleteHabit(id);
    setHabits(newHabits);
  };
  const handleHabitToggle = async (id: string) => {
    const newHabits = await toggleHabitForToday(id);
    setHabits(newHabits);
    const habit = newHabits.find((h) => h.id === id);
    const today = new Date().toISOString().split("T")[0];
    if (habit && habit.completedDates.includes(today)) {
      triggerHaptic("medium");
    } else {
      triggerHaptic("light");
    }
  };

  const filteredTasks = tasks.filter((t) => {
    if (calendarSelectedDate) {
      return t.date === calendarSelectedDate;
    }
    if (filter === FilterType.ALL) return true;
    if (filter === FilterType.COMPLETED) return t.completed;
    if (filter === FilterType.UPCOMING) return new Date(t.date) > new Date();
    if (filter === FilterType.TODAY) {
      const today = new Date().toISOString().split("T")[0];
      return t.date === today;
    }
    return true;
  });

  const completionRate =
    tasks.length > 0
      ? Math.round(
        (tasks.filter((t) => t.completed).length / tasks.length) * 100,
      )
      : 0;
  const weeklyStats = getWeeklyStats(tasks);

  const xpCurrentLevelStart = user ? (user.level - 1) * XP_PER_LEVEL : 0;
  const xpProgress = user
    ? ((user.xp - xpCurrentLevelStart) / XP_PER_LEVEL) * 100
    : 0;

  if (showSplash) {
    return <SplashScreen />;
  }

  if (!user) {
    return <AuthScreen onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-dark transition-colors duration-500 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-secondary/20 rounded-full blur-[150px] opacity-30 dark:opacity-10 transition-colors duration-500"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[150px] opacity-20 dark:opacity-5 transition-colors duration-500"></div>
      </div>

      {xpGained && (
        <div className="fixed top-20 right-10 z-50 animate-in fade-in slide-in-from-bottom-5 duration-700 pointer-events-none">
          <div className="bg-primary text-white font-bold px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
            <Trophy size={16} /> +{xpGained} Points
          </div>
        </div>
      )}

      {/* Sidebar for Desktop Only */}
      <aside className="hidden md:flex flex-col w-64 glass-panel z-20 py-6 px-4 m-4 rounded-3xl h-[calc(100vh-2rem)] border-white/40 bg-white/70">
        <div className="flex items-center gap-3 px-2 mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-secondary to-teal-400 flex items-center justify-center text-white shadow-lg shadow-secondary/20">
            <ListTodo size={20} />
          </div>
          <span className="font-bold text-lg dark:text-white tracking-tight text-slate-800">
            TaskPlanner
          </span>
        </div>

        <div className="flex items-center gap-3 mb-2">
          <img
            src={user.avatar}
            className="w-10 h-10 rounded-full border border-white"
            alt="profile"
          />
          <div>
            <div className="text-sm font-bold text-slate-800 dark:text-white">
              {user.name}
            </div>
            <div className="text-xs text-slate-500 flex items-center gap-1">
              <Coins size={10} className="text-primary" />
              {user.points} Points
            </div>
          </div>
        </div>

        <nav className="space-y-2 flex-1">
          {[
            { id: "home", icon: Home, label: "Dashboard" },
            { id: "tasks", icon: ListTodo, label: "My Tasks" },
            { id: "journal", icon: BookOpen, label: "Write About Today" },
            { id: "focus", icon: Brain, label: "Focus Timer" },
            { id: "stats", icon: BarChart2, label: "My Progress" },
            { id: "store", icon: ShoppingBag, label: "Rewards Shop" },
            { id: "profile", icon: UserIcon, label: "My Profile" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id as any);
                triggerHaptic("light");
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium ${activeTab === item.id
                  ? "bg-primary/10 text-primary dark:bg-primary/20 dark:text-orange-400 shadow-sm"
                  : "text-slate-500 hover:bg-slate-100/80 dark:text-slate-400 dark:hover:bg-white/5"
                }`}
            >
              <item.icon size={20} />
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="flex-1 flex flex-col h-full overflow-hidden relative z-10">
        <header className="h-20 flex items-center justify-between px-6 md:px-8 z-10 sticky top-0">
          <div className="md:hidden font-bold text-xl text-slate-800 dark:text-white flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-secondary to-teal-400 flex items-center justify-center text-white">
              <ListTodo size={18} />
            </div>
            Planner
          </div>
          <div className="hidden md:block">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white capitalize">
              {activeTab === "focus"
                ? "Focus Timer"
                : activeTab === "store"
                  ? "Rewards Shop"
                  : activeTab === "stats"
                    ? "My Progress"
                    : activeTab === "journal"
                      ? "Daily Journal"
                      : activeTab}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="glass-panel p-1 rounded-full flex">
              <button
                onClick={() => {
                  setDarkMode(!darkMode);
                  triggerHaptic("light");
                }}
                className="p-2 rounded-full hover:bg-slate-100/50 dark:hover:bg-slate-800 transition-colors text-slate-500"
              >
                {darkMode ? "☀️" : "🌙"}
              </button>
            </div>
            <div
              className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden border-2 border-white dark:border-slate-700 shadow-md cursor-pointer"
              onClick={() => {
                setActiveTab("profile");
                triggerHaptic("light");
              }}
            >
              <img
                src={user.avatar}
                alt="User"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8 pb-32 md:pb-8">
          {activeTab === "home" && (
            <div className="space-y-6 max-w-5xl mx-auto">
              <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-secondary to-primary p-8 text-white shadow-2xl shadow-secondary/30">
                <div className="relative z-10">
                  <h1 className="text-3xl font-bold mb-2">
                    Hi, {user.name.split(" ")[0]}! 👋
                  </h1>
                  <p className="text-white/90 mb-6">
                    You have {tasks.filter((t) => !t.completed).length} tasks
                    waiting. Keep up your {user.streak} day streak!
                  </p>
                  <div className="flex gap-3">
                    <Button
                      variant="secondary"
                      onClick={() => {
                        setEditingTask(null);
                        setActiveTab("tasks");
                        setIsModalOpen(true);
                        triggerHaptic("light");
                      }}
                      className="shadow-lg shadow-black/5 border-0 bg-white/90 backdrop-blur-md text-secondary"
                    >
                      Add New Task
                    </Button>
                    <button
                      onClick={() => {
                        setActiveTab("focus");
                        triggerHaptic("light");
                      }}
                      className="px-6 py-3 rounded-xl font-semibold bg-white/20 hover:bg-white/30 text-white transition-all backdrop-blur-md border border-white/20"
                    >
                      Start Timer
                    </button>
                    <button
                      onClick={() => {
                        setActiveTab("journal");
                        triggerHaptic("light");
                      }}
                      className="px-4 py-3 rounded-xl font-semibold bg-white/20 hover:bg-white/30 text-white transition-all backdrop-blur-md border border-white/20 flex items-center gap-2"
                    >
                      <BookOpen size={18} /> Journal
                    </button>
                  </div>
                </div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="glass-card p-6 rounded-[2rem]">
                      <h3 className="font-bold text-slate-800 dark:text-white mb-4">
                        Daily Goal
                      </h3>
                      <div className="flex items-center gap-4">
                        <div className="relative w-24 h-24 flex items-center justify-center">
                          <svg className="w-full h-full -rotate-90">
                            <circle
                              cx="48"
                              cy="48"
                              r="40"
                              stroke="currentColor"
                              strokeWidth="8"
                              fill="transparent"
                              className="text-slate-200 dark:text-slate-700"
                            />
                            <circle
                              cx="48"
                              cy="48"
                              r="40"
                              stroke="currentColor"
                              strokeWidth="8"
                              fill="transparent"
                              strokeDasharray={251.2}
                              strokeDashoffset={
                                251.2 - (251.2 * completionRate) / 100
                              }
                              className="text-primary transition-all duration-1000 ease-out"
                              strokeLinecap="round"
                            />
                          </svg>
                          <span className="absolute text-xl font-bold text-slate-800 dark:text-white">
                            {completionRate}%
                          </span>
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between mb-1">
                            <div className="text-xs text-slate-400 uppercase font-bold tracking-tighter">
                              Done
                            </div>
                            <div className="font-bold text-slate-800 dark:text-white">
                              {tasks.filter((t) => t.completed).length}
                            </div>
                          </div>
                          <div className="flex justify-between">
                            <div className="text-xs text-slate-400 uppercase font-bold tracking-tighter">
                              Left
                            </div>
                            <div className="font-bold text-slate-800 dark:text-white">
                              {tasks.filter((t) => !t.completed).length}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="glass-card p-6 rounded-[2rem]">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-slate-800 dark:text-white">
                          Upcoming
                        </h3>
                        <button
                          onClick={() => {
                            setActiveTab("tasks");
                            triggerHaptic("light");
                          }}
                          className="text-xs text-primary font-bold hover:underline"
                        >
                          View All
                        </button>
                      </div>
                      <div className="space-y-3">
                        {tasks
                          .filter((t) => !t.completed)
                          .slice(0, 2)
                          .map((task) => (
                            <div
                              key={task.id}
                              className="flex items-center gap-3 p-2.5 rounded-2xl bg-white/40 dark:bg-white/5 hover:bg-white/60 transition-colors cursor-pointer border border-transparent hover:border-white/40"
                              onClick={() => {
                                setEditingTask(task);
                                setIsModalOpen(true);
                                triggerHaptic("light");
                              }}
                            >
                              <div
                                className={`w-1.5 h-8 rounded-full bg-secondary`}
                              ></div>
                              <div className="flex-1 min-w-0">
                                <div className="font-medium text-sm dark:text-slate-200 truncate">
                                  {task.title}
                                </div>
                                <div className="text-xs text-slate-400">
                                  {task.time}
                                </div>
                              </div>
                            </div>
                          ))}
                        {tasks.filter((t) => !t.completed).length === 0 && (
                          <div className="text-center py-4 text-slate-400 text-xs font-bold">
                            All caught up! ☕
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="glass-card p-6 rounded-[2rem] h-64">
                    <h3 className="font-bold text-slate-800 dark:text-white mb-4">
                      Weekly History
                    </h3>
                    <div className="h-44 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={weeklyStats}>
                          <XAxis
                            dataKey="day"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "#94A3B8", fontSize: 12 }}
                          />
                          <Tooltip
                            cursor={{ fill: "transparent" }}
                            contentStyle={{
                              borderRadius: "12px",
                              border: "none",
                              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                            }}
                          />
                          <Bar
                            dataKey="completed"
                            fill="#FF9F43"
                            radius={[4, 4, 4, 4]}
                            barSize={16}
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-1">
                  <div className="glass-card p-6 rounded-[2rem] h-full flex flex-col justify-center items-center text-center space-y-4 bg-gradient-to-br from-indigo-500 to-purple-600 text-white relative overflow-hidden">
                    <div className="relative z-10 space-y-4">
                      <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto backdrop-blur-md border border-white/20">
                        <BookOpen size={32} className="text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-1">
                          Write About Today
                        </h3>
                        <p className="text-white/80 text-sm px-4">
                          Reflect on your progress and earn points.
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          setActiveTab("journal");
                          triggerHaptic("medium");
                        }}
                        className="px-6 py-3 bg-white text-indigo-600 rounded-xl font-bold hover:bg-indigo-50 transition-colors shadow-lg"
                      >
                        Open Journal
                      </button>
                    </div>
                    {/* Decor */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/3"></div>
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-black/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/3"></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "tasks" && (
            <div className="max-w-3xl mx-auto">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <div className="relative w-full sm:w-auto flex-1">
                    <Search
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      type="text"
                      placeholder="Find a task..."
                      className="pl-10 pr-4 py-3 rounded-2xl bg-white dark:bg-dark-surface border border-slate-200 dark:border-slate-700 shadow-sm focus:ring-2 focus:ring-primary/20 w-full sm:w-64 dark:text-white outline-none"
                    />
                  </div>
                  <div className="flex bg-white dark:bg-dark-surface p-1 rounded-xl border border-slate-200 dark:border-slate-700">
                    <button
                      onClick={() => {
                        setViewMode("list");
                        setCalendarSelectedDate(null);
                        triggerHaptic("light");
                      }}
                      className={`p-2 rounded-lg transition-colors ${viewMode === "list" ? "bg-slate-100 dark:bg-slate-700 text-primary" : "text-slate-400"}`}
                    >
                      <LayoutList size={20} />
                    </button>
                    <button
                      onClick={() => {
                        setViewMode("calendar");
                        triggerHaptic("light");
                      }}
                      className={`p-2 rounded-lg transition-colors ${viewMode === "calendar" ? "bg-slate-100 dark:bg-slate-700 text-primary" : "text-slate-400"}`}
                    >
                      <CalendarIcon size={20} />
                    </button>
                  </div>
                </div>

                <div className="flex gap-2 overflow-x-auto pb-2 w-full sm:w-auto no-scrollbar">
                  {Object.values(FilterType).map((f) => (
                    <button
                      key={f}
                      onClick={() => {
                        setFilter(f);
                        triggerHaptic("light");
                      }}
                      className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-colors ${filter === f
                          ? "bg-slate-800 text-white dark:bg-white dark:text-slate-900 shadow-md"
                          : "bg-white dark:bg-dark-surface text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700"
                        }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              {viewMode === "calendar" ? (
                <div className="space-y-4">
                  <CalendarView
                    tasks={tasks}
                    onDateSelect={(date) => {
                      setCalendarSelectedDate(date);
                      triggerHaptic("light");
                    }}
                    selectedDate={calendarSelectedDate}
                  />
                  {calendarSelectedDate && (
                    <div className="animate-in slide-in-from-bottom-5 fade-in duration-300">
                      <h4 className="font-bold text-slate-700 dark:text-slate-300 mb-3 flex items-center justify-between">
                        <span>Tasks for {calendarSelectedDate}</span>
                        <button
                          onClick={() => {
                            setCalendarSelectedDate(null);
                            triggerHaptic("light");
                          }}
                          className="text-xs text-primary font-bold"
                        >
                          Show All Days
                        </button>
                      </h4>
                      <div className="space-y-1">
                        {filteredTasks.length > 0 ? (
                          filteredTasks.map((task) => (
                            <TaskCard
                              key={task.id}
                              task={task}
                              onToggle={handleTaskToggle}
                              onClick={(t) => {
                                setEditingTask(t);
                                setIsModalOpen(true);
                                triggerHaptic("light");
                              }}
                            />
                          ))
                        ) : (
                          <div className="text-center py-8 text-slate-400 font-medium italic">
                            No tasks planned for today.
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-1">
                  {filteredTasks.length > 0 ? (
                    filteredTasks.map((task) => (
                      <TaskCard
                        key={task.id}
                        task={task}
                        onToggle={handleTaskToggle}
                        onClick={(t) => {
                          setEditingTask(t);
                          setIsModalOpen(true);
                          triggerHaptic("light");
                        }}
                      />
                    ))
                  ) : (
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                      <div className="w-24 h-24 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center mb-4 shadow-sm border border-slate-100 dark:border-slate-700">
                        <ListTodo
                          size={40}
                          className="text-slate-300 dark:text-slate-600"
                        />
                      </div>
                      <h3 className="text-lg font-bold text-slate-800 dark:text-white">
                        Nothing to see here
                      </h3>
                      <p className="text-slate-500 dark:text-slate-400">
                        Add a task to get started!
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {activeTab === "focus" && (
            <div className="max-w-2xl mx-auto">
              <div className="glass-card rounded-[3rem] p-8 text-center mb-8 relative overflow-hidden transition-all">
                <div className="relative z-20 flex justify-center mb-6">
                  <div className="flex bg-slate-100 dark:bg-white/10 p-1 rounded-2xl">
                    <button
                      onClick={() => {
                        setFocusMode("pomodoro");
                        triggerHaptic("light");
                      }}
                      className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${focusMode === "pomodoro" ? "bg-white text-primary shadow-sm dark:bg-dark-surface" : "text-slate-400"}`}
                    >
                      Relaxed Timer
                    </button>
                    <button
                      onClick={() => {
                        setFocusMode("stopwatch");
                        triggerHaptic("light");
                      }}
                      className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${focusMode === "stopwatch" ? "bg-white text-primary shadow-sm dark:bg-dark-surface" : "text-slate-400"}`}
                    >
                      Counting Up
                    </button>
                  </div>
                </div>

                <div className="relative z-10 min-h-[400px]">
                  {focusMode === "pomodoro" ? (
                    <Pomodoro onSessionComplete={handleSessionComplete} />
                  ) : (
                    <Stopwatch />
                  )}
                </div>
              </div>

              <div className="glass-card p-6 rounded-3xl">
                <h3 className="font-bold text-slate-800 dark:text-white mb-4 italic">
                  Concentrate on this:
                </h3>
                {tasks
                  .filter((t) => !t.completed && t.priority === "High")
                  .slice(0, 1)
                  .map((task) => (
                    <div
                      key={task.id}
                      className="p-4 bg-slate-50 dark:bg-slate-700 rounded-2xl border border-primary/20 flex items-center justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 rounded-full bg-red-400"></div>
                          <span className="font-bold dark:text-white">
                            {task.title}
                          </span>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        className="px-4 py-2 text-xs"
                        onClick={() => {
                          setEditingTask(task);
                          setIsModalOpen(true);
                          triggerHaptic("light");
                        }}
                      >
                        Change Task
                      </Button>
                    </div>
                  ))}
                {tasks.filter((t) => !t.completed && t.priority === "High")
                  .length === 0 && (
                    <p className="text-slate-400 text-sm text-center font-medium">
                      Pick an important task to start the timer!
                    </p>
                  )}
              </div>
            </div>
          )}

          {activeTab === "store" && (
            <XPStore
              user={user}
              items={(storeItems.length > 0 ? storeItems : STORE_ITEMS).sort(
                (a, b) => a.price - b.price,
              )}
              onPurchase={handleStorePurchase}
              onEquip={handleStoreEquip}
            />
          )}

          {/* Persist Journal for instant loading */}
          <div
            style={{ display: activeTab === "journal" ? "block" : "none" }}
            className={
              activeTab === "journal"
                ? "animate-in fade-in zoom-in duration-300"
                : ""
            }
          >
            <Journal
              user={user}
              onUpdateUser={setUser}
              onReward={(points) => {
                setXpGained(points);
                triggerHaptic("success");
                setTimeout(() => setXpGained(null), 2000);
              }}
            />
          </div>

          {activeTab === "stats" && (
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="glass-card p-6 rounded-[2rem]">
                <h3 className="font-bold text-lg text-slate-800 dark:text-white mb-6">
                  How I'm doing
                </h3>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={weeklyStats}>
                      <XAxis
                        dataKey="day"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: "#94A3B8", fontSize: 12 }}
                      />
                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: "#94A3B8", fontSize: 12 }}
                      />
                      <Tooltip
                        cursor={{ fill: "transparent" }}
                        contentStyle={{
                          borderRadius: "16px",
                          border: "none",
                          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                          background: "rgba(255,255,255,0.9)",
                        }}
                      />
                      <Bar
                        dataKey="completed"
                        fill="#FF9F43"
                        radius={[4, 4, 4, 4]}
                        barSize={20}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  {
                    label: "Completed",
                    val: tasks.filter((t) => t.completed).length,
                  },
                  {
                    label: "Waiting",
                    val: tasks.filter((t) => !t.completed).length,
                  },
                  {
                    label: "Late",
                    val: tasks.filter(
                      (t) => !t.completed && new Date(t.date) < new Date(),
                    ).length,
                  },
                  { label: "Total", val: tasks.length },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="glass-card p-4 rounded-3xl text-center"
                  >
                    <div className="text-2xl font-bold text-slate-800 dark:text-white mb-1">
                      {item.val}
                    </div>
                    <div className="text-xs text-slate-500 uppercase font-bold tracking-tight">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "profile" && (
            <div className="max-w-md mx-auto glass-card rounded-[2.5rem] p-8 text-center">
              <div className="w-24 h-24 rounded-full mx-auto mb-4 p-1 bg-gradient-to-tr from-secondary to-teal-400 relative">
                <img
                  src={user.avatar}
                  alt="Profile"
                  className="w-full h-full rounded-full object-cover border-4 border-white dark:border-dark-surface"
                />
              </div>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-1">
                {user.name}
              </h2>
              <p className="text-slate-500 mb-6">{user.email}</p>

              <div className="grid grid-cols-3 gap-3 mb-8">
                <div className="p-3 bg-slate-50 dark:bg-slate-700 rounded-2xl">
                  <div className="text-xl font-bold text-primary">
                    {user.points}
                  </div>
                  <div className="text-[10px] text-slate-400 uppercase font-bold">
                    Points
                  </div>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-700 rounded-2xl">
                  <div className="text-xl font-bold text-primary">
                    {user.streak}
                  </div>
                  <div className="text-[10px] text-slate-400 uppercase font-bold">
                    Days
                  </div>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-700 rounded-2xl">
                  <div className="text-xl font-bold text-primary">
                    {tasks.filter((t) => t.completed).length}
                  </div>
                  <div className="text-[10px] text-slate-400 uppercase font-bold">
                    Tasks
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={handleExportData}
                  className="w-full flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors border border-transparent"
                >
                  <div className="flex items-center gap-3">
                    <Download size={18} className="text-primary" />
                    <span className="font-bold text-sm dark:text-slate-200">
                      Save my backup
                    </span>
                  </div>
                  <div className="text-slate-400 text-xs font-bold">JSON</div>
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 p-4 rounded-2xl bg-red-50 text-red-500 hover:bg-red-100 transition-colors mt-6 font-bold border border-red-100/50"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Bottom Navigation for Mobile */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 glass-panel border-t border-white/40 px-4 py-2 flex justify-between items-center z-40 pb-safe rounded-t-3xl shadow-[0_-8px_30px_rgba(0,0,0,0.06)] bg-white/95 dark:bg-dark-surface/95 backdrop-blur-md">
        <div className="flex flex-1 justify-around items-center">
          <button
            onClick={() => {
              setActiveTab("home");
              triggerHaptic("light");
            }}
            className={`p-3 rounded-2xl transition-all flex flex-col items-center gap-1 ${activeTab === "home" ? "text-primary scale-110" : "text-slate-400"}`}
          >
            <Home size={22} />
            <span className="text-[10px] font-bold uppercase">Home</span>
          </button>
          <button
            onClick={() => {
              setActiveTab("tasks");
              triggerHaptic("light");
            }}
            className={`p-3 rounded-2xl transition-all flex flex-col items-center gap-1 ${activeTab === "tasks" ? "text-primary scale-110" : "text-slate-400"}`}
          >
            <ListTodo size={22} />
            <span className="text-[10px] font-bold uppercase">Tasks</span>
          </button>
        </div>

        {/* Center Prominent Add Button */}
        <div className="px-2 -mt-10">
          <button
            onClick={() => {
              setEditingTask(null);
              setIsModalOpen(true);
              triggerHaptic("medium");
            }}
            className="w-16 h-16 rounded-full bg-primary text-white shadow-xl shadow-primary/30 flex items-center justify-center hover:scale-105 active:scale-95 transition-all duration-300 border-4 border-white dark:border-dark"
          >
            <Plus size={32} />
          </button>
        </div>

        <div className="flex flex-1 justify-around items-center">
          <button
            onClick={() => {
              setActiveTab("store");
              triggerHaptic("light");
            }}
            className={`p-3 rounded-2xl transition-all flex flex-col items-center gap-1 ${activeTab === "store" ? "text-primary scale-110" : "text-slate-400"}`}
          >
            <ShoppingBag size={22} />
            <span className="text-[10px] font-bold uppercase">Shop</span>
          </button>
          <button
            onClick={() => {
              setActiveTab("profile");
              triggerHaptic("light");
            }}
            className={`p-3 rounded-2xl transition-all flex flex-col items-center gap-1 ${activeTab === "profile" ? "text-primary scale-110" : "text-slate-400"}`}
          >
            <UserIcon size={22} />
            <span className="text-[10px] font-bold uppercase">Me</span>
          </button>
        </div>
      </nav>

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleTaskSave}
        onDelete={handleTaskDelete}
        initialTask={editingTask}
      />
    </div>
  );
}
