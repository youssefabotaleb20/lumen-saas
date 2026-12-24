import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { DashboardNav } from "@/components/dashboard-nav";
import { PortfolioCredit } from "@/components/portfolio-notice";
import { UserMenu } from "@/components/user-menu";
import { Logo } from "@/components/ui";

export const metadata: Metadata = {
  title: { default: "Dashboard", template: "%s | Lumen dashboard" },
  robots: { index: false, follow: false },
};

export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return (
    <>
      <header className="bg-night text-night-text">
        <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 px-4 py-3 sm:px-6 md:grid-cols-[1fr_auto_1fr]">
          <Link href="/" aria-label="Lumen home" className="w-fit rounded-md">
            <Logo className="text-xl text-lamp" />
          </Link>
          <div className="order-last col-span-2 md:order-none md:col-span-1">
            <DashboardNav />
          </div>
          <div className="justify-self-end">
            <Suspense fallback={<div className="h-11 w-40 animate-pulse rounded-full bg-night-2" />}>
              <UserMenu />
            </Suspense>
          </div>
        </div>
      </header>
      <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
        {children}
      </main>
      <footer className="mx-auto w-full max-w-6xl px-4 pb-8 text-sm text-muted sm:px-6">
        <PortfolioCredit />
      </footer>
    </>
  );
}
