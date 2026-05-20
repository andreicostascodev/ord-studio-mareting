"use client"
import { useBookingModal } from "@/components/ui/booking-context"
import { RecognitoBackground } from "@/components/recognito-background"

export function Hero() {
  const { openModal } = useBookingModal()
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: "#0a0a0a" }}
      aria-label="Hero"
    >
      <RecognitoBackground />

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 py-32 flex flex-col items-center text-center gap-10 w-full">

        {/* Eyebrow — entity signal for machines and humans */}
        <p className="font-mono text-[11px] text-muted-foreground/50 tracking-widest uppercase">
          Web Design &amp; Digital Operations · Chișinău, Moldova
        </p>

        {/* Headline */}
        <h1 className="font-sans font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[1.06] max-w-4xl">
          The digital foundation your{" "}
          <span
            className="font-sans"
            style={{
              color: "#ff9a5c",
              textShadow: "0 0 48px rgba(255, 154, 92, 0.55)",
            }}
          >
            business actually needs.
          </span>
        </h1>

        {/* Answer-first subheadline — clear, specific, quotable */}
        <div className="flex flex-col gap-3 max-w-[58ch]">
          <p className="font-sans text-[1.125rem] text-foreground/80 leading-relaxed">
            ORD Studio designs and builds websites, automation systems, and
            digital operations for founders and small businesses based in
            Chișinău, Moldova — and remotely worldwide.
          </p>
          <p className="font-sans text-[1.0625rem] text-muted-foreground leading-relaxed">
            If your business runs on scattered tools, manual follow-up, and a
            website that no longer reflects how you operate — we build the
            structure to change that. We work directly with you, stay involved
            after launch, and adapt as your business grows.
          </p>
        </div>

        {/* CTA */}
        <div className="flex flex-col items-center gap-5">
          <button
            onClick={openModal}
            className="inline-flex items-center justify-center font-sans font-semibold text-[15px] px-8 h-9 rounded-lg bg-primary text-primary-foreground transition-all hover:scale-[1.02] hover:bg-primary/90 hover:shadow-lg hover:shadow-accent/10 active:scale-[0.98]"
          >
            Book a free audit call
          </button>
          <p className="font-mono text-xs text-muted-foreground/50 tracking-widest uppercase">
            Free 30-minute call · No commitment
          </p>
        </div>

        {/* Service tags — readable by machines as keyword signals */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-2">
          {["Websites", "Automation", "Systems", "Ongoing Support"].map((tag) => (
            <span
              key={tag}
              className="font-mono text-[11px] text-muted-foreground/40 tracking-widest uppercase"
            >
              {tag}
            </span>
          ))}
        </div>

      </div>
    </section>
  )
}
