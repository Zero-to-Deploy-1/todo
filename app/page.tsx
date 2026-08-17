"use client";

import { useState, useEffect } from "react";
import { Task, Category } from "@/types/todo";
import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";
import { TaskCard } from "@/components/TaskCard";
import { TaskDrawer } from "@/components/TaskDrawer";
import { BentoWidgets } from "@/components/BentoWidgets";
import { CalendarView } from "@/components/CalendarView";
import { CreateTaskModal } from "@/components/CreateTaskModal";
import { AuthModal } from "@/components/AuthModal";
import { AdminDashboard } from "@/components/AdminDashboard";
import { Badge } from "@/components/ui/badge";
import { CheckSquare } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  fetchTasks,
  saveTask,
  removeTask,
  saveLocalTasks,
} from "@/lib/taskService";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { Locale, detectBrowserLocale, getTranslations } from "@/lib/i18n";

const INITIAL_TASKS: Task[] = [
  {
    id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    title: "Review Q3 Marketing Deck",
    description: "Check the updated slides from Sarah and add notes on the budget section.",
    completed: false,
    category: "Work",
    time: "10:30 AM",
    date: new Date().toISOString().split("T")[0],
    subtasks: [
      { id: "s1", text: "Check slide budget charts", completed: true },
      { id: "s2", text: "Add feedback notes for Sarah", completed: false },
    ],
  },
  {
    id: "3fa85f64-5717-4562-b3fc-2c963f66afa7",
    title: "Design System Review",
    description: "Review the new atmospheric minimalism guidelines and update the color tokens in Figma & CSS.",
    completed: false,
    category: "Design",
    time: "02:00 PM",
    date: new Date().toISOString().split("T")[0],
    subtasks: [
      { id: "s3", text: "Review Typography tokens", completed: true },
      { id: "s4", text: "Update Elevation shadows", completed: false },
      { id: "s5", text: "Verify Color contrast ratios", completed: false },
      { id: "s6", text: "Export tokens to design-tokens.json", completed: false },
    ],
  },
  {
    id: "3fa85f64-5717-4562-b3fc-2c963f66afa8",
    title: "Weekly Team Sync",
    description: "Discuss project milestones, blockers, and upcoming sprint goals with the squad.",
    completed: false,
    category: "Work",
    time: "04:00 PM",
    date: new Date().toISOString().split("T")[0],
    subtasks: [],
  },
  {
    id: "3fa85f64-5717-4562-b3fc-2c963f66afa9",
    title: "Buy Groceries",
    description: "Milk, eggs, sourdough bread, and medium roast coffee beans.",
    completed: true,
    category: "Personal",
    time: "06:30 PM",
    date: new Date().toISOString().split("T")[0],
    subtasks: [
      { id: "s7", text: "Almond milk", completed: true },
      { id: "s8", text: "Organic eggs", completed: true },
    ],
  },
];

export default function Page() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeTab, setActiveTab] = useState<"tasks" | "calendar" | "completed" | "admin">("tasks");
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [isCreating, setIsCreating] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // i18n states
  const [locale, setLocale] = useState<Locale>("en");
  const [isAutoLanguage, setIsAutoLanguage] = useState(true);

  // User & role states
  const [user, setUser] = useState<{ email?: string; full_name?: string } | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  // Initialize theme & language
  useEffect(() => {
    try {
      // Dark mode init
      const savedTheme = localStorage.getItem("taskflow_theme");
      if (savedTheme === "dark" || (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
        setDarkMode(true);
        document.documentElement.classList.add("dark");
      }

      // Language init
      const savedLocale = localStorage.getItem("taskflow_locale");
      const savedAuto = localStorage.getItem("taskflow_auto_locale");

      if (savedAuto === "false" && savedLocale) {
        setLocale(savedLocale as Locale);
        setIsAutoLanguage(false);
      } else {
        const detected = detectBrowserLocale();
        setLocale(detected);
        setIsAutoLanguage(true);
      }
    } catch {}
  }, []);

  const handleSelectLocale = (newLocale: Locale, isAuto = false) => {
    setLocale(newLocale);
    setIsAutoLanguage(isAuto);
    try {
      localStorage.setItem("taskflow_locale", newLocale);
      localStorage.setItem("taskflow_auto_locale", isAuto ? "true" : "false");
    } catch {}
  };

  const handleSelectAuto = () => {
    const detected = detectBrowserLocale();
    handleSelectLocale(detected, true);
  };

  const toggleTheme = () => {
    const nextDark = !darkMode;
    setDarkMode(nextDark);
    if (nextDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("taskflow_theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("taskflow_theme", "light");
    }
  };

  const t = getTranslations(locale);

  // Load auth state & tasks
  const reloadData = async () => {
    if (isSupabaseConfigured && supabase) {
      try {
        const {
          data: { user: authUser },
        } = await supabase.auth.getUser();

        if (authUser) {
          setUser({
            email: authUser.email,
            full_name: authUser.user_metadata?.full_name,
          });

          // Check role
          const { data: profile } = await supabase
            .from("profiles")
            .select("role")
            .eq("id", authUser.id)
            .single();

          setIsAdmin(profile?.role === "admin");
        } else {
          setUser(null);
          setIsAdmin(false);
        }
      } catch (e) {
        console.warn("Auth status check:", e);
      }
    }

    const data = await fetchTasks(INITIAL_TASKS);
    setTasks(data);
    setIsLoaded(true);
  };

  useEffect(() => {
    reloadData();
  }, []);

  const handleSignOut = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    setIsAdmin(false);
    if (activeTab === "admin") setActiveTab("tasks");
    reloadData();
  };

  // Save to local cache
  useEffect(() => {
    if (!isLoaded) return;
    saveLocalTasks(tasks);
  }, [tasks, isLoaded]);

  // Sync selectedTask
  useEffect(() => {
    if (selectedTask) {
      const updated = tasks.find((item) => item.id === selectedTask.id);
      if (updated) setSelectedTask(updated);
    }
  }, [tasks]);

  const handleToggleTask = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setTasks((prev) => {
      const next = prev.map((item) => {
        if (item.id !== id) return item;
        const updated = { ...item, completed: !item.completed };
        saveTask(updated);
        return updated;
      });
      return next;
    });
  };

  const handleDeleteTask = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setTasks((prev) => prev.filter((item) => item.id !== id));
    removeTask(id);
    if (selectedTask?.id === id) {
      setSelectedTask(null);
    }
  };

  const handleCreateTask = (newTask: Task) => {
    setTasks((prev) => [newTask, ...prev]);
    setSelectedTask(newTask);
    saveTask(newTask);
  };

  const handleUpdateField = <K extends keyof Task>(id: string, field: K, value: Task[K]) => {
    setTasks((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const updated = { ...item, [field]: value };
        saveTask(updated);
        return updated;
      })
    );
  };

  const handleToggleSubtask = (taskId: string, subtaskId: string) => {
    setTasks((prev) =>
      prev.map((item) => {
        if (item.id !== taskId) return item;
        const updated = {
          ...item,
          subtasks: item.subtasks.map((st) =>
            st.id === subtaskId ? { ...st, completed: !st.completed } : st
          ),
        };
        saveTask(updated);
        return updated;
      })
    );
  };

  const handleAddSubtask = (taskId: string, text: string) => {
    const newSt = { id: crypto.randomUUID(), text, completed: false };
    setTasks((prev) =>
      prev.map((item) => {
        if (item.id !== taskId) return item;
        const updated = { ...item, subtasks: [...item.subtasks, newSt] };
        saveTask(updated);
        return updated;
      })
    );
  };

  const handleDeleteSubtask = (taskId: string, subtaskId: string) => {
    setTasks((prev) =>
      prev.map((item) => {
        if (item.id !== taskId) return item;
        const updated = {
          ...item,
          subtasks: item.subtasks.filter((st) => st.id !== subtaskId),
        };
        saveTask(updated);
        return updated;
      })
    );
  };

  const filteredTasks = tasks.filter((item) => {
    if (activeTab === "completed" && !item.completed) return false;
    if (activeTab === "tasks" && item.completed) return false;
    if (filterCategory !== "all" && item.category !== filterCategory) return false;
    if (
      searchQuery &&
      !item.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !item.description?.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const getCategoryLabel = (cat: Category) => {
    switch (cat) {
      case "Work":
        return t.work;
      case "Personal":
        return t.personal;
      case "Design":
        return t.design;
      case "Shopping":
        return t.shopping;
    }
  };

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen flex bg-[#f4f9fd] dark:bg-black text-[#0d47a1] dark:text-[#f0f7ff] font-sans antialiased overflow-x-hidden transition-colors">
      {/* Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenCreate={() => setIsCreating(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        tasks={tasks}
        user={user}
        isAdmin={isAdmin}
        onSignOut={handleSignOut}
        onResetFilter={() => setFilterCategory("all")}
        t={t}
      />

      {/* Header */}
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenCreate={() => setIsCreating(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        user={user}
        darkMode={darkMode}
        onToggleTheme={toggleTheme}
        currentLocale={locale}
        isAutoDetected={isAutoLanguage}
        onSelectLocale={handleSelectLocale}
        onSelectAuto={handleSelectAuto}
        t={t}
      />

      {/* Main Content */}
      <main
        className={`flex-1 md:ml-64 pt-20 pb-16 px-4 md:px-8 min-h-screen transition-all duration-300 ${
          selectedTask ? "mr-0 lg:mr-[460px]" : ""
        }`}
      >
        <div className="max-w-[1040px] mx-auto space-y-5">
          {/* Greeting Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl md:text-2xl font-black tracking-tight text-[#0d47a1] dark:text-[#f0f7ff]">
                  {activeTab === "admin"
                    ? t.adminConsole
                    : activeTab === "calendar"
                    ? t.calendarTitle
                    : activeTab === "completed"
                    ? t.completedTitle
                    : `${t.hello}, ${user?.full_name?.split(" ")[0] || t.guest}`}
                </h2>
                {isSupabaseConfigured && (
                  <Badge variant="outline" className="text-[10px] bg-[#e3f2fd] dark:bg-zinc-900 border-[#90caf9]/50 dark:border-zinc-700 py-0">
                    {t.cloudSynced}
                  </Badge>
                )}
              </div>
              <p className="text-xs text-[#37474f] dark:text-zinc-400 mt-0.5">
                {activeTab === "admin"
                  ? t.adminSub
                  : activeTab === "calendar"
                  ? t.calendarSub
                  : activeTab === "completed"
                  ? t.completedSub
                  : t.pendingSub.replace("{n}", String(tasks.filter((item) => !item.completed).length))}
              </p>
            </div>

            {/* Mobile Nav Switcher */}
            <div className="flex md:hidden bg-[#e3f2fd] dark:bg-zinc-900 p-1 rounded-xl gap-1 text-xs font-semibold">
              <button
                onClick={() => setActiveTab("tasks")}
                className={`flex-1 py-1 px-2.5 rounded-lg cursor-pointer text-xs ${
                  activeTab === "tasks" ? "bg-white dark:bg-zinc-800 text-[#0d47a1] dark:text-white shadow-xs" : "text-[#37474f] dark:text-zinc-400"
                }`}
              >
                {t.tasks}
              </button>
              <button
                onClick={() => setActiveTab("calendar")}
                className={`flex-1 py-1 px-2.5 rounded-lg cursor-pointer text-xs ${
                  activeTab === "calendar" ? "bg-white dark:bg-zinc-800 text-[#0d47a1] dark:text-white shadow-xs" : "text-[#37474f] dark:text-zinc-400"
                }`}
              >
                {t.calendar}
              </button>
              <button
                onClick={() => setActiveTab("completed")}
                className={`flex-1 py-1 px-2.5 rounded-lg cursor-pointer text-xs ${
                  activeTab === "completed" ? "bg-white dark:bg-zinc-800 text-[#0d47a1] dark:text-white shadow-xs" : "text-[#37474f] dark:text-zinc-400"
                }`}
              >
                {t.completed}
              </button>
              {isAdmin && (
                <button
                  onClick={() => setActiveTab("admin")}
                  className={`flex-1 py-1 px-2.5 rounded-lg cursor-pointer text-xs ${
                    activeTab === "admin" ? "bg-[#0d47a1] dark:bg-[#2196f3] text-white shadow-xs" : "text-[#0d47a1] dark:text-[#90caf9]"
                  }`}
                >
                  Admin
                </button>
              )}
            </div>
          </div>

          {/* View Switch */}
          {activeTab === "admin" ? (
            <AdminDashboard t={t} />
          ) : activeTab === "calendar" ? (
            <CalendarView tasks={tasks} onSelectTask={setSelectedTask} t={t} />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {/* Task list Column */}
              <div className="lg:col-span-2 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#0d47a1] dark:text-zinc-400">
                      {activeTab === "completed" ? t.allDone : t.activeTasks}
                    </span>
                    <Badge variant="secondary" className="px-2 py-0 text-[10px] bg-[#e3f2fd] dark:bg-zinc-900 text-[#0d47a1] dark:text-zinc-300">
                      {filteredTasks.length}
                    </Badge>
                  </div>

                  {/* Filter chips */}
                  <div className="flex gap-1 overflow-x-auto pb-0.5">
                    <button
                      onClick={() => setFilterCategory("all")}
                      className={`text-[11px] px-2.5 py-0.5 rounded-full border transition cursor-pointer font-medium ${
                        filterCategory === "all"
                          ? "bg-[#0d47a1] dark:bg-[#2196f3] text-white border-[#0d47a1] dark:border-[#2196f3]"
                          : "bg-white dark:bg-zinc-950 text-[#37474f] dark:text-zinc-400 border-[#90caf9]/50 dark:border-zinc-800 hover:bg-[#e3f2fd] dark:hover:bg-zinc-900"
                      }`}
                    >
                      {t.all}
                    </button>
                    {(["Work", "Personal", "Design", "Shopping"] as Category[]).map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setFilterCategory(cat)}
                        className={`text-[11px] px-2.5 py-0.5 rounded-full border transition cursor-pointer font-medium ${
                          filterCategory === cat
                            ? "bg-[#0d47a1] dark:bg-[#2196f3] text-white border-[#0d47a1] dark:border-[#2196f3]"
                            : "bg-white dark:bg-zinc-950 text-[#37474f] dark:text-zinc-400 border-[#90caf9]/50 dark:border-zinc-800 hover:bg-[#e3f2fd] dark:hover:bg-zinc-900"
                        }`}
                      >
                        {getCategoryLabel(cat)}
                      </button>
                    ))}
                  </div>
                </div>

                {filteredTasks.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="bg-white dark:bg-zinc-950 border border-dashed border-[#90caf9]/50 dark:border-zinc-800 rounded-2xl py-12 text-center shadow-xs"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#e3f2fd] dark:bg-zinc-900 text-[#0d47a1] dark:text-[#2196f3] flex items-center justify-center mx-auto mb-2.5 border border-[#90caf9]/40 dark:border-zinc-800">
                      <CheckSquare className="w-5 h-5" />
                    </div>
                    <p className="text-[#0d47a1] dark:text-[#f0f7ff] font-bold text-xs">{t.noTasks}</p>
                    <p className="text-[11px] text-[#37474f] dark:text-zinc-500 mt-0.5">
                      {searchQuery
                        ? t.noTasksDesc
                        : `Click '+ ${t.newTask}'`}
                    </p>
                  </motion.div>
                ) : (
                  <motion.div layout className="space-y-2.5">
                    <AnimatePresence mode="popLayout" initial={false}>
                      {filteredTasks.map((task) => (
                        <TaskCard
                          key={task.id}
                          task={task}
                          isSelected={selectedTask?.id === task.id}
                          onSelect={setSelectedTask}
                          onToggle={handleToggleTask}
                          onDelete={handleDeleteTask}
                        />
                      ))}
                    </AnimatePresence>
                  </motion.div>
                )}
              </div>

              {/* Bento Widgets */}
              <BentoWidgets
                tasks={tasks}
                filterCategory={filterCategory}
                onSelectCategory={(cat) => setFilterCategory(cat)}
                t={t}
              />
            </div>
          )}
        </div>
      </main>

      {/* Detail Drawer */}
      <AnimatePresence>
        {selectedTask && (
          <TaskDrawer
            key={selectedTask.id}
            task={selectedTask}
            onClose={() => setSelectedTask(null)}
            onToggle={handleToggleTask}
            onDelete={handleDeleteTask}
            onUpdateField={handleUpdateField}
            onToggleSubtask={handleToggleSubtask}
            onAddSubtask={handleAddSubtask}
            onDeleteSubtask={handleDeleteSubtask}
            t={t}
          />
        )}
      </AnimatePresence>

      {/* Modals */}
      <CreateTaskModal
        isOpen={isCreating}
        onClose={() => setIsCreating(false)}
        onCreate={handleCreateTask}
        t={t}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onSuccess={reloadData}
        t={t}
      />
    </div>
  );
}
