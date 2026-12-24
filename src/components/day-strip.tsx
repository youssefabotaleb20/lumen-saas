/** The last 30 days as lamps: lit is a clean day, coral had downtime. */
export function DayStrip({ downMinutes, onNight = false }: { downMinutes: number[]; onNight?: boolean }) {
  const badDays = downMinutes.filter((m) => m > 0).length;
  const last = downMinutes.length - 1;
  return (
    <div
      role="img"
      aria-label={badDays === 0 ? "No downtime in the last 30 days" : `Downtime on ${badDays} of the last 30 days`}
      className="flex gap-[3px]"
    >
      {downMinutes.map((down, i) => {
        const day = i === last ? "Today" : i === last - 1 ? "Yesterday" : `${last - i} days ago`;
        return (
          <span
            key={i}
            title={`${day}: ${down === 0 ? "no downtime" : `down for ${down} min`}`}
            style={{ "--delay": `${i * 0.018}s` } as React.CSSProperties}
            className={`lamp-in h-6 min-w-0 flex-1 rounded-full transition-transform hover:scale-y-125 ${
              down > 0 ? (onNight ? "bg-outage" : "bg-danger") : onNight ? "bg-lamp" : "bg-day-up"
            }`}
          />
        );
      })}
    </div>
  );
}
