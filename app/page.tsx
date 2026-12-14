import { Hero } from "@/components/home/hero"
import { ProofSection } from "@/components/home/proof-section"
import { ManagementSection } from "@/components/home/management-section"
import { OwnerSection } from "@/components/home/owner-section"
import { PricingPreview } from "@/components/home/pricing-preview"
import { YelpFeature } from "@/components/yelp-feature"
import { ReportingDemo } from "@/components/reporting-demo"
import { TestimonialsSection } from "@/components/testimonials-section"
import { CtaSection } from "@/components/cta-section"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProofSection />
      <ManagementSection />

      <div className="border-t border-border pt-16 md:pt-24">
        <YelpFeature />
      </div>

      <section aria-labelledby="reporting-title" className="relative isolate overflow-hidden bg-ink-panel">
        <div aria-hidden="true" className="dark-panel-radial pointer-events-none absolute inset-0" />
        <div className="container-site relative py-16 md:py-24">
          <div className="mx-auto flex max-w-5xl flex-col gap-8">
            <Reveal>
              <SectionHeading
                id="reporting-title"
                title="See what campaign reporting looks like"
                intro="A clear view of campaign performance, supported by a monthly written update explaining what changed and what happens next."
                tone="dark"
              />
            </Reveal>
            <Reveal delay={120}>
              <ReportingDemo />
            </Reveal>
          </div>
        </div>
      </section>

      <div className="border-t border-border">
        <OwnerSection />
      </div>
      <TestimonialsSection />
      <PricingPreview />
      <CtaSection
        title="Ready to discuss your advertising"
        body="Send a short note about your business, current campaigns and what you want to improve."
      />
    </>
  )
}
