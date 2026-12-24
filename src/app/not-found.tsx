import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ButtonLink } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex flex-1 flex-col items-start justify-center bg-hero text-hero-text">
        <div className="mx-auto w-full max-w-6xl px-4 py-24 sm:px-6">
          <h1 className="text-5xl font-extrabold sm:text-7xl">No light on here</h1>
          <p className="mt-5 max-w-md text-lg">This page doesn&apos;t exist, or it has moved.</p>
          <ButtonLink href="/" className="mt-8">
            Go to the home page
          </ButtonLink>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
