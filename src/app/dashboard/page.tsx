import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { requireUser } from "@/lib/auth";
import { getBillingState } from "@/lib/billing";
import { features } from "@/lib/env";
import { formatCheckInterval, getPlan, planIncludes } from "@/lib/plans";
import { SAMPLE_MONITORS } from "@/lib/sample-data";
import { DayStrip } from "@/components/day-strip";
import { Badge, ButtonLink } from "@/components/ui";
import { ResponseChart } from "@/components/response-chart";
import { PageSkeleton } from "@/components/skeleton";

export const metadata: Metadata = { title: "Overview" };

export default function DashboardPage() {
  return (
    <Suspense fallback={<PageSkeleton label="Loading your dashboard" />}>
      <Overview />
    </Suspense>
  );
}

async function Overview() {
  const [, billing] = await Promise.all([requireUser(), getBillingState()]);
  const plan = getPlan(billing.plan);
  const visible = SAMPLE_MONITORS.slice(0, plan.limits.monitors);
  const hidden = SAMPLE_MONITORS.length - visible.length;
  const down = visible.filter((m) => m.status === "down");
  const hasInsights = planIncludes(billing.plan, "pro");
  const previewing = !features.billing && billing.plan !== "free";
  const used = visible.length;
  const usedPct = Math.min(100, Math.round((used / plan.limits.monitors) * 100));

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-4xl font-bold sm:text-5xl">
          {down.length === 0
            ? `All ${used} monitors are up`
            : `${down.map((m) => m.name).join(", ")} ${down.length === 1 ? "is" : "are"} down`}
        </h1>
        <p className="mt-2 text-muted">These monitors show sample data.</p>
      </div>

      <dl className="grid gap-x-8 gap-y-6 rounded-3xl bg-surface-2 p-6 sm:grid-cols-3 sm:p-8">
        <div>
          <dt className="text-sm text-muted">Plan</dt>
          <dd className="mt-1 flex flex-wrap items-center gap-x-3 font-display text-2xl font-bold">
            <span data-testid="current-plan">{plan.name}</span>
            {previewing ? <Badge tone="accent">Preview</Badge> : null}
            {billing.status === "canceling" ? <Badge tone="danger">Canceling</Badge> : null}
            {billing.status === "past_due" ? <Badge tone="danger">Payment due</Badge> : null}
            <Link
              href="/dashboard/billing"
              className="py-1 font-sans text-sm font-semibold underline underline-offset-4"
            >
              {billing.plan === "free" ? "Compare plans" : previewing ? "Switch plan" : "Manage billing"}
            </Link>
          </dd>
        </div>
        <div>
          <dt id="usage-label" className="text-sm text-muted">Monitors used</dt>
          <dd className="mt-1">
            <span className="font-display text-2xl font-bold">
              {used} of {plan.limits.monitors}
            </span>
            <div
              role="progressbar"
              aria-labelledby="usage-label"
              aria-valuemin={0}
              aria-valuemax={plan.limits.monitors}
              aria-valuenow={used}
              className="mt-2 h-2 max-w-48 overflow-hidden rounded-full bg-bg"
            >
              <div className="h-full rounded-full bg-day-up" style={{ width: `${usedPct}%` }} />
            </div>
          </dd>
        </div>
        <div>
          <dt className="text-sm text-muted">Checked every</dt>
          <dd className="mt-1 font-display text-2xl font-bold">{formatCheckInterval(plan.limits.checkIntervalSeconds)}</dd>
        </div>
      </dl>

      <section aria-labelledby="monitors-title">
        <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h2 id="monitors-title" className="text-2xl font-bold">
            Last 30 days
          </h2>
          {hidden > 0 ? (
            <p className="text-sm text-muted">
              You&apos;re using all {plan.limits.monitors} monitors on the {plan.name} plan.
            </p>
          ) : null}
        </div>
        <ul className="divide-y divide-border border-y border-border">
          {visible.map((m) => (
            <li
              key={m.name}
              className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 py-5 md:grid-cols-[13rem_1fr_11rem]"
            >
              <div className="min-w-0">
                <h3 className="font-semibold">{m.name}</h3>
                <p className="truncate text-sm text-muted">{m.url.replace("https://", "")}</p>
              </div>
              <div className="order-last col-span-2 md:order-none md:col-span-1">
                <DayStrip downMinutes={m.downMinutes} />
              </div>
              <div className="text-right tabular-nums">
                <p className={`font-semibold ${m.status === "down" ? "text-danger" : ""}`}>
                  {m.status === "up" ? `Up, ${m.responseMs} ms` : "Down, no answer"}
                </p>
                <p className="text-sm text-muted">{m.uptime}% uptime</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="insights-title">
        <h2 id="insights-title" className="mb-4 text-2xl font-bold">
          Response times
        </h2>
        {hasInsights ? (
          <ResponseChart values={SAMPLE_MONITORS[1].responseSeries} label="Public API" />
        ) : (
          <div
            className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-night p-6 text-night-text sm:flex-row sm:items-center sm:p-8"
            data-testid="insights-locked"
          >
            <p className="max-w-md leading-relaxed">
              On Pro and Team, this shows how fast each endpoint answered over the last 24 hours, so you can see when
              one gets slower.
            </p>
            <ButtonLink href="/dashboard/billing" variant="lamp" className="shrink-0">
              {features.billing ? "See what Pro includes" : "Preview Pro"}
            </ButtonLink>
          </div>
        )}
      </section>
    </div>
  );
}
