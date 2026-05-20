"use client"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    id: "item-1",
    q: "What does ORD Studio do?",
    a: "ORD Studio designs and builds websites, automation systems, and digital operating foundations for founders and small businesses. We help businesses reduce manual work, fix disconnected tools, and create structured systems they can build on. Based in Chișinău, Moldova — working remotely with clients worldwide.",
  },
  {
    id: "item-2",
    q: "Who do you typically work with?",
    a: "We work with founders and small business owners — usually early-stage or scaling — who have outgrown manual processes but aren't ready for a full in-house team. They need someone to design, build, and maintain the digital side of their business without the overhead of hiring.",
  },
  {
    id: "item-3",
    q: "What is the free audit call?",
    a: "It's a focused 30-minute conversation. We look at your current tools, website, workflows, and bottlenecks. At the end you get a clear read on what's working, what's not, and what we'd recommend — whether you work with us or not. No pitch, no commitment required.",
  },
  {
    id: "item-4",
    q: "How does pricing work?",
    a: "There are no fixed public rates. Every business has different needs, tools, and priorities — so scope and pricing are worked out after the audit call. We recommend what's right, not what's biggest. You'll always know the cost before anything starts.",
  },
  {
    id: "item-5",
    q: "Do you offer ongoing support after a project is launched?",
    a: "Yes. We offer structured monthly support and a long-term ops retainer for businesses that want ongoing maintenance, updates, and system improvements. We don't hand off and disappear. As your business changes, your systems should too — that's what we stay for.",
  },
  {
    id: "item-6",
    q: "Can you work with my existing website or tools?",
    a: "Yes. We can work within what you already have or rebuild where it makes sense. We don't push rewrites unless there's a clear reason for it. The audit call usually makes that obvious quickly.",
  },
  {
    id: "item-7",
    q: "How long does a typical project take?",
    a: "A full Setup engagement typically takes 3–6 weeks depending on scope and how quickly decisions get made on your end. We work in a structured way with clear milestones, not open-ended timelines. The audit call helps set realistic expectations for your specific situation.",
  },
  {
    id: "item-8",
    q: "Do you work with clients outside Moldova?",
    a: "Yes. We work remotely with clients across Europe and worldwide. Time zone and communication format are sorted in the audit call. Most of our process is async-friendly.",
  },
  {
    id: "item-9",
    q: "Who will I actually be working with?",
    a: "You work directly with Andrei Costașco — the founder. There are no account managers, no briefing layers, no junior staff who pass messages along. The person on the audit call is the person doing the work.",
  },
  {
    id: "item-10",
    q: "What makes ORD Studio different from a typical web agency?",
    a: "Most agencies build and move on. We stay involved. We also start with a diagnosis — not a proposal — because the right scope isn't always obvious until we understand how the business actually operates. We optimize for operations and outcomes, not just visual output.",
  },
  {
    id: "item-11",
    q: "What technology do you build with?",
    a: "Our default stack for new builds is Next.js, Tailwind CSS, and React, deployed on Vercel. For automations we work with tools like Make, Zapier, and native integrations depending on the existing stack. We're not locked to a specific platform — we use what fits the business.",
  },
  {
    id: "item-12",
    q: "How do I get started?",
    a: "Book a free audit call at cal.com/ordstudio. It's 30 minutes, free, and requires no commitment. We'll look at your current setup and tell you honestly what we'd recommend. If it's a good fit to work together, we'll outline the right next step.",
  },
]

export function FAQ() {
  return (
    <section id="faq" className="py-24 border-t border-border" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-5xl px-6">
        {/* Header */}
        <div className="mx-auto max-w-xl text-center mb-12">
          <h2 id="faq-heading" className="font-sans font-bold text-3xl md:text-4xl text-foreground">
            Frequently Asked Questions
          </h2>
          <p className="font-sans text-[15px] text-muted-foreground mt-4 leading-relaxed">
            Honest answers to common questions about working with ORD Studio.
          </p>
        </div>

        {/* Accordion */}
        <div className="mx-auto max-w-xl">
          <Accordion className="w-full bg-card border border-border rounded-2xl px-8 py-3 shadow-sm">
            {faqs.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="border-dashed"
              >
                <AccordionTrigger className="font-sans font-medium text-[15px] text-foreground hover:text-accent transition-colors py-4 text-left">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="font-sans text-[14px] leading-relaxed text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <p className="font-sans text-sm text-muted-foreground mt-6 px-2">
            Still have questions?{" "}
            <a
              href="mailto:hello@ord.studio"
              className="font-medium text-foreground hover:text-accent transition-colors underline underline-offset-4"
            >
              Send us a message.
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
