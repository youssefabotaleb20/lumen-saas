"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { afterNotice } from "@/lib/notice";
import { SAMPLE_OUTAGE } from "@/lib/sample-data";

const DAY = 24 * 60;
const COLS = 60;
const ROWS = 24;
const OUTAGE_END = SAMPLE_OUTAGE.startMinute + SAMPLE_OUTAGE.minutes;

/** Playback: hurry through the quiet hours, slow down for the outage. [milliseconds, minute reached] */
const TIMELINE: [number, number][] = [
  [0, 0],
  [900, SAMPLE_OUTAGE.startMinute - 4],
  [3900, OUTAGE_END + 5],
  [6000, DAY],
];

const LOG = [
  { minute: SAMPLE_OUTAGE.startMinute, text: "Checkout stops answering" },
  { minute: SAMPLE_OUTAGE.startMinute + 1, text: "A second check fails, so you get an alert" },
  { minute: OUTAGE_END, text: `Checkout is back after ${SAMPLE_OUTAGE.minutes} minutes` },
];

const isDown = (minute: number) => minute >= SAMPLE_OUTAGE.startMinute && minute < OUTAGE_END;

function clock(minute: number) {
  return `${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}`;
}

function responseAt(minute: number) {
  return Math.round(215 + 28 * Math.sin(minute / 90) + ((minute * 37) % 23));
}

function minuteAt(elapsed: number) {
  for (let i = 1; i < TIMELINE.length; i++) {
    const [t0, m0] = TIMELINE[i - 1];
    const [t1, m1] = TIMELINE[i];
    if (elapsed < t1) return m0 + ((elapsed - t0) / (t1 - t0)) * (m1 - m0);
  }
  return DAY;
}

/** One day of checks as 1,440 lamps: a row per hour, a lamp per minute. */
export function LampBoard() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progress = useRef(0);
  const hovered = useRef<number | null>(null);
  const frame = useRef(0);
  const [now, setNow] = useState(0);
  const [hover, setHover] = useState<number | null>(null);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const { width, height } = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(width * dpr);
    const h = Math.round(height * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const css = getComputedStyle(canvas);
    const lamp = css.getPropertyValue("--lamp");
    const outage = css.getPropertyValue("--outage");
    const cellW = width / COLS;
    const cellH = height / ROWS;
    const lampW = cellW * 0.66;
    const lampH = Math.min(cellH * 0.7, lampW * 1.5);
    const done = progress.current;

    for (let m = 0; m < DAY; m++) {
      const x = (m % COLS) * cellW + cellW / 2;
      const y = Math.floor(m / COLS) * cellH + cellH / 2;
      const lit = m < done;
      const down = isDown(m);
      // A freshly lit lamp starts bigger and settles.
      const fresh = lit && done < DAY ? Math.max(0, 1 - (done - m) / (down ? 4 : 30)) : 0;
      const scale = 1 + fresh * 0.45 + (hovered.current === m ? 0.6 : 0);
      ctx.globalAlpha = lit ? (down ? 1 : 0.74 + ((m * 53) % 26) / 100) : 0.13;
      ctx.fillStyle = lit && down ? outage : lamp;
      ctx.beginPath();
      ctx.roundRect(x - (lampW * scale) / 2, y - (lampH * scale) / 2, lampW * scale, lampH * scale, lampW);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }, []);

  const play = useCallback(() => {
    cancelAnimationFrame(frame.current);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let start: number | null = null;
    const step = (time: number) => {
      start ??= time;
      progress.current = still ? DAY : minuteAt(time - start);
      setNow(Math.floor(progress.current));
      draw();
      if (progress.current < DAY) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }, [draw]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    let stopWaiting = () => {};
    const inView = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        inView.disconnect();
        stopWaiting = afterNotice(play);
      },
      { threshold: 0.4 },
    );
    const resize = new ResizeObserver(draw);
    const scheme = matchMedia("(prefers-color-scheme: dark)");
    inView.observe(canvas);
    resize.observe(canvas);
    scheme.addEventListener("change", draw);
    return () => {
      inView.disconnect();
      resize.disconnect();
      scheme.removeEventListener("change", draw);
      stopWaiting();
      cancelAnimationFrame(frame.current);
    };
  }, [draw, play]);

  function point(e: React.PointerEvent<HTMLCanvasElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    const col = Math.min(COLS - 1, Math.max(0, Math.floor(((e.clientX - box.left) / box.width) * COLS)));
    const row = Math.min(ROWS - 1, Math.max(0, Math.floor(((e.clientY - box.top) / box.height) * ROWS)));
    const minute = row * COLS + col;
    select(minute < progress.current ? minute : null);
  }

  function select(minute: number | null) {
    if (hovered.current === minute) return;
    hovered.current = minute;
    setHover(minute);
    draw();
  }

  const shown = hover ?? Math.max(0, Math.min(now, DAY) - 1);
  const finished = now >= DAY;

  return (
    <figure className="grid gap-x-10 gap-y-6 rounded-3xl bg-night p-4 text-night-text sm:p-8 lg:grid-cols-[1fr_17rem]">
      <div className="min-w-0">
        <div className="mb-4 flex items-baseline justify-between gap-4 text-sm tabular-nums" aria-hidden="true">
          <span className="font-display text-2xl font-bold">{now === 0 ? "00:00" : clock(shown)}</span>
          <span className={now > 0 && isDown(shown) ? "font-semibold text-outage" : "text-night-muted"}>
            {now === 0 ? "Waiting for the first check" : isDown(shown) ? "No answer" : `Answered in ${responseAt(shown)} ms`}
          </span>
        </div>
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="One sample day of checks on a checkout page, drawn as 1,440 lamps, one for each minute. All are lit except seven minutes from 03:12."
          onPointerMove={point}
          onPointerDown={point}
          onPointerLeave={() => select(null)}
          className="block h-48 w-full touch-pan-y sm:h-80"
        />
      </div>
      <figcaption className="flex flex-col">
        <p className="text-sm leading-relaxed text-night-muted">
          A sample day on acme.dev&apos;s checkout. Each lamp is one minute, each row an hour.
        </p>
        <ol className="mt-5 space-y-4">
          {LOG.map((entry, i) => {
            const reached = now > entry.minute;
            return (
              <li key={entry.minute} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className={`mt-1.5 size-2.5 shrink-0 rounded-full transition-[background-color,scale] duration-300 ${
                    reached ? `scale-125 ${i === LOG.length - 1 ? "bg-lamp" : "bg-outage"}` : "bg-night-2"
                  }`}
                />
                <span className="leading-snug">
                  <span className="block text-sm tabular-nums text-night-muted">{clock(entry.minute)}</span>
                  {entry.text}
                </span>
              </li>
            );
          })}
        </ol>
        <button
          type="button"
          onClick={play}
          disabled={!finished}
          className="mt-6 min-h-11 self-start rounded-full bg-night-2 px-5 text-sm font-semibold transition-[opacity,transform] active:scale-[0.97] disabled:opacity-0 motion-reduce:hidden lg:mt-auto"
        >
          Replay the day
        </button>
      </figcaption>
    </figure>
  );
}
