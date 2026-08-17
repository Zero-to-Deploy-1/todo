"use client";

import { useState } from "react";
import { Task, Category } from "@/types/todo";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Translations } from "@/lib/i18n";

interface CreateTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (task: Task) => void;
  t: Translations;
}

export function CreateTaskModal({ isOpen, onClose, onCreate, t }: CreateTaskModalProps) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<Category>("Work");
  const [time, setTime] = useState("10:00 AM");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [description, setDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newTask: Task = {
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description.trim() || undefined,
      completed: false,
      category,
      time: time.trim() || undefined,
      date: date || new Date().toISOString().split("T")[0],
      subtasks: [],
    };

    onCreate(newTask);
    setTitle("");
    setDescription("");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0d47a1]/20 dark:bg-black/80 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: "spring", duration: 0.25, bounce: 0.05 }}
            className="bg-white dark:bg-zinc-950 rounded-2xl p-6 w-full max-w-md shadow-2xl border border-[#90caf9]/50 dark:border-zinc-800 relative z-10"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-[#0d47a1] dark:text-[#f0f7ff]">{t.createTaskTitle}</h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="text-[#37474f] dark:text-zinc-400 h-7 w-7"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="block text-[11px] font-bold text-[#0d47a1] dark:text-zinc-300 uppercase tracking-wider mb-1">
                  {t.titleLabel}
                </label>
                <Input
                  type="text"
                  autoFocus
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Design System Review"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-[#0d47a1] dark:text-zinc-300 uppercase tracking-wider mb-1">
                    {t.categoryLabel}
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Category)}
                    className="flex h-9 w-full rounded-xl border border-[#90caf9]/50 dark:border-zinc-800 bg-[#e3f2fd]/60 dark:bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-[#0d47a1] dark:text-[#f0f7ff] focus:outline-none focus:ring-2 focus:ring-[#2196f3]/20 cursor-pointer"
                  >
                    <option value="Work" className="dark:bg-zinc-950">{t.work}</option>
                    <option value="Personal" className="dark:bg-zinc-950">{t.personal}</option>
                    <option value="Design" className="dark:bg-zinc-950">{t.design}</option>
                    <option value="Shopping" className="dark:bg-zinc-950">{t.shopping}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#0d47a1] dark:text-zinc-300 uppercase tracking-wider mb-1">
                    {t.timeLabel}
                  </label>
                  <Input
                    type="text"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    placeholder="10:00 AM"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#0d47a1] dark:text-zinc-300 uppercase tracking-wider mb-1">
                  {t.dueDateLabel}
                </label>
                <Input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#0d47a1] dark:text-zinc-300 uppercase tracking-wider mb-1">
                  {t.descriptionLabel}
                </label>
                <Textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={t.descriptionPlaceholder}
                  rows={3}
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={onClose}
                  className="text-xs"
                >
                  {t.cancel}
                </Button>
                <Button
                  type="submit"
                  className="text-xs font-bold"
                >
                  {t.createTaskBtn}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
