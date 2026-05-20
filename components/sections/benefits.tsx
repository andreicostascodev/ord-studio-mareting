const items = [
  {
    title: "Less chaos",
    description: "Fewer scattered tools, fewer manual workarounds, fewer things to hold together by hand.",
  },
  {
    title: "More clarity",
    description: "Your digital systems reflect how your business actually works — not how it worked two years ago.",
  },
  {
    title: "Better systems",
    description: "Built to run without constant intervention. Structured, documented, and maintainable.",
  },
  {
    title: "Ongoing support",
    description: "We stay involved as your business evolves. Not a one-time handoff.",
  },
]

export function Benefits() {
  return (
    <section className="py-24 border-t border-border">
      <div className="max-w-[1280px] mx-auto px-6">
        <p className="font-mono text-sm text-muted-foreground tracking-wide mb-16">
          {`// What changes`}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {items.map((item) => (
            <div key={item.title} className="flex flex-col gap-3">
              <h3 className="font-sans font-bold text-xl text-foreground">{item.title}</h3>
              <p className="font-sans text-[14px] text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
