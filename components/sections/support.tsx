import { Button } from "@/components/ui/button"

const pillars = [
  {
    title: "Updates on demand.",
    body: "Copy changes, new pages, visual fixes, form updates. You message us, we handle it. No ticket queue, no waiting for a developer to pick it up.",
  },
  {
    title: "Automation maintenance.",
    body: "Automations break when tools change. We monitor, catch failures, and keep your workflows running without you having to notice.",
  },
  {
    title: "System improvements.",
    body: "As your business evolves, your systems should too. We revisit what's built and improve it rather than just maintaining the status quo.",
  },
]

export function Support() {
  return (
    <section id="support" className="py-24 border-t border-border" aria-label="Ongoing support">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left: headline block */}
          <div className="flex flex-col gap-6 lg:sticky lg:top-28">
            <h2 className="font-sans font-bold text-3xl md:text-4xl text-foreground leading-tight">
              We don&apos;t hand off and disappear.
            </h2>
            <p className="font-sans text-[15px] text-muted-foreground leading-relaxed max-w-[46ch]">
              Most studios build and move on. We stay involved. As your business changes, your
              systems need to change with it. That&apos;s what ongoing support actually means.
            </p>
            <p className="font-sans text-[15px] text-muted-foreground leading-relaxed max-w-[46ch]">
              Monthly support is structured, not open-ended. We agree on scope, work inside it,
              and review together regularly. No surprise invoices, no scope creep.
            </p>
            <div className="pt-2">
              <Button
                render={
                  <a href="https://cal.com/ordstudio" target="_blank" rel="noopener noreferrer" />
                }
                variant="outline"
                size="sm"
                className="font-sans font-medium text-[13px] transition-all hover:scale-[1.02]"
              >
                Ask about support
              </Button>
            </div>
          </div>

          {/* Right: pillars */}
          <div className="flex flex-col divide-y divide-border">
            {pillars.map((p) => (
              <div key={p.title} className="py-8 flex flex-col gap-3">
                <h3 className="font-sans font-semibold text-[16px] text-foreground">
                  {p.title}
                </h3>
                <p className="font-sans text-[14px] text-muted-foreground leading-relaxed">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
