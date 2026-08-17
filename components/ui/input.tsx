import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-9 w-full rounded-xl border border-[#90caf9]/50 dark:border-zinc-800 bg-[#e3f2fd]/60 dark:bg-zinc-900 px-3.5 py-2 text-xs text-[#0d47a1] dark:text-[#f0f7ff] placeholder:text-[#37474f]/60 dark:placeholder:text-zinc-500 focus-visible:outline-none focus-visible:bg-white dark:focus-visible:bg-zinc-900 focus-visible:border-[#2196f3] focus-visible:ring-2 focus-visible:ring-[#2196f3]/20 disabled:cursor-not-allowed disabled:opacity-50 transition-all",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
