"use client"
import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import { useBookingModal } from "@/components/ui/booking-context"

const navLinks = [
  { href: "#home",     label: "Home",     id: "home"     },
  { href: "#services", label: "Services", id: "services" },
  { href: "#systems",  label: "Systems",  id: "systems"  },
  { href: "#process",  label: "Process",  id: "process"  },
  { href: "#support",  label: "Support",  id: "support"  },
  { href: "#faq",      label: "FAQ",      id: "faq"      },
  { href: "#contact",  label: "Contact",  id: "contact"  },
]

export function Nav() {
  const [scrolled, setScrolled]   = useState(false)
  const [hidden, setHidden]       = useState(false)
  const [active, setActive]       = useState("home")
  const [menuOpen, setMenuOpen]   = useState(false)
  const [btnHover, setBtnHover]   = useState(false)
  const lastY = useRef(0)
  const shouldReduceMotion = useReducedMotion()
  const { openModal } = useBookingModal()

  /* Hide on scroll down, reveal on scroll up */
  useEffect(() => {
    const handler = () => {
      const y = window.scrollY
      setScrolled(y > 60)
      if (y < 60) { setHidden(false); lastY.current = y; return }
      setHidden(y > lastY.current + 4)
      if (y < lastY.current - 4) setHidden(false)
      lastY.current = y
    }
    window.addEventListener("scroll", handler, { passive: true })
    return () => window.removeEventListener("scroll", handler)
  }, [])

  /* Active section via IntersectionObserver */
  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.id)
    const observers: IntersectionObserver[] = []
    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id) },
        { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach((obs) => obs.disconnect())
  }, [])

  return (
    <motion.header
      initial={shouldReduceMotion ? false : { y: -80, opacity: 0 }}
      animate={{
        y: hidden ? -80 : 0,
        opacity: hidden ? 0 : 1,
      }}
      transition={{
        y:       { type: "spring", stiffness: 260, damping: 28 },
        opacity: { duration: 0.2, ease: "easeOut" },
      }}
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        backdropFilter: "blur(20px) saturate(160%)",
        WebkitBackdropFilter: "blur(20px) saturate(160%)",
        backgroundColor: scrolled ? "rgba(8,8,8,0.72)" : "rgba(8,8,8,0.45)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        boxShadow: scrolled
          ? "0 1px 0 rgba(255,255,255,0.05), inset 0 1px 0 rgba(255,255,255,0.04)"
          : "none",
        transition: "background-color 0.3s ease, box-shadow 0.3s ease",
      }}
    >
      <nav
        className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between relative"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15, duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
          <Link
            href="/"
            className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            aria-label="ORD Studio"
          >
            <Image
              src="/logo.png"
              alt="ORD Studio"
              width={88}
              height={38}
              className="h-[34px] w-auto opacity-90 hover:opacity-100 transition-opacity duration-200"
              priority
            />
          </Link>
        </motion.div>

        {/* Desktop links — centered */}
        <motion.div
          className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center gap-7"
          initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
          {navLinks.map((link, i) => {
            const isActive = active === link.id
            return (
              <motion.a
                key={link.href}
                href={link.href}
                initial={shouldReduceMotion ? false : { opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.22 + i * 0.05,
                  duration: 0.4,
                  ease: [0.21, 0.47, 0.32, 0.98],
                }}
                className={`group relative font-sans text-[13px] font-medium tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm pb-0.5 ${
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
                {/* Underline: solid on active, grows from center on hover */}
                <span
                  className={`absolute -bottom-0.5 left-0 right-0 h-px bg-accent transition-all duration-300 ${
                    isActive
                      ? "opacity-100 scale-x-100"
                      : "opacity-0 scale-x-0 group-hover:opacity-60 group-hover:scale-x-100"
                  }`}
                  style={{ transformOrigin: "center" }}
                />
              </motion.a>
            )
          })}
        </motion.div>

        {/* Desktop CTA button */}
        <motion.div
          className="hidden lg:flex items-center"
          initial={shouldReduceMotion ? false : { opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
          <div
            className="relative overflow-hidden rounded-[var(--radius)]"
            onMouseEnter={() => setBtnHover(true)}
            onMouseLeave={() => setBtnHover(false)}
          >
            {/* Shimmer sweep */}
            <AnimatePresence>
              {btnHover && (
                <motion.span
                  className="pointer-events-none absolute inset-0 z-10"
                  initial={{ x: "-100%", skewX: "-12deg" }}
                  animate={{ x: "200%" }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: "easeInOut" }}
                  style={{
                    background:
                      "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.12) 50%, transparent 100%)",
                  }}
                />
              )}
            </AnimatePresence>

            <button
              onClick={openModal}
              className="relative inline-flex items-center gap-1.5 font-sans font-medium text-[13px] h-7 px-2.5 rounded-lg bg-primary text-primary-foreground transition-all duration-200 hover:scale-[1.03] hover:bg-primary/90 hover:shadow-lg hover:shadow-accent/15 active:scale-[0.98]"
            >
              Book a free call
              <motion.span
                aria-hidden="true"
                animate={btnHover ? { x: 0, opacity: 1 } : { x: -6, opacity: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="inline-block text-[11px]"
              >
                →
              </motion.span>
            </button>
          </div>
        </motion.div>

        {/* Mobile hamburger */}
        <motion.button
          className="lg:hidden w-9 h-9 flex flex-col items-center justify-center gap-[5px] rounded-md hover:bg-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((v) => !v)}
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          whileTap={{ scale: 0.9 }}
        >
          <span
            className={`w-5 h-px bg-foreground block transition-all duration-200 ${
              menuOpen ? "rotate-45 translate-y-[7px]" : ""
            }`}
          />
          <span
            className={`w-5 h-px bg-foreground block transition-all duration-200 ${
              menuOpen ? "opacity-0 scale-x-0" : ""
            }`}
          />
          <span
            className={`w-5 h-px bg-foreground block transition-all duration-200 ${
              menuOpen ? "-rotate-45 -translate-y-[7px]" : ""
            }`}
          />
        </motion.button>
      </nav>

      {/* Mobile menu — animated */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="lg:hidden overflow-hidden border-t border-white/[0.06]"
            style={{
              background: "rgba(8,8,8,0.88)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
            }}
          >
            <div className="px-6 py-6 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: i * 0.04,
                    duration: 0.28,
                    ease: [0.21, 0.47, 0.32, 0.98],
                  }}
                  className={`font-sans font-medium text-[15px] py-3 border-b border-border/50 transition-colors ${
                    active === link.id
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.04 + 0.05, duration: 0.28 }}
              >
                <button
                  onClick={() => { setMenuOpen(false); openModal() }}
                  className="w-full mt-5 inline-flex items-center justify-center font-sans font-medium text-sm h-9 px-4 rounded-lg bg-primary text-primary-foreground transition-all hover:bg-primary/90 active:scale-[0.98]"
                >
                  Book a free call
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
