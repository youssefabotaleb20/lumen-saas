export function PageSkeleton({ label }: { label: string }) {
  return (
    <div role="status" aria-live="polite" className="space-y-6">
      <span className="sr-only">{label}</span>
      <div className="h-11 w-72 max-w-full animate-pulse rounded-full bg-surface-2" />
      <div className="h-24 animate-pulse rounded-3xl bg-surface-2" />
      <div className="h-80 animate-pulse rounded-3xl bg-surface-2" />
    </div>
  );
}
