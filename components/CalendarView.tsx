"use client";

import { Task } from "@/types/todo";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Translations } from "@/lib/i18n";

interface CalendarViewProps {
  tasks: Task[];
  onSelectTask: (task: Task) => void;
  t: Translations;
}

export function CalendarView({ tasks, onSelectTask, t }: CalendarViewProps) {
  return (
    <div className="bg-white dark:bg-zinc-950 rounded-2xl p-5 shadow-[0_4px_20px_rgba(13,71,161,0.04)] dark:shadow-none border border-[#90caf9]/50 dark:border-zinc-800/80 transition-colors">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <CalendarIcon className="w-4 h-4 text-[#0d47a1] dark:text-[#2196f3]" />
          <h3 className="font-bold text-sm text-[#0d47a1] dark:text-[#f0f7ff]">{t.month}</h3>
        </div>
        <div className="flex items-center gap-1.5">
          <Button variant="ghost" size="icon" className="h-7 w-7 text-[#0d47a1] dark:text-zinc-300">
            <ChevronLeft className="w-3.5 h-3.5" />
          </Button>
          <span className="text-[11px] bg-[#e3f2fd] dark:bg-zinc-900 text-[#0d47a1] dark:text-[#90caf9] border border-[#90caf9]/50 dark:border-zinc-700 px-2.5 py-0.5 rounded-full font-semibold">
            {t.today}
          </span>
          <Button variant="ghost" size="icon" className="h-7 w-7 text-[#0d47a1] dark:text-zinc-300">
            <ChevronRight className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>

      {/* Days Header */}
      <div className="grid grid-cols-7 gap-px bg-[#90caf9]/40 dark:bg-zinc-800 rounded-xl overflow-hidden shadow-inner border border-[#90caf9]/40 dark:border-zinc-800">
        {t.days.map((day) => (
          <div key={day} className="bg-[#e3f2fd]/80 dark:bg-zinc-900 py-2 text-center text-[11px] font-bold text-[#0d47a1] dark:text-zinc-300">
            {day}
          </div>
        ))}

        {/* 28 Day Grid */}
        {Array.from({ length: 28 }).map((_, idx) => {
          const dayNum = idx + 1;
          const dateStr = `2026-08-${String(dayNum).padStart(2, "0")}`;
          const dayTasks = tasks.filter(
            (item) => item.date === dateStr || (dayNum === 18 && item.date === new Date().toISOString().split("T")[0])
          );

          return (
            <div
              key={idx}
              className="bg-white dark:bg-zinc-950 min-h-[84px] p-1.5 hover:bg-[#f4f9fd] dark:hover:bg-zinc-900/60 transition flex flex-col justify-between"
            >
              <div className="flex justify-between items-center mb-1">
                <span
                  className={`text-[11px] font-bold rounded-full w-5 h-5 flex items-center justify-center ${
                    dayNum === 18 ? "bg-[#0d47a1] dark:bg-[#2196f3] text-white" : "text-[#37474f] dark:text-zinc-400"
                  }`}
                >
                  {dayNum}
                </span>
              </div>
              <div className="space-y-1 overflow-y-auto max-h-[52px]">
                {dayTasks.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => onSelectTask(item)}
                    className="text-[10px] p-1 rounded font-medium truncate cursor-pointer transition bg-[#e3f2fd] dark:bg-zinc-900 text-[#0d47a1] dark:text-zinc-200 border border-[#90caf9]/40 dark:border-zinc-800 hover:border-[#2196f3]"
                  >
                    {item.title}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
