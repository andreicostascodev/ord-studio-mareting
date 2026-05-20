"use client"
import Link from "next/link"
import Image from "next/image"
import { Mail, ArrowUp } from "lucide-react"

const navLinks = [
  { label: "Services",  href: "#services" },
  { label: "Systems",   href: "#systems"  },
  { label: "Process",   href: "#process"  },
  { label: "Support",   href: "#support"  },
  { label: "FAQ",       href: "#faq"      },
  { label: "Contact",   href: "#contact"  },
]

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

const socialLinks = [
  {
    label: "Email",
    href: "mailto:hello@ord.studio",
    Icon: ({ className }: { className?: string }) => <Mail className={className} strokeWidth={1.5} />,
    external: false,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/andrei-costa%C8%99co-a09888368/",
    Icon: LinkedInIcon,
    external: true,
  },
  {
    label: "GitHub",
    href: "https://github.com/andreicostascodev",
    Icon: GitHubIcon,
    external: true,
  },
]

function scrollTop() {
  window.scroll({ top: 0, behavior: "smooth" })
}

const pill =
  "border border-dashed border-border/60 rounded-xl p-2.5 text-muted-foreground hover:text-foreground hover:-translate-y-0.5 transition-all duration-200"

export function Footer() {
  return (
    <footer className="border-t border-border" aria-label="Footer">

      {/* Top row: logo + description + nav columns */}
      <div className="max-w-[1280px] mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-12">

        {/* Left: logo + tagline */}
        <div className="flex flex-col gap-5 max-w-sm">
          <Link href="/" aria-label="ORD Studio">
            <Image
              src="/logo.png"
              alt="ORD Studio"
              width={80}
              height={34}
              className="h-[32px] w-auto opacity-80 hover:opacity-100 transition-opacity"
            />
          </Link>
          <p className="font-sans text-[13px] text-muted-foreground leading-relaxed">
            ORD Studio designs and builds websites, automations, and operating
            systems for founders and small businesses. Founded by{" "}
            <span className="text-foreground/70">Andrei Costașco</span>.
            Based in Chișinău, Moldova — working remotely worldwide.
          </p>
          <a
            href="mailto:hello@ord.studio"
            className="font-mono text-xs text-muted-foreground hover:text-accent transition-colors"
          >
            hello@ord.studio
          </a>
        </div>

        {/* Right: nav columns */}
        <div className="flex gap-16">
          <div className="flex flex-col gap-3">
            <p className="font-mono text-[10px] text-muted-foreground/40 uppercase tracking-widest mb-1">
              Navigation
            </p>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-sans text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <p className="font-mono text-[10px] text-muted-foreground/40 uppercase tracking-widest mb-1">
              Work with us
            </p>
            <a
              href="https://cal.com/ordstudio"
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Book a free call
            </a>
            <a
              href="mailto:hello@ord.studio"
              className="font-sans text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Send an email
            </a>
            <a
              href="https://www.linkedin.com/in/andrei-costa%C8%99co-a09888368/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-dashed border-border/40" />

      {/* Bottom row: social pills + copyright + scroll top */}
      <div className="max-w-[1280px] mx-auto px-6 py-7 flex flex-col sm:flex-row items-center justify-between gap-5">

        {/* Social icons */}
        <div className="flex items-center gap-3">
          {socialLinks.map(({ label, href, Icon, external }) => (
            <a
              key={label}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              aria-label={label}
              className={pill}
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p className="font-mono text-[11px] text-muted-foreground/40 tracking-wide">
          © {new Date().getFullYear()} ORD Studio
        </p>

        {/* Scroll to top */}
        <button
          onClick={scrollTop}
          aria-label="Back to top"
          className={pill}
        >
          <ArrowUp className="h-4 w-4" strokeWidth={1.5} />
        </button>

      </div>
    </footer>
  )
}
