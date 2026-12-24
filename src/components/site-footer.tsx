import Link from "next/link";
import { site } from "@/lib/site";
import { PortfolioCredit } from "./portfolio-notice";
import { Logo } from "./ui";

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-night text-night-text">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-end md:justify-between">
        <div>
          <Logo className="text-2xl text-lamp" />
          <PortfolioCredit className="mt-4 max-w-sm text-sm leading-relaxed text-night-muted" />
        </div>
        <nav aria-label="Footer" className="-mx-2 flex flex-wrap gap-x-3 text-sm">
          <Link href="/pricing" className="px-2 py-3 hover:underline">Pricing</Link>
          <Link href="/sign-in" className="px-2 py-3 hover:underline">Sign in</Link>
          <a href={site.repo} className="px-2 py-3 hover:underline" rel="noopener">Source on GitHub</a>
        </nav>
      </div>
    </footer>
  );
}
