export function Team() {
  return (
    <section id="team" className="py-24 border-t border-border" aria-label="Team">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col gap-4 mb-16">
          <p className="font-mono text-sm text-muted-foreground tracking-wide">
            {`// 04 ── Who you're working with`}
          </p>
          <h2 className="font-sans font-bold text-3xl md:text-4xl text-foreground">
            Direct. No account managers.
          </h2>
        </div>

        <div className="max-w-lg">
          <div className="border border-border rounded-[var(--radius-lg)] bg-card p-8 flex flex-col gap-6">
            <div
              className="w-40 h-40 rounded-[var(--radius-md)] bg-muted flex items-center justify-center"
              aria-label="Photo placeholder: Andrei Costasco"
            >
              <span className="font-mono text-xs text-muted-foreground">photo</span>
            </div>
            <div>
              <h3 className="font-sans font-bold text-xl text-foreground">Andrei Costasco</h3>
              <p className="font-mono text-sm text-muted-foreground mt-1">
                founder · web developer
              </p>
            </div>
            <p className="font-serif italic text-[15px] leading-relaxed text-foreground/80">
              Builds the technical side of every project: websites, automation, integrations, and
              systems infrastructure. Self-taught through shipping real work. Studies at UTM College
              in Chi&#351;in&#259;u.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://linkedin.com/in/andrei-costasco"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-muted-foreground hover:text-accent transition-colors"
              >
                [ LinkedIn ↗ ]
              </a>
              <a
                href="https://github.com/andreicostascodev"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-muted-foreground hover:text-accent transition-colors"
              >
                [ GitHub ↗ ]
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
