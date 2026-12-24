import type { Metadata } from "next";
import { PricingTable } from "@/components/pricing-table";
import { Faq } from "@/components/faq";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Lumen plans: Free for side projects, Pro for growing products, Team for shared on-call. Monthly or yearly billing.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <div className="bg-hero text-hero-text">
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-8 sm:px-6 sm:pt-14">
          <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl">Pay for how often we look</h1>
          <p className="mt-5 max-w-xl text-lg">
            Each lamp is one check in an hour. Every plan includes email alerts, and paying yearly gives you two months
            free.
          </p>
        </div>
      </div>
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
        <PricingTable mode="marketing" headingLevel="h2" />
        <section aria-labelledby="faq-title" className="grid gap-8 pb-12 pt-24 lg:grid-cols-[1fr_2fr]">
          <h2 id="faq-title" className="text-4xl font-bold">
            Questions
          </h2>
          <Faq />
        </section>
      </div>
    </>
  );
}
