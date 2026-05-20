const legalDocs = [
  {
    title: "Terms of Service",
    href: "/legal/terms",
    description:
      "The terms governing your access to and use of ORD Studio services.",
  },
  {
    title: "Privacy Policy",
    href: "/legal/privacy",
    description:
      "How we collect, use, and protect your information.",
  },
  {
    title: "End User License Agreement (EULA)",
    href: "/legal/eula",
    description:
      "Licensing terms for ORD Studio deliverables, code, and automations.",
  },
  {
    title: "Return & Refund Policy",
    href: "/legal/refund",
    description:
      "Refund, cancellation, and dispute terms for ORD Studio engagements.",
  },
]

export function Legal() {
  return (
    <section id="legal" className="py-24 border-t border-border" aria-label="Legal documents">
      <div className="max-w-[1280px] mx-auto px-6 max-w-3xl">

        {/* Eyebrow */}
        <span className="inline-block font-mono text-[10px] text-muted-foreground/50 uppercase tracking-widest border border-border rounded-full px-3 py-1 mb-6">
          Legal
        </span>

        {/* Heading */}
        <h2 className="font-sans font-bold text-3xl md:text-4xl text-foreground mb-4">
          Legal Documents
        </h2>
        <p className="font-sans text-[15px] text-muted-foreground mb-10 max-w-[52ch]">
          All legal documents governing your use of ORD Studio services.
        </p>

        {/* Divider */}
        <div className="border-t border-border mb-10" />

        {/* Document list */}
        <ul className="flex flex-col gap-5">
          {legalDocs.map((doc) => (
            <li key={doc.href} className="flex gap-2 font-sans text-[15px]">
              <span className="text-muted-foreground/40 select-none">•</span>
              <span>
                <a
                  href={doc.href}
                  className="font-semibold text-accent hover:underline underline-offset-4 transition-colors"
                >
                  {doc.title}
                </a>
                <span className="text-muted-foreground">
                  {" "}— {doc.description}
                </span>
              </span>
            </li>
          ))}
        </ul>

        {/* Contact line */}
        <p className="font-sans text-[14px] text-muted-foreground/50 mt-12">
          Questions? Contact us at{" "}
          <a
            href="mailto:andreicostasco3@gmail.com"
            className="text-muted-foreground hover:text-accent transition-colors"
          >
            andreicostasco3@gmail.com
          </a>
          .
        </p>

      </div>
    </section>
  )
}
