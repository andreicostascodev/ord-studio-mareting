import { ReactNode } from "react"

interface BrowserMockupProps {
  url: string
  children?: ReactNode
}

export function BrowserMockup({ url, children }: BrowserMockupProps) {
  return (
    <div className="rounded-[var(--radius-lg)] border border-border overflow-hidden shadow-sm">
      {/* Chrome bar */}
      <div className="flex items-center gap-1.5 px-4 py-3 bg-muted border-b border-border">
        <div className="w-3 h-3 rounded-full bg-accent" aria-hidden="true" />
        <div className="w-3 h-3 rounded-full bg-accent" aria-hidden="true" />
        <div className="w-3 h-3 rounded-full bg-accent" aria-hidden="true" />
        <div className="flex-1 mx-4 max-w-xs">
          <div className="bg-background rounded-[var(--radius-sm)] px-3 py-1">
            <span className="font-mono text-xs text-muted-foreground">{url}</span>
          </div>
        </div>
      </div>
      {/* Viewport */}
      <div className="bg-muted/40 aspect-[16/10] flex items-center justify-center">
        {children ?? (
          <span className="font-mono text-sm text-muted-foreground text-center px-4">
            Screenshot: {url} hero section
          </span>
        )}
      </div>
    </div>
  )
}
