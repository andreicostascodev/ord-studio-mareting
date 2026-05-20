import { BentoGrid, BentoCard } from "@/components/ui/bento-grid"

function FreeBadge() {
  return (
    <span className="font-mono text-[10px] uppercase tracking-widest text-accent border border-accent/30 px-2 py-0.5 rounded-[var(--radius-sm)] self-start">
      FREE
    </span>
  )
}

export function Bonuses() {
  return (
    <section className="py-24 border-t border-border" aria-label="Included with every project">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col gap-4 mb-12">
          <p className="font-mono text-sm text-muted-foreground tracking-wide">
            {`// 05 ── Included with every project`}
          </p>
          <h2 className="font-sans font-bold text-3xl md:text-4xl text-foreground max-w-lg">
            Things we throw in, because skipping them feels lazy.
          </h2>
        </div>

        <BentoGrid>
          {/* Large card with warm gradient bg */}
          <BentoCard
            large
            style={{
              background: "linear-gradient(135deg, #111111 0%, rgba(255,126,61,0.08) 100%)",
              borderColor: "rgba(255,126,61,0.15)",
            }}
          >
            <FreeBadge />
            <h3 className="font-sans font-bold text-2xl text-foreground">
              30 days of post-launch support
            </h3>
            <p className="font-sans text-[15px] leading-relaxed text-muted-foreground">
              Bugs, content updates, performance tweaks. The first month after launch is when most
              issues show up. We stay close.
            </p>
          </BentoCard>

          {/* Small card 1 */}
          <BentoCard>
            <FreeBadge />
            <h3 className="font-sans font-semibold text-lg text-foreground">SEO audit</h3>
            <p className="font-sans text-[14px] leading-relaxed text-muted-foreground">
              Full technical SEO read of your existing site before we start. You keep the findings
              either way.
            </p>
          </BentoCard>

          {/* Small card 2 */}
          <BentoCard>
            <FreeBadge />
            <h3 className="font-sans font-semibold text-lg text-foreground">
              Stripe payment audit
            </h3>
            <p className="font-sans text-[14px] leading-relaxed text-muted-foreground">
              If you already take payments, we&apos;ll review your flow and suggest concrete fixes.
            </p>
          </BentoCard>

          {/* Small card 3 */}
          <BentoCard>
            <FreeBadge />
            <h3 className="font-sans font-semibold text-lg text-foreground">
              AI visibility setup
            </h3>
            <p className="font-sans text-[14px] leading-relaxed text-muted-foreground">
              llms.txt, robots.txt config for AI crawlers, schema markup. Most sites still don&apos;t
              do this.
            </p>
          </BentoCard>
        </BentoGrid>
      </div>
    </section>
  )
}
