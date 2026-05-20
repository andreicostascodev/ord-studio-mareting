import { BrowserMockup } from "@/components/browser-mockup"
import { Button } from "@/components/ui/button"

export function RecentWork() {
  return (
    <section id="work" className="py-24 border-t border-border" aria-label="Recent work">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col gap-4 mb-16">
          <p className="font-mono text-sm text-muted-foreground tracking-wide">
            {`// 03 ── Recent work`}
          </p>
          <h2 className="font-sans font-bold text-3xl md:text-4xl text-foreground">
            What live work looks like for us.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Browser mockup */}
          <div>
            <BrowserMockup url="detangler.co.uk" />
            <p className="font-mono text-xs text-muted-foreground mt-3">
              {`// Live since April 2026 · No downtime`}
            </p>
          </div>

          {/* Case study text */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <h3 className="font-sans font-bold text-2xl text-foreground">detangler.co.uk</h3>
              <div className="flex items-center gap-3 mt-1 flex-wrap">
                <span className="font-mono text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-[var(--radius-sm)]">
                  WordPress migration
                </span>
                <span className="font-mono text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-[var(--radius-sm)]">
                  Payment infrastructure
                </span>
                <span className="font-mono text-xs text-muted-foreground">2026</span>
              </div>
            </div>

            <p className="font-sans text-[15px] leading-relaxed text-foreground/80">
              A London hair restoration studio moved off Hostinger Website Builder onto a fully
              custom WordPress build. Payments go through Apple Pay, Google Pay, Klarna, and
              Bacs Direct Debit. No generic checkout, no abandoned-cart problem.
            </p>

            <p className="font-sans text-[15px] leading-relaxed text-foreground/80">
              {`It's also one of the first sites in its niche with an llms.txt — so when someone
              asks ChatGPT or Perplexity about matted hair specialists in London, the site
              shows up by name.`}
            </p>

            <Button
              render={<a href="https://detangler.co.uk" target="_blank" rel="noopener noreferrer" />}
              variant="outline"
              className="self-start font-sans font-medium text-sm transition-all hover:scale-[1.02]"
            >
              Visit detangler.co.uk →
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
