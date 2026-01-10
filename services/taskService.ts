import { Task, Habit, User } from "../types";
import { MOCK_TASKS } from "../constants";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

const getHeaders = () => {
  const token = localStorage.getItem("stp_token");
  return {
    "Content-Type": "application/json",
    Authorization: token ? `Bearer ${token}` : "",
  };
};

export const registerUser = async (data: any) => {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Registration failed");
  }
  return await res.json();
};

export const getUser = async () => {
  const res = await fetch(`${API_URL}/auth/me`, { headers: getHeaders() });
  if (!res.ok) throw new Error("Failed to fetch user");
  return await res.json();
};

export const loginUser = async (data: any) => {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Login failed");
  }
  return await res.json();
};

export const updateUserProfile = async (data: Partial<User>) => {
  const res = await fetch(`${API_URL}/users/update`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Update failed");
  return await res.json();
};

// --- TASKS ---

export const getTasks = async (): Promise<Task[]> => {
  try {
    const res = await fetch(`${API_URL}/tasks`, { headers: getHeaders() });
    if (res.status === 401 || res.status === 403) {
      // Token expired handling could go here
      return [];
    }
    if (!res.ok) return [];
    return await res.json();
  } catch (e) {
    console.error("Error fetching tasks:", e);
    return [];
  }
};

export const saveTask = async (task: Task): Promise<Task[]> => {
  try {
    // Logic: If task id exists in list? We can't easily check blindly without fetching.
    // But typically creation vs update is distinct in UI flows.
    // For now, let's assume if it has a temp ID it might be new, but UUIDs are unique.
    // We'll try to update, if 404, we create.

    // Better strategy: The Modal knows if it's editing existing task (has ID from DB) or new.
    // But here we just receive the task object.
    // Let's rely on tasks/:id PUT. If 404, POST.

    // Check if ID is likely a UUID (server generated) or temp (timestamp/random string)
    // UUID regex logic or simple length check. UUIDs are 36 chars. Timestamps are ~13.
    const isTempId = task.id.length < 30 || !task.id.includes("-");

    if (isTempId) {
      const createRes = await fetch(`${API_URL}/tasks`, {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify(task),
      });
      if (!createRes.ok) {
        const err = await createRes.json();
        throw new Error(err.error || "Failed to save");
      }
    } else {
      const updateRes = await fetch(`${API_URL}/tasks/${task.id}`, {
        method: "PUT",
        headers: getHeaders(),
        body: JSON.stringify(task),
      });

      if (updateRes.status === 404) {
        // Fallback if UUID not found? Should happen only if deleted on server?
        const createRes = await fetch(`${API_URL}/tasks`, {
          method: "POST",
          headers: getHeaders(),
          body: JSON.stringify(task),
        });
        if (!createRes.ok) throw new Error("Failed to save");
      } else if (!updateRes.ok) {
        throw new Error("Failed to update");
      }
    }

    return await getTasks();
  } catch (e) {
    console.error(e);
    throw e;
  }
};

export const deleteTask = async (id: string): Promise<Task[]> => {
  try {
    await fetch(`${API_URL}/tasks/${id}`, {
      method: "DELETE",
      headers: getHeaders(),
    });
    return await getTasks();
  } catch (e) {
    console.error(e);
    throw e;
  }
};

export const toggleTaskCompletion = async (id: string) => {
  try {
    const res = await fetch(`${API_URL}/tasks/${id}/toggle`, {
      method: "PATCH",
      headers: getHeaders(),
    });
    const data = await res.json();
    // data = { task, user, rewarded, points }
    const tasks = await getTasks();
    return { tasks, ...data };
  } catch (e) {
    console.error(e);
    throw e;
  }
};

export const getWeeklyStats = (tasks: Task[]) => {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const stats = days.map((day) => ({ day, completed: 0, total: 0 }));

  tasks.forEach((task) => {
    const taskDate = new Date(task.date);
    const dayIndex = taskDate.getDay();
    if (stats[dayIndex]) {
      stats[dayIndex].total += 1;
      if (task.completed) stats[dayIndex].completed += 1;
    }
  });

  return stats;
};

// --- HABITS ---

export const getHabits = async (): Promise<Habit[]> => {
  try {
    const res = await fetch(`${API_URL}/habits`, { headers: getHeaders() });
    if (!res.ok) return [];
    return await res.json();
  } catch (e) {
    console.error(e);
    return [];
  }
};

export const addHabit = async (title: string): Promise<Habit[]> => {
  await fetch(`${API_URL}/habits`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify({ title }),
  });
  return await getHabits();
};

export const deleteHabit = async (id: string): Promise<Habit[]> => {
  await fetch(`${API_URL}/habits/${id}`, {
    method: "DELETE",
    headers: getHeaders(),
  });
  return await getHabits();
};

export const toggleHabitForToday = async (id: string): Promise<Habit[]> => {
  await fetch(`${API_URL}/habits/${id}/toggle`, {
    method: "PATCH",
    headers: getHeaders(),
  });
  return await getHabits();
};

// --- GAMIFICATION ---

export const saveFocusSession = async (duration: number) => {
  const res = await fetch(`${API_URL}/focus/session`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify({ duration }),
  });
  if (!res.ok) throw new Error("Failed to save session");
  return await res.json();
};

export const getStoreItems = async () => {
  const res = await fetch(`${API_URL}/shop/items`, { headers: getHeaders() });
  if (!res.ok) return [];
  return await res.json();
};

export const purchaseStoreItem = async (itemId: string) => {
  const res = await fetch(`${API_URL}/shop/buy/${itemId}`, {
    method: "POST",
    headers: getHeaders(),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Purchase failed");
  }
  return await res.json();
};

export const generateSubtasks = async (
  taskTitle: string,
): Promise<string[]> => {
  const res = await fetch(`${API_URL}/api/ai-suggestions`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify({ taskTitle }),
  });

  if (!res.ok) {
    if (res.status === 401 || res.status === 403) {
      throw new Error("Session expired. Please log in again.");
    }
    const text = await res.text();
    try {
      const err = JSON.parse(text);
      throw new Error(err.error || "Failed to generate subtasks");
    } catch (e) {
      throw new Error(`Error ${res.status}: ${text}`);
    }
  }

  const data = await res.json();
  return data.subtasks || [];
};

export const getJournal = async () => {
  const res = await fetch(`${API_URL}/journal`, { headers: getHeaders() });
  if (!res.ok) throw new Error("Failed to fetch journal");
  return await res.json();
};

export const getTodayJournal = async () => {
  const res = await fetch(`${API_URL}/journal/today`, {
    headers: getHeaders(),
  });
  if (!res.ok) throw new Error("Failed to fetch today entry");
  return await res.json();
};

export const saveJournal = async (content: string, mood: string) => {
  const res = await fetch(`${API_URL}/journal`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify({ content, mood }),
  });
  if (!res.ok) throw new Error("Failed to save journal");
  return await res.json();
};

export async function getAiSuggestions(taskName: string) {
  console.log("📡 Calling AI API");

  const res = await fetch(`${API_URL}/api/ai-suggestions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...getHeaders(),
    },
    body: JSON.stringify({ taskName }),
  });

  if (!res.ok) {
    if (res.status === 401 || res.status === 403) {
      throw new Error("Session expired. Please log in again.");
    }
    const text = await res.text();
    try {
      const err = JSON.parse(text);
      throw new Error(err.error || "AI Error");
    } catch (e) {
      throw new Error(`Error ${res.status}: ${text}`);
    }
  }

  return res.json();
}
