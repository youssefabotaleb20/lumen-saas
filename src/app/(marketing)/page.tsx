import { PricingTable } from "@/components/pricing-table";
import { LampBoard } from "@/components/lamp-board";
import { FeatureDemos } from "@/components/feature-demos";
import { Faq, FAQ_ITEMS } from "@/components/faq";
import { ButtonLink } from "@/components/ui";
import { PLANS } from "@/lib/plans";
import { site } from "@/lib/site";

function JsonLd() {
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: site.name,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: site.description,
      url: site.url,
      offers: PLANS.map((plan) => ({
        "@type": "Offer",
        name: plan.name,
        price: plan.price.month,
        priceCurrency: "USD",
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ];
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export default function HomePage() {
  return (
    <>
      <JsonLd />
      <section className="relative bg-hero text-hero-text">
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 sm:pt-14">
          <h1 className="max-w-4xl text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-7xl lg:text-[5.25rem]">
            Know your site is down before your users do.
          </h1>
          <div className="mt-7 flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
            <p className="max-w-lg text-lg leading-relaxed">
              Lumen checks your sites and APIs day and night. When one stops answering, you get an alert and your users
              get a status page.
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/sign-in">Try the demo account</ButtonLink>
              <ButtonLink href="/pricing" variant="outline">
                See pricing
              </ButtonLink>
            </div>
          </div>
        </div>
        {/* The board straddles the edge between the hero and the page. */}
        <div className="bg-[linear-gradient(var(--hero)_50%,var(--bg)_50%)]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <LampBoard />
          </div>
        </div>
      </section>

      <section
        id="features"
        aria-labelledby="features-title"
        className="mx-auto w-full max-w-6xl scroll-mt-16 px-4 pb-24 pt-20 sm:px-6 sm:pt-28"
      >
        <h2 id="features-title" className="mb-10 max-w-2xl text-4xl font-bold sm:text-5xl">
          What Lumen does when a light goes out
        </h2>
        <FeatureDemos />
      </section>

      <section aria-labelledby="pricing-title" className="bg-surface-2">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <h2 id="pricing-title" className="text-4xl font-bold sm:text-5xl">
            Pay for how often we look
          </h2>
          <p className="mb-8 mt-3 max-w-xl text-lg text-muted">
            Each lamp below is one check in an hour. More checks means you hear about an outage sooner.
          </p>
          <PricingTable mode="marketing" />
        </div>
      </section>

      <section
        aria-labelledby="faq-title"
        className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-[1fr_2fr]"
      >
        <h2 id="faq-title" className="text-4xl font-bold">
          Questions
        </h2>
        <Faq />
      </section>
    </>
  );
}
