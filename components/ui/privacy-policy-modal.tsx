"use client"

import { useRef, useState } from "react"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog"

const privacySections = [
  {
    title: "Information Collected",
    content:
      "We may collect your name, email address, phone number, business name, project inquiry details, and related information you share with us. We also collect basic technical usage data through website analytics, such as pages visited, time spent on site, and browser type.",
  },
  {
    title: "How Information Is Collected",
    content:
      "Information is collected when you submit a contact form, send an email, book a call through our scheduling tool, or interact with our website. Analytics data is collected passively through tools we use to understand how visitors engage with the site.",
  },
  {
    title: "How Information Is Used",
    content:
      "We use your information to respond to inquiries, manage projects, deliver services, send invoices, provide ongoing support, and improve the website. We do not use your information for unrelated marketing without your consent.",
  },
  {
    title: "Sharing of Information",
    content:
      "ORD Studio does not sell personal information. Data may be shared only when necessary with trusted service providers such as hosting platforms, analytics tools, payment processors, scheduling software, email tools, and legal or accounting services. These parties are bound to handle your data responsibly.",
  },
  {
    title: "Data Protection",
    content:
      "We take reasonable steps to protect the information we hold, including using secure tools and limiting access to relevant team members. No online system is entirely risk-free, but we treat your data with care and professionalism.",
  },
  {
    title: "Cookies and Analytics",
    content:
      "Our website may use cookies or third-party analytics tools to measure performance and improve user experience. These tools collect anonymized data and do not identify you personally. You may adjust cookie settings through your browser.",
  },
  {
    title: "User Rights",
    content:
      "You may request access to, correction of, or deletion of your personal data at any time by contacting us directly. We will respond to reasonable requests within a reasonable timeframe.",
  },
  {
    title: "Policy Updates",
    content:
      "This policy may be updated as our practices evolve. Continued use of the website after changes have been posted constitutes awareness of the updated policy. We encourage you to review this page periodically.",
  },
]

export default function PrivacyPolicyModal() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const contentRef = useRef<HTMLDivElement>(null)

  const handleScroll = () => {
    const content = contentRef.current
    if (!content) return
    const progress = Math.min(
      1,
      content.scrollTop / (content.scrollHeight - content.clientHeight)
    )
    setScrollProgress(progress)
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="font-sans text-[13px] font-medium text-muted-foreground hover:text-foreground border border-border rounded-lg px-4 py-2 transition-colors hover:border-border/80">
          View Privacy Policy
        </button>
      </DialogTrigger>
      <DialogContent className="flex flex-col p-0 sm:max-h-[80vh] sm:max-w-lg gap-0 !rounded-2xl overflow-hidden">
        <DialogHeader className="px-6 py-4 border-b border-border">
          <DialogTitle className="text-base font-semibold text-foreground">
            Privacy Policy
          </DialogTitle>
        </DialogHeader>

        <div
          ref={contentRef}
          onScroll={handleScroll}
          className="overflow-y-auto px-6 py-5 flex-1 flex flex-col gap-5"
          style={{ maxHeight: "55vh" }}
        >
          {privacySections.map((section, idx) => (
            <div key={idx} className="flex flex-col gap-1.5">
              <p className="font-sans font-semibold text-[13px] text-foreground">
                {section.title}
              </p>
              <p className="font-sans text-[13px] text-muted-foreground leading-relaxed">
                {section.content}
              </p>
            </div>
          ))}
        </div>

        {/* Scroll progress bar */}
        <div className="h-px bg-border/50 mx-0">
          <div
            className="h-full bg-accent transition-all duration-150"
            style={{ width: `${scrollProgress * 100}%` }}
          />
        </div>

        <DialogFooter className="px-6 py-4 border-t border-border flex flex-row justify-between items-center gap-3">
          <p className="font-mono text-[10px] text-muted-foreground/40 tracking-widest uppercase">
            {scrollProgress < 1 ? "Scroll to read" : "Read in full"}
          </p>
          <div className="flex gap-2">
            <DialogClose asChild>
              <button className="font-sans text-[13px] font-medium text-muted-foreground hover:text-foreground border border-border rounded-lg px-4 py-2 transition-colors">
                Decline
              </button>
            </DialogClose>
            <DialogClose asChild>
              <button
                disabled={scrollProgress < 1}
                className="font-sans text-[13px] font-medium bg-accent text-black rounded-lg px-4 py-2 transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-90"
              >
                Accept
              </button>
            </DialogClose>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
