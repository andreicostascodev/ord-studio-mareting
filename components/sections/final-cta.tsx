"use client"
import { useBookingModal } from "@/components/ui/booking-context"
import { GradientGlow } from "@/components/gradient-glow"

export function FinalCTA() {
  const { openModal } = useBookingModal()
  return (
    <section
      id="contact"
      className="relative py-32 border-t border-border text-center overflow-hidden"
      aria-label="Contact"
    >
      <GradientGlow intensity="medium" position="center" />

      <div className="relative max-w-[1280px] mx-auto px-6 flex flex-col items-center gap-6">
        <h2 className="font-serif italic text-4xl md:text-5xl lg:text-6xl text-foreground max-w-2xl leading-tight">
          If your business feels scattered, manual, or harder to manage than it should be, start with a free audit call.
        </h2>
        <p className="font-sans text-[1.0625rem] text-muted-foreground max-w-[48ch]">
          No pitch deck. No retainer. Just tell us what you are working with and we will tell you
          what we would do differently.
        </p>
        <button
          onClick={openModal}
          className="inline-flex items-center justify-center font-sans font-medium text-[15px] px-8 h-9 rounded-lg bg-primary text-primary-foreground mt-2 transition-all hover:bg-primary/90 hover:scale-[1.02] hover:shadow-md active:scale-[0.98]"
        >
          Book a free audit call
        </button>
        <p className="font-mono text-sm text-muted-foreground">
          Or write directly to{" "}
          <a
            href="mailto:andreicostasco3@gmail.com"
            className="underline underline-offset-4 hover:text-accent transition-colors"
          >
            andreicostasco3@gmail.com
          </a>
        </p>
      </div>
    </section>
  )
}
