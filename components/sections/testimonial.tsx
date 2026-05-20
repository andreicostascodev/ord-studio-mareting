import { ReviewCard } from "@/components/ui/card-1"

export function Testimonial() {
  return (
    <section
      id="testimonial"
      className="py-24 border-t border-border"
      aria-label="Client testimonial"
    >
      <div className="max-w-[1280px] mx-auto px-6 flex flex-col items-center gap-8">
        <p className="font-mono text-[11px] text-muted-foreground/40 uppercase tracking-widest">
          Client results
        </p>
        <div className="w-full max-w-2xl">
          {/* itemscope/itemtype add Review schema signals for machine readers */}
          <div
            itemScope
            itemType="https://schema.org/Review"
            itemProp="review"
          >
            <meta itemProp="reviewBody" content="I'm really happy with the work ORD Studio did for us. They took care of both the creative and technical side, but more importantly, they helped make the whole business feel more organized online. The final result feels premium, works smoothly, and gives us a much better foundation going forward." />
            <div itemProp="author" itemScope itemType="https://schema.org/Person">
              <meta itemProp="name" content="Vitalii Prisacari" />
              <meta itemProp="jobTitle" content="Founder at Detangler London" />
            </div>
            <div itemProp="itemReviewed" itemScope itemType="https://schema.org/LocalBusiness">
              <meta itemProp="name" content="ORD Studio" />
            </div>
            <ReviewCard
              name="Vitalii Prisacari"
              handle="Founder at Detangler London"
              review="I'm really happy with the work ORD Studio did for us. They took care of both the creative and technical side, but more importantly, they helped make the whole business feel more organized online. The final result feels premium, works smoothly, and gives us a much better foundation going forward."
              imageUrl="/vitalii.jpg"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
