"use client"
import { useBookingModal } from "@/components/ui/booking-context"
import { GradientGlow } from "@/components/gradient-glow"

export function AuditCTA() {
  const { openModal } = useBookingModal()
  return (
    <section className="relative py-24 border-t border-border overflow-hidden">
      <GradientGlow intensity="subtle" position="center" />
      <div className="relative max-w-[1280px] mx-auto px-6 flex flex-col items-center text-center">
        <h2 className="font-sans font-bold text-3xl md:text-4xl text-foreground mb-6 leading-tight max-w-xl">
          Start with a free audit call.
        </h2>
        <p className="font-sans text-[15px] leading-relaxed text-muted-foreground mb-8 max-w-[52ch]">
          Every business has different needs, tools, and priorities. We start with a free audit
          call to understand your current setup and recommend the best next step.
        </p>
        <button
          onClick={openModal}
          className="inline-flex items-center justify-center font-sans font-medium text-[15px] px-8 h-9 rounded-lg bg-primary text-primary-foreground transition-all hover:bg-primary/90 hover:scale-[1.02] active:scale-[0.98]"
        >
          Schedule your free call
        </button>
      </div>
    </section>
  )
}
