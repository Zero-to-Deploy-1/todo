import * as React from "react";
import { cn } from "@/lib/utils";

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
}

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ className, value = 0, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "relative h-2 w-full overflow-hidden rounded-full bg-[#e3f2fd] dark:bg-[#0f2442]",
        className
      )}
      {...props}
    >
      <div
        className="h-full bg-gradient-to-r from-[#0d47a1] to-[#2196f3] dark:from-[#2196f3] dark:to-[#90caf9] transition-all duration-500 rounded-full"
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  )
);
Progress.displayName = "Progress";

export { Progress };
