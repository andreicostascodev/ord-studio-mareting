const systems = [
  {
    index: "01",
    title: "Website & Core Pages",
    body: "A site that reflects how your business actually works. Structure, copy, and flow built around your offer, not a template.",
  },
  {
    index: "02",
    title: "Client Intake & Flow",
    body: "How leads find you, reach out, and convert. Forms, booking, confirmation, and onboarding, all connected and working together.",
  },
  {
    index: "03",
    title: "Automation & Follow-up",
    body: "Email sequences, form triggers, CRM updates, and reminders that run without you. Built once, maintained ongoing.",
  },
  {
    index: "04",
    title: "Tool & Platform Integration",
    body: "Your booking tool, CRM, payment processor, and communication stack, connected so they actually work as one.",
  },
  {
    index: "05",
    title: "Ongoing Operations",
    body: "Systems that evolve with your business. Updates, improvements, and new automations as your operations change.",
  },
]

export function Systems() {
  return (
    <section id="systems" className="py-24 border-t border-border" aria-label="Systems">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col gap-4 mb-16">
          <p className="font-mono text-[11px] text-muted-foreground/40 uppercase tracking-widest">
            Core capabilities
          </p>
          <h2 className="font-sans font-bold text-3xl md:text-4xl text-foreground max-w-lg leading-tight">
            What we actually build for you.
          </h2>
          <p className="font-sans text-[15px] text-muted-foreground max-w-[52ch] leading-relaxed">
            Every engagement is different. These are the five areas ORD Studio works across — from custom websites and client intake flows to automation, tool integrations, and ongoing operational support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {systems.map((s, i) => (
            <div
              key={s.index}
              className={`bg-background p-8 flex flex-col gap-4 hover:bg-card transition-colors duration-200 ${
                i === systems.length - 1 ? "md:col-span-1 lg:col-span-2" : ""
              }`}
            >
              <span className="font-mono text-xs text-accent">{s.index}</span>
              <h3 className="font-sans font-semibold text-[16px] text-foreground leading-snug">
                {s.title}
              </h3>
              <p className="font-sans text-[14px] text-muted-foreground leading-relaxed">
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
