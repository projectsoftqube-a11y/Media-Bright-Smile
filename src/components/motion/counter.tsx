"use client";

import { animate } from "motion/react";
import { useEffect, useRef } from "react";

/**
 * Counts up to `to` as it scrolls into view. The real value is what the server sends and what shows whenever
 * the count is not playing, so search engines, link previews, full-page screenshots and no-JS visitors read
 * the true number, never 0. It only drops to 0 just below the fold, while still off screen, so a number that
 * is already on screen never jumps.
 */
export function Counter({
  to,
  decimals = 0,
  duration = 2,
  prefix = "",
  suffix = "",
  className,
}: {
  to: number;
  decimals?: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const format = (v: number) =>
    `${prefix}${v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let armed = false; // showing 0, waiting to count up
    let controls: ReturnType<typeof animate> | undefined;
    const onScreen = () => {
      const r = el.getBoundingClientRect();
      return r.bottom > 0 && r.top < window.innerHeight;
    };

    // Drop to 0 in the band just below the fold; put the real value back if the visitor turns around first.
    // A number that arrives already on screen (anchor jump, restored scroll) simply keeps its value.
    const approach = new IntersectionObserver(
      ([e]) => {
        if (controls) return;
        if (e.isIntersecting && !armed && !onScreen()) {
          el.textContent = format(0);
          armed = true;
        } else if (!e.isIntersecting && armed) {
          el.textContent = format(to);
          armed = false;
        }
      },
      { rootMargin: "0px 0px 25% 0px" },
    );

    const start = new IntersectionObserver(
      ([e]) => {
        if (!armed || controls || e.intersectionRatio < 0.6) return;
        approach.disconnect();
        start.disconnect();
        controls = animate(0, to, {
          duration,
          ease: [0.16, 1, 0.3, 1],
          onUpdate: (v) => {
            el.textContent = format(v);
          },
        });
      },
      { threshold: 0.6 },
    );

    approach.observe(el);
    start.observe(el);
    return () => {
      approach.disconnect();
      start.disconnect();
      controls?.stop();
      el.textContent = format(to);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [to, decimals, duration, prefix, suffix]);

  return (
    <span ref={ref} className={className} aria-label={format(to)}>
      {format(to)}
    </span>
  );
}
