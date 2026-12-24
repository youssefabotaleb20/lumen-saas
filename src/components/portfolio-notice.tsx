"use client";

import { useCallback, useEffect, useState } from "react";
import { markNoticeSeen, noticeSeen } from "@/lib/notice";
import { site } from "@/lib/site";
import { Modal } from "./modal";
import { Button, buttonClass } from "./ui";

/** Tells visitors this is a portfolio project. Shown once per browser session. */
export function PortfolioNotice() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (noticeSeen()) return;
    const timer = setTimeout(() => setOpen(true), 600);
    return () => clearTimeout(timer);
  }, []);

  const dismiss = useCallback(() => {
    setOpen(false);
    markNoticeSeen();
  }, []);

  if (!open) return null;

  return (
    <Modal labelledBy="portfolio-notice-title" onClose={dismiss}>
      {(close) => (
        <div>
          <div className="flex justify-between bg-night px-6 py-5 sm:px-9" aria-hidden="true">
            {Array.from({ length: 20 }, (_, i) => (
              <span
                key={i}
                className="lamp-in size-2.5 rounded-full bg-lamp"
                style={{ "--delay": `${0.2 + i * 0.035}s` } as React.CSSProperties}
              />
            ))}
          </div>
          <div className="p-6 sm:p-9">
            <h2 id="portfolio-notice-title" className="text-3xl font-bold">
              This is a portfolio project
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              I built Lumen to show how I make a subscription product: sign-in, plans, billing and a dashboard. It
              isn&apos;t a commercial service.
            </p>
            <p className="mt-3 leading-relaxed text-muted">
              The monitors show sample data, and no card is ever charged. Use the demo account to look around.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button onClick={close} className="flex-1">
                Explore the demo
              </Button>
              <a
                href={site.author.url}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass("secondary", "flex-1")}
              >
                View my portfolio
              </a>
            </div>
            <p className="mt-6 text-sm text-muted">Designed and developed by {site.author.name}</p>
          </div>
        </div>
      )}
    </Modal>
  );
}

/** The permanent, quieter version of the notice, for the bottom of every page. */
export function PortfolioCredit({ className }: { className?: string }) {
  return (
    <p className={className}>
      A portfolio project by{" "}
      <a
        href={site.author.url}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold underline underline-offset-3"
      >
        {site.author.name}
      </a>
      , not a commercial product.
    </p>
  );
}
