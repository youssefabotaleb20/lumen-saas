"use client";

import { Button } from "@/components/ui";

export default function DashboardError({ retry }: { error: Error; retry: () => void }) {
  return (
    <div role="alert" className="max-w-lg">
      <h1 className="text-3xl font-bold">This page didn&apos;t load</h1>
      <p className="mt-3 text-muted">
        Something failed while loading your account, usually the connection to Stripe. Your plan hasn&apos;t changed.
      </p>
      <Button onClick={retry} className="mt-6">
        Try again
      </Button>
    </div>
  );
}
