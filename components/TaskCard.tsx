"use client";

import { Task, CATEGORY_STYLES } from "@/types/todo";
import { Badge } from "@/components/ui/badge";
import { Clock, CheckSquare, Trash2 } from "lucide-react";
import { motion } from "motion/react";

interface TaskCardProps {
  task: Task;
  isSelected: boolean;
  onSelect: (task: Task) => void;
  onToggle: (id: string, e: React.MouseEvent) => void;
  onDelete: (id: string, e: React.MouseEvent) => void;
}

export function TaskCard({
  task,
  isSelected,
  onSelect,
  onToggle,
  onDelete,
}: TaskCardProps) {
  const completedSubtasks = task.subtasks.filter((s) => s.completed).length;
  const hasSubtasks = task.subtasks.length > 0;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.16, ease: "easeOut" }}
      onClick={() => onSelect(task)}
      className={`task-card group bg-white dark:bg-zinc-950 rounded-2xl p-4 border cursor-pointer flex items-start gap-3.5 transition-all relative overflow-hidden ${
        isSelected
          ? "border-[#2196f3] ring-1 ring-[#2196f3]/40 shadow-sm"
          : "border-[#90caf9]/40 dark:border-zinc-800/80 hover:border-[#2196f3]/60 dark:hover:border-zinc-700"
      }`}
    >
      {/* Accent Indicator */}
      {isSelected && (
        <motion.div
          layoutId="active-indicator"
          className="absolute left-0 top-0 bottom-0 w-1 bg-[#0d47a1] dark:bg-[#2196f3]"
        />
      )}

      {/* Checkbox */}
      <motion.input
        type="checkbox"
        checked={task.completed}
        onChange={() => {}}
        onClick={(e) => onToggle(task.id, e)}
        whileTap={{ scale: 0.85 }}
        className="custom-checkbox mt-0.5"
      />

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <h4
            className={`text-xs font-bold truncate transition-colors ${
              task.completed
                ? "line-through text-[#90caf9] dark:text-zinc-600"
                : "text-[#0d47a1] dark:text-zinc-100"
            }`}
          >
            {task.title}
          </h4>
          <Badge className={CATEGORY_STYLES[task.category]?.badge}>
            {task.category}
          </Badge>
        </div>

        {task.description && (
          <p className="text-[11px] text-[#37474f] dark:text-zinc-400 mt-1 line-clamp-2 leading-relaxed font-normal">
            {task.description}
          </p>
        )}

        <div className="flex items-center gap-3 mt-2.5 text-[11px] text-[#37474f]/80 dark:text-zinc-400 font-medium">
          {task.time && (
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3 text-[#2196f3]" />
              {task.time}
            </span>
          )}
          {hasSubtasks && (
            <span className="flex items-center gap-1 text-[#0d47a1] dark:text-[#90caf9] font-semibold bg-[#e3f2fd] dark:bg-zinc-900 px-2 py-0.5 rounded-md border border-[#90caf9]/40 dark:border-zinc-800">
              <CheckSquare className="w-3 h-3 text-[#2196f3]" />
              {completedSubtasks}/{task.subtasks.length}
            </span>
          )}
        </div>
      </div>

      {/* Delete button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={(e) => onDelete(task.id, e)}
        className="opacity-0 group-hover:opacity-100 p-1 text-[#37474f] dark:text-zinc-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg transition cursor-pointer"
        title="Delete task"
      >
        <Trash2 className="w-3.5 h-3.5" />
      </motion.button>
    </motion.div>
  );
}
