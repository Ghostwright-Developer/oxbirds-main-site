import type { Metadata } from "next"
import { Offer99Hero } from "@/components/offer99/hero"
import { Offer99Pricing } from "@/components/offer99/pricing"
import { ProofSection } from "@/components/home/proof-section"
import { ManagementSection } from "@/components/home/management-section"
import { OwnerSection } from "@/components/home/owner-section"
import { ReportingDemo } from "@/components/reporting-demo"
import { TestimonialsSection } from "@/components/testimonials-section"
import { CtaSection } from "@/components/cta-section"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { offer99 } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Personally managed ads for $99/month | oxbird",
  description: "Google Ads management for $99/month with $0 onboarding. No long-term contracts.",
  alternates: { canonical: "/99" },
  robots: { index: false, follow: true },
}

export default function Offer99Page() {
  return (
    <>
      <Offer99Hero />
      <ProofSection featuredIds={["engraving", "barn", "dental"]} />
      <ManagementSection />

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
      <Offer99Pricing />
      <CtaSection
        title="Ready to start for $99/month?"
        body="Send a short note about your business, current campaigns and what you want to improve. Onboarding is $0."
        primary={offer99.cta}
      />
    </>
  )
}
