"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/billing", label: "Billing" },
] as const;

export function DashboardNav() {
  const pathname = usePathname();
  const active = LINKS.findIndex((link) => link.href === pathname);
  return (
    <nav aria-label="Dashboard">
      <ul className="relative grid w-fit grid-cols-2 rounded-full bg-night-2 text-night-text">
        {/* The lit pill slides to the page you're on. */}
        {active >= 0 ? (
          <li
            aria-hidden="true"
            className="absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-lamp transition-transform duration-300 ease-out-soft"
            style={{ transform: `translateX(${active * 100}%)` }}
          />
        ) : null}
        {LINKS.map((link, i) => (
          <li key={link.href} className="relative">
            <Link
              href={link.href}
              aria-current={i === active ? "page" : undefined}
              className={`flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-semibold transition-colors duration-300 ${
                i === active ? "text-on-lamp" : "hover:text-lamp"
              }`}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
