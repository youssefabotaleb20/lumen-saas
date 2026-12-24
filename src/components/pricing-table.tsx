"use client";

import { useId, useState } from "react";
import {
  PLANS,
  formatCheckInterval,
  formatPrice,
  monthlyEquivalent,
  yearlySavingsPercent,
  type BillingInterval,
  type PlanId,
} from "@/lib/plans";
import { Badge, ButtonLink, buttonClass } from "./ui";
import { SubmitButton } from "./submit-button";

const MAX_CHECKS_PER_HOUR = Math.max(...PLANS.map((plan) => 3600 / plan.limits.checkIntervalSeconds));

type Props = {
  /** "marketing" links to sign-in; "billing" posts to Stripe Checkout. */
  mode: "marketing" | "billing";
  currentPlan?: PlanId;
  checkoutAction?: (formData: FormData) => Promise<void>;
  /** Set when billing is off: plan buttons switch the preview instead of opening Checkout. */
  previewAction?: (formData: FormData) => Promise<void>;
  headingLevel?: "h2" | "h3";
  defaultInterval?: BillingInterval;
};

export function PricingTable({
  mode,
  currentPlan = "free",
  checkoutAction,
  previewAction,
  headingLevel = "h3",
  defaultInterval = "month",
}: Props) {
  const [interval, setInterval] = useState<BillingInterval>(defaultInterval);
  const groupId = useId();
  const Heading = headingLevel;
  const maxSavings = Math.max(...PLANS.map(yearlySavingsPercent));

  return (
    <div>
      <fieldset className="relative mb-8 grid w-fit grid-cols-2 rounded-full bg-surface p-1">
        <legend className="sr-only">Billing period</legend>
        <span
          aria-hidden="true"
          className={`absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-accent transition-transform duration-300 ease-out-soft ${
            interval === "year" ? "translate-x-full" : ""
          }`}
        />
        {(["month", "year"] as const).map((value) => (
          <label
            key={value}
            className={`relative flex min-h-11 cursor-pointer items-center justify-center rounded-full px-5 text-sm font-semibold transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ring ${
              interval === value ? "text-on-accent" : "text-text"
            }`}
          >
            <input
              type="radio"
              name={`${groupId}-interval`}
              value={value}
              checked={interval === value}
              onChange={() => setInterval(value)}
              className="sr-only"
            />
            {value === "month" ? "Monthly" : `Yearly, save ${maxSavings}%`}
          </label>
        ))}
      </fieldset>

      <ul className="grid overflow-hidden rounded-3xl bg-surface md:grid-cols-3" aria-label="Plans">
        {PLANS.map((plan) => {
          const isCurrent = mode === "billing" && plan.id === currentPlan;
          const price = monthlyEquivalent(plan, interval);
          const night = Boolean(plan.highlighted);
          const quiet = night ? "text-night-muted" : "text-muted";
          return (
            <li key={plan.id} className={`flex flex-col p-6 sm:p-8 ${night ? "bg-night text-night-text" : ""}`}>
              <div className="flex min-h-7 items-center justify-between gap-2">
                <Heading className="font-display text-2xl font-bold">{plan.name}</Heading>
                {isCurrent ? <Badge tone="accent">{previewAction && plan.id !== "free" ? "Preview" : "Current plan"}</Badge> : null}
              </div>
              <p className={`mt-1 text-sm ${quiet}`}>{plan.tagline}</p>
              <CheckLamps perHour={3600 / plan.limits.checkIntervalSeconds} night={night} />
              <p className="mt-3 text-sm">Checked every {formatCheckInterval(plan.limits.checkIntervalSeconds)}</p>
              <p className="mt-6 flex items-baseline gap-1.5 overflow-hidden">
                <span className="font-display text-5xl font-extrabold tabular-nums" data-testid={`price-${plan.id}`}>
                  <span key={price} className="price-in">
                    {formatPrice(price)}
                  </span>
                </span>
                <span className={`text-sm ${quiet}`}>a month</span>
              </p>
              <p className={`mt-1 h-5 text-sm ${quiet}`}>
                {plan.price.month === 0
                  ? "No card needed"
                  : interval === "year"
                    ? `${formatPrice(plan.price.year)} billed yearly`
                    : "Billed monthly"}
              </p>
              <ul className="mt-6 flex-1 space-y-2">
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <div className="mt-8 flex min-h-11 items-center">
                <PlanAction
                  mode={mode}
                  planId={plan.id}
                  planName={plan.name}
                  interval={interval}
                  currentPlan={currentPlan}
                  checkoutAction={checkoutAction}
                  previewAction={previewAction}
                  highlighted={night}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** One lamp for every check in an hour: 12 on Free, 60 on Pro, 120 on Team. */
function CheckLamps({ perHour, night }: { perHour: number; night: boolean }) {
  return (
    <div role="img" aria-label={`${perHour} checks an hour`} className="mt-6 grid grid-cols-20 gap-1.5">
      {Array.from({ length: MAX_CHECKS_PER_HOUR }, (_, i) => (
        <span
          key={i}
          className={`aspect-square rounded-full ${
            i < perHour ? (night ? "bg-lamp" : "bg-day-up") : night ? "bg-night-2" : "bg-surface-2"
          }`}
        />
      ))}
    </div>
  );
}

function PlanAction({
  mode,
  planId,
  planName,
  interval,
  currentPlan,
  checkoutAction,
  previewAction,
  highlighted,
}: {
  mode: Props["mode"];
  planId: PlanId;
  planName: string;
  interval: BillingInterval;
  currentPlan: PlanId;
  checkoutAction?: Props["checkoutAction"];
  previewAction?: Props["previewAction"];
  highlighted: boolean;
}) {
  const variant = highlighted ? "lamp" : "outline";
  if (mode === "marketing") {
    const billingHref = interval === "year" ? "/dashboard/billing?interval=year" : "/dashboard/billing";
    return (
      <ButtonLink href={planId === "free" ? "/sign-in" : billingHref} variant={variant} className="w-full">
        {planId === "free" ? "Start for free" : `Choose ${planName}`}
      </ButtonLink>
    );
  }
  if (planId === currentPlan) {
    return (
      <button type="button" disabled className={buttonClass("outline", "w-full")}>
        {previewAction && planId !== "free" ? "Previewing now" : "Your current plan"}
      </button>
    );
  }
  if (previewAction) {
    return (
      <form action={previewAction} className="w-full">
        <input type="hidden" name="plan" value={planId} />
        <SubmitButton variant={variant} className="w-full" pendingText="Switching…">
          {planId === "free" ? "Go back to Free" : `Preview ${planName}`}
        </SubmitButton>
      </form>
    );
  }
  if (planId === "free") {
    return <p className="text-sm">Cancel any time from Manage billing.</p>;
  }
  if (currentPlan !== "free") {
    return <p className="text-sm">Switch plans from Manage billing.</p>;
  }
  return (
    <form action={checkoutAction} className="w-full">
      <input type="hidden" name="plan" value={planId} />
      <input type="hidden" name="interval" value={interval} />
      <SubmitButton
        variant={variant}
        className="w-full"
        pendingText="Opening checkout…"
        aria-label={`Upgrade to ${planName}, billed ${interval === "month" ? "monthly" : "yearly"}`}
      >
        Upgrade to {planName}
      </SubmitButton>
    </form>
  );
}
