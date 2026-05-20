import React from "react"

const steps = [
  {
    number: "01",
    name: "Audit.",
    description:
      "We start by understanding your current setup, bottlenecks, and priorities. Free, no commitment.",
  },
  {
    number: "02",
    name: "Structure.",
    description:
      "We design the right system for your website, workflow, and client journey.",
  },
  {
    number: "03",
    name: "Build.",
    description:
      "We implement the core setup and create a cleaner, more reliable foundation.",
  },
  {
    number: "04",
    name: "Support.",
    description:
      "We continue with updates, improvements, and long-term support where needed.",
  },
]

export function HowItWorks() {
  return (
    <section id="process" className="py-24 border-t border-border" aria-label="Process">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col gap-4 mb-12">
          <p className="font-mono text-[11px] text-muted-foreground/40 uppercase tracking-widest">
            How ORD Studio works
          </p>
          <h2 className="font-sans font-bold text-3xl md:text-4xl text-foreground max-w-lg">
            From scattered to structured, step by step.
          </h2>
          <p className="font-sans text-[15px] text-muted-foreground max-w-[52ch] leading-relaxed">
            Every engagement follows four stages: audit, structure, build, and ongoing support. The process starts with a free call and has no commitment until you decide to proceed.
          </p>
        </div>

        {/* Desktop: horizontal steps with static connector lines */}
        <div className="hidden md:flex items-start">
          {steps.map((step, i) => (
            <React.Fragment key={step.number}>
              <div className="flex-1 flex flex-col items-center text-center gap-3 min-w-0">
                <div className="w-12 h-12 rounded-full border border-accent/30 bg-background flex items-center justify-center shrink-0">
                  <span className="font-mono text-xs text-accent">{step.number}</span>
                </div>
                <h3 className="font-sans font-semibold text-sm text-foreground">
                  {step.name}
                </h3>
                <p className="font-sans text-[13px] text-muted-foreground leading-relaxed max-w-[180px]">
                  {step.description}
                </p>
              </div>
              {i < steps.length - 1 && (
                <div className="flex-none w-12 pt-6">
                  <div className="h-px bg-border" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Mobile: vertical stepper */}
        <div className="flex md:hidden flex-col gap-0">
          {steps.map((step, i) => (
            <div key={step.number} className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full border border-accent/30 bg-background flex items-center justify-center shrink-0">
                  <span className="font-mono text-xs text-accent">{step.number}</span>
                </div>
                {i < steps.length - 1 && (
                  <div className="w-px flex-1 my-2 border-l border-dashed border-border" />
                )}
              </div>
              <div className="pb-10">
                <h3 className="font-sans font-semibold text-base text-foreground mt-2">
                  {step.name}
                </h3>
                <p className="font-sans text-[14px] text-muted-foreground leading-relaxed mt-1">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
