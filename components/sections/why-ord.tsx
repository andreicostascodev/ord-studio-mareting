const reasons = [
  {
    title: "You work with the founder directly.",
    body: "No account managers. No briefing layers. The person on the call is the person building your system.",
  },
  {
    title: "We diagnose before we build.",
    body: "The audit call is not a sales call. We use it to understand what's actually broken, then recommend the right scope. Not the biggest one.",
  },
  {
    title: "We stay involved after launch.",
    body: "Systems need maintenance as your business changes. We're structured for that. Not a handoff studio.",
  },
  {
    title: "We optimize for operations, not optics.",
    body: "A site that looks good but doesn't reflect how your business runs is just decoration. We build for how things actually work.",
  },
]

export function WhyOrd() {
  return (
    <section id="why-ord" className="py-24 border-t border-border" aria-labelledby="why-heading">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col gap-4 mb-16">
          <p className="font-mono text-[11px] text-muted-foreground/40 uppercase tracking-widest">
            Why ORD Studio
          </p>
          <h2 id="why-heading" className="font-sans font-bold text-3xl md:text-4xl text-foreground max-w-lg leading-tight">
            What makes working with us different.
          </h2>
          <p className="font-sans text-[15px] text-muted-foreground max-w-[52ch] leading-relaxed">
            ORD Studio is a direct-access studio run by its founder. No layers, no handoffs, no generic proposals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
          {reasons.map((r) => (
            <div key={r.title} className="flex flex-col gap-3 border-t border-border pt-8">
              <h3 className="font-sans font-semibold text-[17px] text-foreground leading-snug">
                {r.title}
              </h3>
              <p className="font-sans text-[14px] text-muted-foreground leading-relaxed">
                {r.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
