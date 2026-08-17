"use client";

import { Task, Category } from "@/types/todo";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Translations } from "@/lib/i18n";

interface BentoWidgetsProps {
  tasks: Task[];
  filterCategory: string;
  onSelectCategory: (cat: Category | "all") => void;
  t: Translations;
}

export function BentoWidgets({
  tasks,
  filterCategory,
  onSelectCategory,
  t,
}: BentoWidgetsProps) {
  const todayStr = new Date().toISOString().split("T")[0];
  const todayTasks = tasks.filter((t) => t.date === todayStr);
  const total = todayTasks.length || tasks.length;
  const completed = (todayTasks.length ? todayTasks : tasks).filter((t) => t.completed).length;
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

  const counts: Record<string, number> = { Work: 0, Personal: 0, Design: 0, Shopping: 0 };
  tasks.forEach((item) => {
    counts[item.category] = (counts[item.category] || 0) + 1;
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

  const getCategoryDot = (cat: Category) => {
    switch (cat) {
      case "Work":
        return "bg-[#0d47a1] dark:bg-[#2196f3]";
      case "Personal":
        return "bg-[#2196f3]";
      case "Design":
        return "bg-[#90caf9]";
      case "Shopping":
        return "bg-[#bbdefb] dark:bg-[#90caf9]";
    }
  };

  return (
    <div className="space-y-4">
      {/* Progress Card */}
      <Card className="relative overflow-hidden">
        <div className="absolute top-0 right-0 w-28 h-28 bg-[#2196f3]/10 rounded-full blur-2xl -mr-8 -mt-8 pointer-events-none" />
        <CardHeader className="pb-2">
          <CardTitle className="text-xs uppercase tracking-wider text-[#37474f] dark:text-zinc-400">
            {t.todayProgress}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-end gap-2 mb-2">
            <span className="text-2xl font-black text-[#0d47a1] dark:text-[#2196f3]">{progress}%</span>
            <span className="text-xs text-[#37474f] dark:text-zinc-400 mb-0.5">
              {completed} {t.ofTasks} {total} {t.tasksCount}
            </span>
          </div>
          <Progress value={progress} />
        </CardContent>
      </Card>

      {/* Categories Widget */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-xs uppercase tracking-wider text-[#37474f] dark:text-zinc-400">
            {t.categories}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-1.5">
          {(["Work", "Personal", "Design", "Shopping"] as Category[]).map((cat) => (
            <div
              key={cat}
              onClick={() => onSelectCategory(cat === filterCategory ? "all" : cat)}
              className={`flex items-center justify-between p-2 rounded-xl cursor-pointer transition text-xs ${
                filterCategory === cat
                  ? "bg-[#e3f2fd] dark:bg-zinc-900 font-bold text-[#0d47a1] dark:text-[#f0f7ff] border border-[#90caf9]/50 dark:border-zinc-700"
                  : "hover:bg-[#f4f9fd] dark:hover:bg-zinc-900/60 text-[#37474f] dark:text-zinc-400"
              }`}
            >
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${getCategoryDot(cat)}`} />
                <span>{getCategoryLabel(cat)}</span>
              </div>
              <Badge variant="secondary" className="px-1.5 py-0 text-[10px] dark:bg-zinc-950 dark:text-zinc-300">
                {counts[cat] || 0}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Upcoming Widget */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-xs uppercase tracking-wider text-[#37474f] dark:text-zinc-400">
            {t.milestones}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex items-center gap-3 p-2.5 rounded-xl bg-[#e3f2fd]/60 dark:bg-zinc-900/80 border border-[#90caf9]/30 dark:border-zinc-800">
            <div className="w-8 h-8 rounded-lg bg-[#2196f3] text-white flex items-center justify-center font-bold text-[11px] shadow-sm">
              Fri
            </div>
            <div>
              <h5 className="text-xs font-bold text-[#0d47a1] dark:text-zinc-200">{t.alphaRelease}</h5>
              <p className="text-[10px] text-[#37474f] dark:text-zinc-400">{t.in3Days}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-2.5 rounded-xl bg-[#e3f2fd]/60 dark:bg-zinc-900/80 border border-[#90caf9]/30 dark:border-zinc-800">
            <div className="w-8 h-8 rounded-lg bg-[#0d47a1] dark:bg-[#2196f3] text-white flex items-center justify-center font-bold text-[11px] shadow-sm">
              Mon
            </div>
            <div>
              <h5 className="text-xs font-bold text-[#0d47a1] dark:text-zinc-200">{t.designSync}</h5>
              <p className="text-[10px] text-[#37474f] dark:text-zinc-400">{t.nextWeek}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
