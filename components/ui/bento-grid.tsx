import { cn } from "@/lib/utils"
import { CSSProperties, ReactNode } from "react"

export function BentoGrid({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-min", className)}>
      {children}
    </div>
  )
}

export function BentoCard({
  className,
  children,
  large = false,
  style,
}: {
  className?: string
  children: ReactNode
  large?: boolean
  style?: CSSProperties
}) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-lg)] border border-border bg-card p-6 flex flex-col gap-3",
        large && "md:col-span-2 md:row-span-2",
        className
      )}
      style={style}
    >
      {children}
    </div>
  )
}
