"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const EXIT_MS = 170;

/** A native modal dialog: the browser traps focus, blocks the page behind and restores focus on close. */
export function Modal({
  labelledBy,
  onClose,
  children,
}: {
  labelledBy: string;
  /** Runs after the exit animation. */
  onClose: () => void;
  children: (close: () => void) => ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const dialog = ref.current!;
    if (!dialog.open) dialog.showModal();
    dialog.focus();

    // Stop the page behind from scrolling, and pad it by the scrollbar's width so it doesn't shift.
    const root = document.documentElement;
    const scrollbar = window.innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    root.style.paddingRight = `${scrollbar}px`;
    return () => {
      root.style.overflow = "";
      root.style.paddingRight = "";
      dialog.close();
    };
  }, []);

  useEffect(() => {
    if (!closing) return;
    const timer = setTimeout(onClose, EXIT_MS);
    return () => clearTimeout(timer);
  }, [closing, onClose]);

  const close = () => setClosing(true);

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      tabIndex={-1}
      data-closing={closing || undefined}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onMouseDown={(e) => e.target === e.currentTarget && close()}
      className="modal fixed inset-0 m-auto h-fit max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-3xl bg-surface text-text outline-none"
    >
      {children(close)}
    </dialog>
  );
}
