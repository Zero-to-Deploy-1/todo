"use client";

import { Task } from "@/types/todo";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle2,
  Calendar,
  CheckCheck,
  Plus,
  CheckSquare,
  Shield,
  LogIn,
  LogOut,
} from "lucide-react";
import { Translations } from "@/lib/i18n";

interface SidebarProps {
  activeTab: "tasks" | "calendar" | "completed" | "admin";
  setActiveTab: (tab: "tasks" | "calendar" | "completed" | "admin") => void;
  onOpenCreate: () => void;
  onOpenAuth: () => void;
  tasks: Task[];
  user: { email?: string; full_name?: string } | null;
  isAdmin: boolean;
  onSignOut: () => void;
  onResetFilter: () => void;
  t: Translations;
}

export function Sidebar({
  activeTab,
  setActiveTab,
  onOpenCreate,
  onOpenAuth,
  tasks,
  user,
  isAdmin,
  onSignOut,
  onResetFilter,
  t,
}: SidebarProps) {
  const pendingCount = tasks.filter((t) => !t.completed).length;
  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <aside className="hidden md:flex flex-col h-screen w-64 fixed left-0 top-0 bg-[#f4f9fd] dark:bg-black border-r border-[#90caf9]/40 dark:border-zinc-800/80 p-5 z-40 transition-colors">
      <div className="mb-6 flex items-center gap-3 px-1">
        <div className="w-9 h-9 rounded-xl bg-[#0d47a1] dark:bg-[#2196f3] flex items-center justify-center text-white shadow-md shadow-[#0d47a1]/20">
          <CheckSquare className="w-4 h-4" />
        </div>
        <div>
          <h1 className="text-base font-black text-[#0d47a1] dark:text-[#f0f7ff] tracking-tight">{t.appName}</h1>
          <p className="text-[10px] text-[#2196f3] dark:text-[#90caf9] font-semibold tracking-wide uppercase">{t.tagline}</p>
        </div>
      </div>

      <Button
        onClick={onOpenCreate}
        className="w-full mb-6 font-bold shadow-md shadow-[#0d47a1]/15"
      >
        <Plus className="w-4 h-4" />
        {t.newTask}
      </Button>

      <nav className="flex flex-col gap-1 flex-grow">
        <button
          onClick={() => {
            setActiveTab("tasks");
            onResetFilter();
          }}
          className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-semibold text-xs transition-all cursor-pointer ${
            activeTab === "tasks"
              ? "bg-[#e3f2fd] dark:bg-zinc-900 text-[#0d47a1] dark:text-[#f0f7ff] border border-[#90caf9]/60 dark:border-zinc-700 shadow-xs"
              : "text-[#37474f] dark:text-zinc-400 hover:bg-[#e3f2fd]/60 dark:hover:bg-zinc-900/60 hover:text-[#0d47a1] dark:hover:text-white"
          }`}
        >
          <CheckCircle2
            className={`w-4 h-4 ${activeTab === "tasks" ? "text-[#0d47a1] dark:text-[#2196f3]" : "text-[#90caf9] dark:text-zinc-600"}`}
          />
          <span>{t.tasks}</span>
          <Badge variant="outline" className="ml-auto bg-white dark:bg-zinc-950 text-[10px] py-0 px-2">
            {pendingCount}
          </Badge>
        </button>

        <button
          onClick={() => setActiveTab("calendar")}
          className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-semibold text-xs transition-all cursor-pointer ${
            activeTab === "calendar"
              ? "bg-[#e3f2fd] dark:bg-zinc-900 text-[#0d47a1] dark:text-[#f0f7ff] border border-[#90caf9]/60 dark:border-zinc-700 shadow-xs"
              : "text-[#37474f] dark:text-zinc-400 hover:bg-[#e3f2fd]/60 dark:hover:bg-zinc-900/60 hover:text-[#0d47a1] dark:hover:text-white"
          }`}
        >
          <Calendar
            className={`w-4 h-4 ${activeTab === "calendar" ? "text-[#0d47a1] dark:text-[#2196f3]" : "text-[#90caf9] dark:text-zinc-600"}`}
          />
          <span>{t.calendar}</span>
        </button>

        <button
          onClick={() => setActiveTab("completed")}
          className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-semibold text-xs transition-all cursor-pointer ${
            activeTab === "completed"
              ? "bg-[#e3f2fd] dark:bg-zinc-900 text-[#0d47a1] dark:text-[#f0f7ff] border border-[#90caf9]/60 dark:border-zinc-700 shadow-xs"
              : "text-[#37474f] dark:text-zinc-400 hover:bg-[#e3f2fd]/60 dark:hover:bg-zinc-900/60 hover:text-[#0d47a1] dark:hover:text-white"
          }`}
        >
          <CheckCheck
            className={`w-4 h-4 ${activeTab === "completed" ? "text-[#0d47a1] dark:text-[#2196f3]" : "text-[#90caf9] dark:text-zinc-600"}`}
          />
          <span>{t.completed}</span>
          <Badge variant="outline" className="ml-auto bg-white dark:bg-zinc-950 text-[10px] py-0 px-2">
            {completedCount}
          </Badge>
        </button>

        {/* Admin Tab */}
        {isAdmin && (
          <button
            onClick={() => setActiveTab("admin")}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-semibold text-xs transition-all cursor-pointer mt-3 ${
              activeTab === "admin"
                ? "bg-[#0d47a1] dark:bg-[#2196f3] text-white"
                : "text-[#0d47a1] dark:text-[#90caf9] bg-[#e3f2fd] dark:bg-zinc-900 hover:bg-[#90caf9]/50 dark:hover:bg-zinc-800"
            }`}
          >
            <Shield className="w-4 h-4" />
            <span>{t.adminConsole}</span>
            <Badge variant="default" className="ml-auto bg-[#2196f3] dark:bg-[#0d47a1] text-[9px] px-1.5 py-0">
              Admin
            </Badge>
          </button>
        )}
      </nav>

      {/* User Info / Auth */}
      <div className="mt-auto pt-4 border-t border-[#90caf9]/40 dark:border-zinc-800 flex items-center justify-between">
        {user ? (
          <>
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#0d47a1] to-[#2196f3] text-white flex items-center justify-center font-bold text-xs shadow-sm flex-shrink-0">
                {user.full_name ? user.full_name.slice(0, 2).toUpperCase() : "US"}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#0d47a1] dark:text-[#f0f7ff] truncate">
                  {user.full_name || user.email}
                </p>
                <p className="text-[10px] text-[#37474f] dark:text-zinc-500 capitalize">
                  {isAdmin ? t.admin : t.member}
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onSignOut}
              className="h-7 w-7 text-[#37474f] dark:text-zinc-400 hover:text-red-600 dark:hover:text-red-400"
              title={t.logout}
            >
              <LogOut className="w-3.5 h-3.5" />
            </Button>
          </>
        ) : (
          <Button
            onClick={onOpenAuth}
            variant="outline"
            className="w-full text-xs font-bold gap-2 h-9"
          >
            <LogIn className="w-3.5 h-3.5" />
            {t.loginSignup}
          </Button>
        )}
      </div>
    </aside>
  );
}
