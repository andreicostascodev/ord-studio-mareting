import { Nav } from "@/components/sections/nav"
import { Hero } from "@/components/sections/hero"
import { Services } from "@/components/sections/services"
import { Systems } from "@/components/sections/systems"
import { HowItWorks } from "@/components/sections/how-it-works"
import { Support } from "@/components/sections/support"
import { WhyOrd } from "@/components/sections/why-ord"
import { Testimonial } from "@/components/sections/testimonial"
import { FAQ } from "@/components/sections/faq"
import { FinalCTA } from "@/components/sections/final-cta"
import { Legal } from "@/components/sections/legal"
import { Footer } from "@/components/sections/footer"

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <Systems />
        <HowItWorks />
        <Support />
        <WhyOrd />
        <Testimonial />
        <FAQ />
        <FinalCTA />
        <Legal />
      </main>
      <Footer />
    </>
  )
}
