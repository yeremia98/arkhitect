"use client"
import { cn } from "@/lib/utils"

export function Progress({ value, className, ...props }: React.HTMLAttributes<HTMLDivElement> & { value: number }) {
  return (
    <div className={cn("relative h-2 w-full overflow-hidden rounded-full bg-muted", className)} {...props}>
      <div
        className="h-full w-full flex-1 bg-primary transition-all duration-300 ease-in-out rounded-full"
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  )
}
