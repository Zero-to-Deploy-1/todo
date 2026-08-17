export type Category = "Work" | "Personal" | "Design" | "Shopping";

export interface Subtask {
  id: string;
  text: string;
  completed: boolean;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  category: Category;
  time?: string;
  date: string;
  subtasks: Subtask[];
}

export const CATEGORY_STYLES: Record<Category, { badge: string; dot: string }> = {
  Work: {
    badge: "bg-[#0d47a1] text-white dark:bg-[#0d47a1]/80 dark:text-blue-100 border border-blue-900/50",
    dot: "bg-[#0d47a1] dark:bg-[#2196f3]",
  },
  Personal: {
    badge: "bg-[#2196f3] text-white dark:bg-[#2196f3]/80 dark:text-white border border-blue-500/40",
    dot: "bg-[#2196f3]",
  },
  Design: {
    badge: "bg-[#90caf9] text-[#0d47a1] dark:bg-[#90caf9]/20 dark:text-[#90caf9] border border-[#90caf9]/40",
    dot: "bg-[#90caf9]",
  },
  Shopping: {
    badge: "bg-[#e3f2fd] text-[#0d47a1] dark:bg-[#e3f2fd]/10 dark:text-[#e3f2fd] border border-[#90caf9]/30",
    dot: "bg-[#bbdefb] dark:bg-[#90caf9]",
  },
};
