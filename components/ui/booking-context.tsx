"use client"

import {
  createContext, useContext, useState,
  useCallback, useEffect,
} from "react"
import { createPortal } from "react-dom"
import Script from "next/script"
import { X } from "lucide-react"

// ── Context ───────────────────────────────────────────────────────────────────
interface BookingContextValue { openModal: () => void }
const BookingContext = createContext<BookingContextValue | null>(null)

export function useBookingModal() {
  const ctx = useContext(BookingContext)
  if (!ctx) throw new Error("useBookingModal must be inside BookingProvider")
  return ctx
}

// ── Modal portal ─────────────────────────────────────────────────────────────
// Always mounted after hydration so #cal-booking-embed is always in the DOM.
// Cal.com embed.js resolves the selector lazily when it processes the command
// queue — the div just needs to exist, not be visible.
function BookingModalPortal({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  // Body scroll lock
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [open])

  // Escape key
  useEffect(() => {
    if (!open) return
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose() }
    window.addEventListener("keydown", h)
    return () => window.removeEventListener("keydown", h)
  }, [open, onClose])

  return createPortal(
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: open ? "flex" : "none",
        alignItems: "center",
        justifyContent: "center",
        padding: "1rem",
      }}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.82)",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
        }}
      />

      {/* Panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Book a free audit call"
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          maxWidth: "900px",
          maxHeight: "90vh",
          display: "flex",
          flexDirection: "column",
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: "16px",
          overflow: "hidden",
          boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "20px 24px 16px",
            borderBottom: "1px solid var(--border)",
            flexShrink: 0,
          }}
        >
          <div>
            <p
              style={{
                fontFamily: "var(--font-fira-code),monospace",
                fontSize: "10px",
                color: "rgba(136,136,136,0.5)",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                margin: 0,
              }}
            >
              Free · 30 minutes · No commitment
            </p>
            <h2
              style={{
                fontFamily: "var(--font-montserrat),sans-serif",
                fontWeight: 700,
                fontSize: "18px",
                color: "var(--foreground)",
                margin: "4px 0 0",
              }}
            >
              Book a free audit call
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            style={{
              height: 32, width: 32, flexShrink: 0,
              display: "flex", alignItems: "center", justifyContent: "center",
              borderRadius: 8,
              background: "transparent", border: "none",
              color: "var(--muted-foreground)", cursor: "pointer",
            }}
            onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.08)")}
            onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
          >
            <X size={16} />
          </button>
        </div>

        {/* Cal.com renders into this div */}
        <div
          id="cal-booking-embed"
          style={{ width: "100%", flex: 1, minHeight: 600, overflow: "auto" }}
        />
      </div>
    </div>,
    document.body
  )
}

// ── Provider ──────────────────────────────────────────────────────────────────
export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  const openModal = useCallback(() => setOpen(true), [])
  const closeModal = useCallback(() => setOpen(false), [])

  // Mount portal only on client (document must exist for createPortal)
  useEffect(() => { setMounted(true) }, [])

  return (
    <BookingContext.Provider value={{ openModal }}>
      {children}

      {/*
        Cal.com embed — full snippet in one <script> block.
        The IIFE creates window.Cal stub + starts loading embed.js.
        Cal("init",...) / Cal.ns.ordstudio("inline",...) are queued immediately.
        When embed.js loads it processes the queue, resolves #cal-booking-embed,
        and renders the booking UI into it.
        strategy="afterInteractive" guarantees the DOM (incl. the portal div)
        is ready before this runs.
      */}
      {mounted && (
        <Script
          id="cal-booking"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
(function(C,A,L){let p=function(a,ar){a.q.push(ar)};let d=C.document;C.Cal=C.Cal||function(){let cal=C.Cal;let ar=arguments;if(!cal.loaded){cal.ns={};cal.q=cal.q||[];d.head.appendChild(d.createElement("script")).src=A;cal.loaded=true}if(ar[0]===L){const api=function(){p(api,arguments)};const namespace=ar[1];api.q=api.q||[];typeof namespace==="string"?(cal.ns[namespace]=api)&&p(api,ar):p(cal,ar);return}p(cal,ar)}})(window,"https://app.cal.com/embed/embed.js","init");
Cal("init","ordstudio",{origin:"https://cal.com"});
Cal.ns.ordstudio("inline",{elementOrSelector:"#cal-booking-embed",calLink:"ordstudio",layout:"month_view"});
Cal.ns.ordstudio("ui",{styles:{branding:{brandColor:"#ff7e3d"}},hideEventTypeDetails:false,layout:"month_view"});
`,
          }}
        />
      )}

      {mounted && <BookingModalPortal open={open} onClose={closeModal} />}
    </BookingContext.Provider>
  )
}
