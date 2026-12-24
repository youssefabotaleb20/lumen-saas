import type { CSSProperties, ReactNode } from "react";
import { SAMPLE_MONITORS, SAMPLE_OUTAGE } from "@/lib/sample-data";
import { DayStrip } from "./day-strip";
import { InView } from "./in-view";

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

function Demo({ children }: { children: ReactNode }) {
  return (
    <InView className="flex min-h-64 flex-col justify-center rounded-3xl bg-night p-5 text-night-text sm:p-8">
      {children}
    </InView>
  );
}

/** One region failing is not an outage. */
function RegionsDemo() {
  const regions = [
    { name: "Frankfurt", result: "142 ms", ok: true },
    { name: "Virginia", result: "No answer", ok: false },
    { name: "Singapore", result: "207 ms", ok: true },
  ];
  return (
    <Demo>
      <ul className="space-y-3">
        {regions.map((r, i) => (
          <li key={r.name} className="flex items-center gap-3">
            <span
              aria-hidden="true"
              style={delay(0.2 + i * 0.4)}
              className={`play-lamp size-4 rounded-full ${r.ok ? "bg-lamp" : "bg-outage"}`}
            />
            <span className="flex-1">{r.name}</span>
            <span style={delay(0.2 + i * 0.4)} className="play-pop text-sm tabular-nums text-night-muted">
              {r.result}
            </span>
          </li>
        ))}
      </ul>
      <p style={delay(1.6)} className="play-pop mt-6 w-fit rounded-full bg-night-2 px-4 py-2 text-sm">
        Two of three regions got an answer. No alert sent.
      </p>
    </Demo>
  );
}

function AlertsDemo() {
  const messages = [
    { time: "03:13", title: "Checkout is down", body: "acme.dev/checkout has not answered since 03:12.", lamp: "bg-outage" },
    { time: "03:19", title: "Checkout is back", body: `It was down for ${SAMPLE_OUTAGE.minutes} minutes.`, lamp: "bg-lamp" },
  ];
  return (
    <Demo>
      <ul className="space-y-3">
        {messages.map((m, i) => (
          <li key={m.time} style={delay(0.2 + i * 0.9)} className="play-pop flex gap-3 rounded-2xl bg-night-2 p-4">
            <span aria-hidden="true" className={`mt-1.5 size-2.5 shrink-0 rounded-full ${m.lamp}`} />
            <div className="min-w-0 flex-1">
              <p className="flex justify-between gap-3">
                <span className="font-semibold">{m.title}</span>
                <span className="text-sm tabular-nums text-night-muted">{m.time}</span>
              </p>
              <p className="mt-0.5 text-sm text-night-muted">{m.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </Demo>
  );
}

function StatusPageDemo() {
  return (
    <Demo>
      <p className="font-display text-xl font-bold">acme.dev is up</p>
      <ul className="mt-5 space-y-5">
        {SAMPLE_MONITORS.slice(0, 3).map((m) => (
          <li key={m.name}>
            <div className="mb-2 flex justify-between text-sm">
              <span>{m.name}</span>
              <span className="tabular-nums text-night-muted">{m.uptime}%</span>
            </div>
            <DayStrip downMinutes={m.downMinutes} onNight />
          </li>
        ))}
      </ul>
    </Demo>
  );
}

/** Response times that jump after a release on Wednesday. */
function SlowdownDemo() {
  const points = [150, 142, 155, 147, 151, 144, 149, 233, 241, 228, 246, 238, 251, 244];
  const line = points.map((ms, i) => `${(i / (points.length - 1)) * 300},${170 - ms * 0.6}`).join(" ");
  return (
    <Demo>
      <svg
        role="img"
        aria-label="Line chart: the public API answers in about 150 milliseconds until Wednesday, then about 240."
        viewBox="-4 0 308 112"
        className="w-full overflow-visible"
      >
        <line x1="150" x2="150" y1="4" y2="106" stroke="var(--night-muted)" strokeDasharray="3 4" />
        <polyline
          points={line}
          pathLength={1}
          className="play-draw"
          fill="none"
          stroke="var(--lamp)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="mt-4 flex justify-between text-sm text-night-muted">
        <span>Monday</span>
        <span>Wednesday</span>
        <span>Friday</span>
      </div>
      <p style={delay(1.4)} className="play-pop mt-5 w-fit rounded-full bg-night-2 px-4 py-2 text-sm">
        Public API is 60% slower since Wednesday
      </p>
    </Demo>
  );
}

const FEATURES = [
  {
    title: "One bad route won't wake you",
    body: "Every check runs from three regions. Lumen counts it as a failure only when most of them get no answer.",
    demo: <RegionsDemo />,
    span: "lg:col-span-5",
  },
  {
    title: "Two alerts per outage",
    body: "One when a second check fails, one when the site is back. They go to email, Slack or a webhook.",
    demo: <AlertsDemo />,
    span: "lg:col-span-7",
  },
  {
    title: "A status page for your users",
    body: "Put it on your own domain, so people can check there before they write to you.",
    demo: <StatusPageDemo />,
    span: "lg:col-span-7",
  },
  {
    title: "See what got slower",
    body: "Response times for every endpoint, with the day the slowdown started.",
    demo: <SlowdownDemo />,
    span: "lg:col-span-5",
  },
];

export function FeatureDemos() {
  return (
    <ul className="grid gap-x-8 gap-y-14 lg:grid-cols-12">
      {FEATURES.map((f) => (
        <li key={f.title} className={`flex min-w-0 flex-col ${f.span}`}>
          <div className="grid flex-1">{f.demo}</div>
          <h3 className="mt-5 font-display text-2xl font-bold">{f.title}</h3>
          <p className="mt-2 max-w-lg leading-relaxed text-muted">{f.body}</p>
        </li>
      ))}
    </ul>
  );
}
