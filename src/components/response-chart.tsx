/** Response times for the last 24 hours. Plain HTML bars, no chart library. */
export function ResponseChart({ values, label }: { values: number[]; label: string }) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const avg = Math.round(values.reduce((a, b) => a + b, 0) / values.length);

  return (
    <figure>
      <p className="mb-4 text-sm text-muted">
        {label}: {avg} ms on average, {max} ms at the slowest.
      </p>
      <div
        role="img"
        aria-label={`${label}: average ${avg} ms, fastest ${min} ms, slowest ${max} ms over the last 24 hours.`}
        className="flex h-40 items-end gap-[3px] sm:gap-1.5"
      >
        {values.map((v, i) => {
          const hoursAgo = values.length - 1 - i;
          return (
            <span
              key={i}
              title={`${hoursAgo === 0 ? "This hour" : `${hoursAgo} h ago`}: ${v} ms`}
              style={{ height: `${(v / max) * 100}%`, "--delay": `${i * 0.02}s` } as React.CSSProperties}
              className={`bar-in min-w-0 flex-1 rounded-t-md ${v === max ? "bg-day-up" : "bg-day-up/55"}`}
            />
          );
        })}
      </div>
      <figcaption className="mt-3 flex justify-between text-sm text-muted">
        <span>24 hours ago</span>
        <span>Now</span>
      </figcaption>
    </figure>
  );
}
