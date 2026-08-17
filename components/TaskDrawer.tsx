"use client";

import { useState } from "react";
import { Task, Category } from "@/types/todo";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  CheckCircle2,
  Circle,
  Trash2,
  X,
  Calendar as CalendarIcon,
  AlignLeft,
  CheckSquare,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Translations } from "@/lib/i18n";

interface TaskDrawerProps {
  task: Task;
  onClose: () => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdateField: <K extends keyof Task>(id: string, field: K, value: Task[K]) => void;
  onToggleSubtask: (taskId: string, subtaskId: string) => void;
  onAddSubtask: (taskId: string, text: string) => void;
  onDeleteSubtask: (taskId: string, subtaskId: string) => void;
  t: Translations;
}

export function TaskDrawer({
  task,
  onClose,
  onToggle,
  onDelete,
  onUpdateField,
  onToggleSubtask,
  onAddSubtask,
  onDeleteSubtask,
  t,
}: TaskDrawerProps) {
  const [newSubtaskText, setNewSubtaskText] = useState("");

  const handleAddSubtask = () => {
    if (!newSubtaskText.trim()) return;
    onAddSubtask(task.id, newSubtaskText.trim());
    setNewSubtaskText("");
  };

  const completedSubtasks = task.subtasks.filter((s) => s.completed).length;
  const progress =
    task.subtasks.length === 0
      ? 0
      : Math.round((completedSubtasks / task.subtasks.length) * 100);

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-[#0d47a1]/20 dark:bg-black/80 backdrop-blur-xs z-40 lg:hidden"
      />
      <motion.aside
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 28, stiffness: 280 }}
        className="glass-panel fixed right-0 top-0 h-full w-full lg:w-[460px] max-w-full z-50 flex flex-col shadow-2xl border-l border-[#90caf9] dark:border-zinc-800"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#90caf9]/50 dark:border-zinc-800">
          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggle(task.id)}
              className={`p-2 rounded-full transition cursor-pointer ${
                task.completed
                  ? "text-[#2196f3] bg-[#e3f2fd] dark:bg-zinc-900"
                  : "text-[#37474f] dark:text-zinc-400 hover:bg-[#e3f2fd] dark:hover:bg-zinc-900"
              }`}
              title="Toggle Complete"
            >
              {task.completed ? (
                <CheckCircle2 className="w-5 h-5" />
              ) : (
                <Circle className="w-5 h-5" />
              )}
            </button>
            <span className="text-xs font-bold uppercase tracking-wider text-[#37474f] dark:text-zinc-400">
              {task.completed ? t.completed : t.inProgress}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onDelete(task.id)}
              className="text-[#37474f] dark:text-zinc-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40"
              title={t.delete}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="text-[#37474f] dark:text-zinc-400"
              title={t.close}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Title */}
          <div>
            <input
              type="text"
              value={task.title}
              onChange={(e) => onUpdateField(task.id, "title", e.target.value)}
              className="w-full text-lg font-bold text-[#0d47a1] dark:text-[#f0f7ff] bg-transparent border-none p-0 focus:outline-none focus:ring-0"
              placeholder={t.titleLabel}
            />

            {/* Tags */}
            <div className="flex flex-wrap gap-2 items-center mt-3">
              <div className="flex items-center gap-1.5 bg-[#e3f2fd] dark:bg-zinc-900 border border-[#90caf9]/50 dark:border-zinc-800 px-3 py-1 rounded-full text-xs font-medium text-[#0d47a1] dark:text-[#f0f7ff]">
                <CalendarIcon className="w-3.5 h-3.5 text-[#2196f3]" />
                <input
                  type="date"
                  value={task.date}
                  onChange={(e) => onUpdateField(task.id, "date", e.target.value)}
                  className="bg-transparent border-none p-0 text-xs focus:outline-none cursor-pointer"
                />
              </div>

              <select
                value={task.category}
                onChange={(e) =>
                  onUpdateField(task.id, "category", e.target.value as Category)
                }
                className="bg-[#e3f2fd] dark:bg-zinc-900 text-[#0d47a1] dark:text-[#f0f7ff] border border-[#90caf9]/50 dark:border-zinc-800 text-xs font-semibold px-3 py-1 rounded-full focus:outline-none cursor-pointer"
              >
                <option value="Work" className="dark:bg-zinc-950">{t.work}</option>
                <option value="Personal" className="dark:bg-zinc-950">{t.personal}</option>
                <option value="Design" className="dark:bg-zinc-950">{t.design}</option>
                <option value="Shopping" className="dark:bg-zinc-950">{t.shopping}</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="flex items-center gap-2 text-xs font-bold text-[#0d47a1] dark:text-zinc-300 uppercase tracking-wider mb-2">
              <AlignLeft className="w-3.5 h-3.5" />
              {t.descriptionLabel}
            </label>
            <Textarea
              value={task.description || ""}
              onChange={(e) => onUpdateField(task.id, "description", e.target.value)}
              rows={4}
              placeholder={t.descriptionPlaceholder}
            />
          </div>

          {/* Subtasks */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="flex items-center gap-2 text-xs font-bold text-[#0d47a1] dark:text-zinc-300 uppercase tracking-wider">
                <CheckSquare className="w-3.5 h-3.5" />
                {t.subtasks}
              </label>
              <span className="text-xs text-[#37474f] dark:text-zinc-400 font-semibold">
                {completedSubtasks}/{task.subtasks.length}
              </span>
            </div>

            {task.subtasks.length > 0 && (
              <Progress value={progress} className="mb-4 h-1.5" />
            )}

            <div className="space-y-2 mb-3">
              <AnimatePresence initial={false}>
                {task.subtasks.map((st) => (
                  <motion.div
                    key={st.id}
                    layout
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/80 dark:hover:bg-zinc-900/80 border border-transparent hover:border-[#90caf9] dark:hover:border-zinc-800 group transition"
                  >
                    <input
                      type="checkbox"
                      checked={st.completed}
                      onChange={() => onToggleSubtask(task.id, st.id)}
                      className="custom-checkbox"
                    />
                    <span
                      className={`text-xs flex-1 ${
                        st.completed ? "line-through text-[#90caf9] dark:text-zinc-600" : "text-[#0d47a1] dark:text-zinc-100"
                      }`}
                    >
                      {st.text}
                    </span>
                    <button
                      onClick={() => onDeleteSubtask(task.id, st.id)}
                      className="opacity-0 group-hover:opacity-100 text-[#37474f] dark:text-zinc-400 hover:text-red-600 dark:hover:text-red-400 p-1 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Add Subtask */}
            <div className="flex gap-2">
              <Input
                type="text"
                value={newSubtaskText}
                onChange={(e) => setNewSubtaskText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddSubtask();
                  }
                }}
                placeholder={t.addSubtaskPlaceholder}
                className="h-8 text-xs"
              />
              <Button
                type="button"
                size="sm"
                onClick={handleAddSubtask}
              >
                {t.add}
              </Button>
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  );
}
