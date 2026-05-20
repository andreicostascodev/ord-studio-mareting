import { Marquee } from "@/components/ui/marquee"

type ClientItem = {
  text: string
  style: string
  ariaHidden?: boolean
}

const clients: ClientItem[] = [
  {
    text: "detangler.co.uk",
    style: "font-serif italic text-lg font-normal tracking-tight",
  },
  {
    text: "Your brand →",
    style: "font-sans font-bold text-base tracking-wide uppercase",
  },
  {
    text: "next launch",
    style: "font-mono text-sm lowercase tracking-wider",
  },
  {
    text: "in production",
    style: "font-serif italic text-base text-muted-foreground",
  },
  {
    text: "coming soon",
    style: "font-sans font-normal text-sm text-muted-foreground tracking-[0.1em]",
  },
  {
    text: "[your name here]",
    style: "font-sans font-medium text-base tracking-[0.08em]",
  },
  {
    text: "TBD",
    style: "font-mono text-xs text-muted-foreground/60 tracking-widest uppercase",
    ariaHidden: true,
  },
  {
    text: "→ your studio",
    style: "font-serif text-base font-normal tracking-tight",
  },
]

export function MarqueeSection() {
  return (
    <section className="py-20 border-t border-border overflow-hidden" aria-label="Clients">
      <div className="max-w-[1280px] mx-auto px-6 mb-10">
        <p className="font-mono text-sm text-muted-foreground tracking-wide">
          {`// 01 ── In good company`}
        </p>
      </div>

      <Marquee pauseOnHover className="[--duration:35s]">
        {clients.map((client, i) => (
          <div
            key={i}
            aria-hidden={client.ariaHidden ? "true" : undefined}
            className={`mx-12 flex items-center text-foreground/80 hover:text-foreground transition-colors select-none ${client.style}`}
          >
            {client.text}
          </div>
        ))}
      </Marquee>

      <div className="max-w-[1280px] mx-auto px-6 mt-10">
        <p className="font-sans text-sm text-muted-foreground">
          One real client in the marquee so far. detangler.co.uk went live April 2026. The rest of those slots are yours.
        </p>
      </div>
    </section>
  )
}
