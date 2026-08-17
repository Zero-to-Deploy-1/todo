import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { Task } from "@/types/todo";

const LOCAL_KEY = "taskflow_tasks";

export async function fetchTasks(fallbackInitial: Task[]): Promise<Task[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        const { data, error } = await supabase
          .from("tasks")
          .select("*")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false });

        if (!error && data) {
          return data.map((row) => ({
            id: row.id,
            title: row.title,
            description: row.description || undefined,
            completed: Boolean(row.completed),
            category: row.category,
            time: row.time || undefined,
            date: row.date,
            subtasks: Array.isArray(row.subtasks) ? row.subtasks : [],
          }));
        }
      }
    } catch (e) {
      console.warn("Supabase fetch error, falling back to local:", e);
    }
  }

  // Fallback to localStorage for guest, or return dummy tasks on first visit
  try {
    const saved = localStorage.getItem(LOCAL_KEY);
    if (saved) return JSON.parse(saved);
  } catch {}

  // Save initial dummy data to localStorage on first load
  saveLocalTasks(fallbackInitial);
  return fallbackInitial;
}

export async function saveTask(task: Task): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        await supabase.from("tasks").upsert({
          id: task.id,
          user_id: user.id,
          title: task.title,
          description: task.description || null,
          completed: task.completed,
          category: task.category,
          time: task.time || null,
          date: task.date,
          subtasks: task.subtasks,
        });
      }
    } catch (e) {
      console.error("Supabase save error:", e);
    }
  }
}

export async function removeTask(taskId: string): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        await supabase.from("tasks").delete().eq("id", taskId).eq("user_id", user.id);
      }
    } catch (e) {
      console.error("Supabase delete error:", e);
    }
  }
}

export function saveLocalTasks(tasks: Task[]): void {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(tasks));
  } catch {}
}
