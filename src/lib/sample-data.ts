/** Fixed sample data, so pages render identically on server and client. */
const DAYS = 30;
const MINUTES_PER_DAY = 24 * 60;

function series(seed: number, length = 24): number[] {
  return Array.from({ length }, (_, i) => 120 + Math.round(60 * Math.sin((i + seed) / 3) + ((i * seed * 31) % 40)));
}

/** Minutes of downtime for each of the last 30 days, oldest first. Keys are days ago (0 is today). */
function downtime(byDaysAgo: Record<number, number>): number[] {
  return Array.from({ length: DAYS }, (_, i) => byDaysAgo[DAYS - 1 - i] ?? 0);
}

/** Uptime over the period as a percentage with at most two decimals. */
export function uptimePercent(downMinutes: number[]): number {
  const down = downMinutes.reduce((a, b) => a + b, 0);
  return Math.round((1 - down / (downMinutes.length * MINUTES_PER_DAY)) * 10000) / 100;
}

export type SampleMonitor = {
  name: string;
  url: string;
  status: "up" | "down";
  uptime: number;
  responseMs: number;
  downMinutes: number[];
  responseSeries: number[];
};

function monitor(m: Omit<SampleMonitor, "uptime">): SampleMonitor {
  return { ...m, uptime: uptimePercent(m.downMinutes) };
}

/** The outage the landing page replays: Checkout, yesterday, 03:12 to 03:19. */
export const SAMPLE_OUTAGE = { startMinute: 3 * 60 + 12, minutes: 7 };

export const SAMPLE_MONITORS: SampleMonitor[] = [
  { name: "Marketing site", url: "https://acme.dev", status: "up", responseMs: 142, downMinutes: downtime({}), responseSeries: series(1) },
  { name: "Public API", url: "https://api.acme.dev/health", status: "up", responseMs: 188, downMinutes: downtime({ 21: 27, 9: 12 }), responseSeries: series(4) },
  { name: "Checkout", url: "https://acme.dev/checkout", status: "up", responseMs: 231, downMinutes: downtime({ 1: SAMPLE_OUTAGE.minutes }), responseSeries: series(7) },
  { name: "Docs", url: "https://docs.acme.dev", status: "down", responseMs: 0, downMinutes: downtime({ 14: 95, 1: 210, 0: 256 }), responseSeries: series(9) },
].map((m) => monitor(m as Omit<SampleMonitor, "uptime">));
