import Link from "next/link";
import { ButtonLink, Logo } from "./ui";

const link = "rounded-full px-3 py-3 text-sm font-medium hover:underline underline-offset-4";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-hero text-hero-text">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" aria-label="Lumen home" className="rounded-md">
          <Logo className="text-xl" />
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2">
          <Link href="/#features" className={`hidden sm:inline-block ${link}`}>
            Features
          </Link>
          <Link href="/pricing" className={link}>
            Pricing
          </Link>
          <ButtonLink href="/dashboard" variant="primary" className="ml-1">
            Dashboard
          </ButtonLink>
        </nav>
      </div>
    </header>
  );
}
