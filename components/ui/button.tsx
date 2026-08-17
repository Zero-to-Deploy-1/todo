import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2196f3] disabled:pointer-events-none disabled:opacity-40 active:scale-[0.98] cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-[#0d47a1] dark:bg-[#2196f3] text-white shadow-md shadow-[#0d47a1]/20 dark:shadow-[#2196f3]/20 hover:bg-[#0d47a1]/90 dark:hover:bg-[#2196f3]/90",
        destructive:
          "bg-red-500 text-white shadow-sm hover:bg-red-600",
        outline:
          "border border-[#90caf9]/60 dark:border-zinc-800 bg-white dark:bg-zinc-900/80 hover:bg-[#e3f2fd] dark:hover:bg-zinc-800 text-[#0d47a1] dark:text-[#f0f7ff]",
        secondary:
          "bg-[#e3f2fd] dark:bg-zinc-900 text-[#0d47a1] dark:text-[#90caf9] hover:bg-[#90caf9]/40 dark:hover:bg-zinc-800 border border-[#90caf9]/30 dark:border-zinc-800",
        ghost:
          "hover:bg-[#e3f2fd] dark:hover:bg-zinc-900 text-[#37474f] dark:text-zinc-400 hover:text-[#0d47a1] dark:hover:text-white",
        link: "text-[#2196f3] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-7 px-3 text-[11px]",
        lg: "h-11 px-6 text-sm rounded-2xl",
        icon: "h-9 w-9 rounded-xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
