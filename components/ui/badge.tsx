import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-[#0d47a1] dark:bg-[#2196f3] text-white shadow hover:opacity-90",
        secondary:
          "border-[#90caf9]/40 dark:border-zinc-800 bg-[#e3f2fd] dark:bg-zinc-900 text-[#0d47a1] dark:text-[#90caf9]",
        destructive:
          "border-transparent bg-red-100 dark:bg-red-950/50 text-red-700 dark:text-red-300",
        outline:
          "text-[#0d47a1] dark:text-zinc-300 border-[#90caf9]/50 dark:border-zinc-800 bg-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
