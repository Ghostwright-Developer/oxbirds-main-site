import { Check } from "lucide-react"
import { ButtonLink } from "@/components/button-link"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { offer99, pricing, terms } from "@/lib/site-config"

const inclusionOverrides: Record<string, string> = {
  "Text, image and video ads": "Ad copy and setup",
  "Creative asset refresh": "Ongoing ad updates",
}

const label = (i: string) => inclusionOverrides[i] ?? i

export function Offer99Pricing() {
  return (
    <section aria-labelledby="pricing-preview-title" className="container-site py-16 md:py-24">
      <div className="flex flex-col gap-10">
        <Reveal className="flex flex-col gap-6 lg:max-w-xl">
          <SectionHeading id="pricing-preview-title" title={`Management for ${offer99.price}/month. Onboarding is ${offer99.onboardingPrice}.`} />
          <p className="text-base leading-relaxed text-muted-foreground">
            Advertising spend is separate from our management fee. {terms}
          </p>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal className="h-full">
            <div className="flex h-full flex-col gap-6 rounded-2xl border border-primary/40 bg-accent p-6 md:p-8">
              <div className="flex flex-col gap-2">
                <p className="eyebrow">Step one</p>
                <h3 className="text-2xl font-bold text-ink">Onboarding</h3>
                <p className="text-[48px] font-bold leading-none tracking-[-0.03em] text-ink tabular-nums">
                  {offer99.onboardingPrice}
                </p>
                <p className="text-[15px] text-muted-foreground">{pricing.onboarding.turnaround}</p>
              </div>
              <ul className="flex flex-col gap-2.5">
                {pricing.onboarding.inclusions.slice(0, 5).map((i) => (
                  <li key={i} className="flex items-start gap-2.5 text-[15px] text-ink">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    {label(i)}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={100} className="h-full">
            <div className="flex h-full flex-col gap-6 rounded-2xl bg-ink-panel p-6 text-ink-panel-foreground md:p-8">
              <div className="flex flex-col gap-2">
                <p className="eyebrow text-ink-panel-muted">Monthly management</p>
                <h3 className="text-2xl font-bold text-ink-panel-foreground">Managed ads</h3>
                <p className="text-[48px] font-bold leading-none tracking-[-0.03em] text-ink-panel-foreground tabular-nums">
                  {offer99.price}
                  <span className="text-lg font-medium tracking-normal text-ink-panel-muted">/month</span>
                </p>
              </div>
              <ul className="flex flex-col gap-2.5">
                {pricing.sharedInclusions.slice(0, 4).map((i) => (
                  <li key={i} className="flex items-start gap-2.5 text-[15px] text-ink-panel-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-ink-panel-foreground" aria-hidden="true" />
                    {label(i)}
                  </li>
                ))}
              </ul>
              <ButtonLink href={offer99.cta.href} variant="light" className="mt-auto">
                {offer99.cta.label}
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
