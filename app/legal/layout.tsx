import Link from "next/link"
import Image from "next/image"

const legalLinks = [
  { href: "/legal/terms",   label: "Terms of Service" },
  { href: "/legal/privacy", label: "Privacy Policy"   },
  { href: "/legal/eula",    label: "EULA"             },
  { href: "/legal/refund",  label: "Refund Policy"    },
]

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top bar */}
      <header className="border-b border-border">
        <div className="max-w-[1280px] mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" aria-label="ORD Studio">
            <Image
              src="/logo.png"
              alt="ORD Studio"
              width={80}
              height={34}
              className="h-[28px] w-auto opacity-80 hover:opacity-100 transition-opacity"
            />
          </Link>
          <Link
            href="/"
            className="font-mono text-[11px] text-muted-foreground/50 hover:text-muted-foreground transition-colors tracking-widest uppercase"
          >
            ← Back to site
          </Link>
        </div>
      </header>

      <div className="max-w-[1280px] mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-16">
        {/* Sidebar nav */}
        <aside className="hidden lg:flex flex-col gap-1 lg:sticky lg:top-16 self-start">
          <p className="font-mono text-[10px] text-muted-foreground/40 uppercase tracking-widest mb-3">
            Legal Documents
          </p>
          {legalLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-sans text-[13px] text-muted-foreground hover:text-foreground transition-colors py-1.5 border-l-2 border-transparent hover:border-accent pl-3"
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-8 border-t border-border pt-6">
            <p className="font-mono text-[10px] text-muted-foreground/40 uppercase tracking-widest mb-2">
              Questions?
            </p>
            <a
              href="mailto:andreicostasco3@gmail.com"
              className="font-sans text-[12px] text-muted-foreground hover:text-accent transition-colors"
            >
              andreicostasco3@gmail.com
            </a>
          </div>
        </aside>

        {/* Page content */}
        <main className="min-w-0">
          {children}
        </main>
      </div>
    </div>
  )
}
