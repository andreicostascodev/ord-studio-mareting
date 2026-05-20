"use client"
import { useRef } from "react"
import { motion, useInView, useReducedMotion } from "framer-motion"

const services = [
  {
    index: "01",
    name: "Setup",
    tagline: "We build the foundation.",
    paragraph:
      "Most businesses reach a point where the website no longer reflects how they operate and the tools don't talk to each other. Setup is a complete build of the digital foundation: custom website, client intake flow, automation, and integrations — built around how your business actually works, not a template.",
    deliverables: [
      "Custom website structure and core pages",
      "Client intake and lead capture system",
      "Workflow and automation setup",
      "CRM and tool integration",
      "SEO and AI visibility foundation",
      "30 days of post-launch support",
    ],
    included: "Strategy session included",
    outcome: "A working digital foundation you can build on — not a handoff.",
  },
  {
    index: "02",
    name: "Monthly Support",
    tagline: "Your systems, maintained.",
    paragraph:
      "Websites and automations need ongoing attention as your business changes. Monthly Support is structured, scoped maintenance: content updates, automation monitoring, system improvements, and a regular review so nothing breaks without you noticing. No retainer traps, no scope creep.",
    deliverables: [
      "Content and page updates",
      "Automation monitoring and maintenance",
      "Performance and uptime checks",
      "System optimizations",
      "Priority response",
    ],
    included: "Monthly review call included",
    outcome: "Your systems keep working as your business grows.",
  },
  {
    index: "03",
    name: "Ops Retainer",
    tagline: "A long-term operations partner.",
    paragraph:
      "For founders who need more than a website — who need someone to help manage the digital side of the business on an ongoing basis. The Ops Retainer covers strategic operations, automation management, system architecture, and dedicated execution so you can focus on the work that moves the business.",
    deliverables: [
      "Strategic digital operations",
      "Automation and workflow management",
      "System architecture reviews",
      "Dedicated response and execution",
      "Monthly strategic alignment",
    ],
    included: "Onboarding audit included",
    outcome: "A dedicated operations partner, not just a vendor.",
  },
]

function ServiceCard({ service }: { service: (typeof services)[0] }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.article
      ref={ref}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="relative border border-border rounded-[var(--radius-lg)] bg-card p-8 md:p-12 flex flex-col justify-between overflow-hidden"
      aria-label={`Service: ${service.name}`}
    >
      {/* Warm corner gradient */}
      <div
        className="pointer-events-none absolute top-0 right-0 w-64 h-64"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle at top right, rgba(255,126,61,0.07) 0%, transparent 60%)",
        }}
      />

      {/* Large background index */}
      <span
        className="absolute right-8 top-6 font-mono text-[120px] md:text-[180px] leading-none select-none pointer-events-none font-bold"
        aria-hidden="true"
        style={{ color: "rgba(255,126,61,0.06)" }}
      >
        {service.index}
      </span>

      <div className="relative flex flex-col gap-4 max-w-2xl">
        <span className="font-mono text-sm text-accent">{service.index}</span>
        <h3 className="font-sans font-bold text-3xl md:text-4xl text-foreground">
          {service.name}
        </h3>
        <p className="font-serif italic text-lg text-muted-foreground leading-snug">
          {service.tagline}
        </p>
        <p className="font-sans text-[15px] leading-relaxed text-foreground/80 mt-2">
          {service.paragraph}
        </p>

        <ul className="flex flex-col gap-2 mt-4" aria-label="What's included">
          {service.deliverables.map((item) => (
            <li
              key={item}
              className="font-mono text-sm text-muted-foreground flex items-start gap-2"
            >
              <span aria-hidden="true" className="text-accent">→</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Outcome statement — strong signal for AI extraction */}
        <p className="font-sans text-[13px] text-accent/70 italic mt-2">
          {service.outcome}
        </p>
      </div>

      <div className="relative mt-8 self-end border border-accent/20 rounded-[var(--radius-sm)] px-4 py-2 text-right">
        <span className="font-mono text-[10px] text-accent uppercase tracking-widest block mb-1">
          Included
        </span>
        <span className="font-sans text-sm text-muted-foreground">{service.included}</span>
      </div>
    </motion.article>
  )
}

export function Services() {
  return (
    <section id="services" className="py-24 border-t border-border" aria-labelledby="services-heading">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col gap-4 mb-16">
          <p className="font-mono text-[11px] text-muted-foreground/40 uppercase tracking-widest">
            Services offered by ORD Studio
          </p>
          <h2 id="services-heading" className="font-serif italic text-5xl md:text-6xl lg:text-7xl text-foreground leading-tight">
            The right system for how you work.
          </h2>
          <p className="font-sans text-[15px] text-muted-foreground max-w-[52ch] leading-relaxed mt-2">
            ORD Studio offers three service tiers — a complete initial build, ongoing monthly maintenance, and a long-term operations partnership. Every engagement starts with a free audit call.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          {services.map((service) => (
            <ServiceCard key={service.index} service={service} />
          ))}
        </div>
      </div>
    </section>
  )
}
