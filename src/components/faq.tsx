import { features } from "@/lib/env";

export const FAQ_ITEMS = [
  {
    q: "Is this a real product?",
    a: "No. Lumen is a portfolio project. Sign-in, plans and the dashboard work, but the monitors show sample data and no card is ever charged.",
  },
  {
    q: "How do I try a paid plan?",
    a: features.billing
      ? "Sign in with the demo account, open Billing and pick a plan. On the Stripe page, use the test card 4242 4242 4242 4242 with any future date and any CVC."
      : "Sign in with the demo account, open Billing and choose Preview Pro or Preview Team. The dashboard switches to that plan. Real upgrades are off because this site isn't connected to Stripe.",
  },
  {
    q: "Can I cancel or switch plans?",
    a: "That happens in Stripe's customer portal, which opens from Manage billing once you're on a paid plan. You can switch plans, change the card or cancel there.",
  },
  {
    q: "Where is my data stored?",
    a: "Your session is an encrypted cookie in your browser, and a subscription would live in Stripe. The app has no database.",
  },
];

export function Faq() {
  return (
    <div className="divide-y divide-border border-y border-border">
      {FAQ_ITEMS.map((item) => (
        <details key={item.q} className="group [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold">
            <h3>{item.q}</h3>
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              className="size-5 shrink-0 text-muted transition-transform duration-300 group-open:rotate-45"
            >
              <path fill="currentColor" d="M9 4h2v5h5v2h-5v5H9v-5H4V9h5z" />
            </svg>
          </summary>
          <p className="max-w-prose pb-6 leading-relaxed text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
