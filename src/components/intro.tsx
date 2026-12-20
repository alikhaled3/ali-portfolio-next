"use client";

import { useEffect, useRef, useState } from "react";
import { animate } from "framer-motion";
import { finishIntro, introShouldRun } from "@/lib/intro";

const GREETING = "Hello, I'm ";
const NAME = "Ali";
const ROLE = "Full-stack developer";
const FULL = GREETING + NAME;

const TYPE_MS = 65; // per character
const HOLD_MS = 550; // the finished line rests before it docks
const EASE = [0.7, 0, 0.2, 1] as const;

/*
 * First visit only: "Hello, I'm Ali" types out in the middle of a dark screen, the greeting falls
 * away, and "Ali" flies into the navbar logo, which it matches in face, weight and gradient. The
 * screen clears as it flies, so the name lands on the real page. Any key or click skips it.
 * Overlay CSS is in globals.css (.intro-overlay): shown only while <html> has intro-run.
 */
export default function Intro() {
  const [active, setActive] = useState(true);
  const [typed, setTyped] = useState(0);
  const overlay = useRef<HTMLDivElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  const greeting = useRef<HTMLSpanElement>(null);
  const name = useRef<HTMLSpanElement>(null);
  const role = useRef<HTMLSpanElement>(null);
  const finished = useRef(false);

  useEffect(() => {
    if (!introShouldRun()) {
      setActive(false);
      return;
    }
    let cancelled = false;
    const timers: number[] = [];
    const stops: { stop: () => void }[] = [];

    const end = () => {
      if (finished.current) return;
      finished.current = true;
      finishIntro();
      setActive(false);
    };

    const dock = () => {
      const from = name.current?.getBoundingClientRect();
      const target = document.querySelector<HTMLElement>("[data-intro-target]");
      const to = target?.getBoundingClientRect();
      if (!from || !to || !to.width || !backdrop.current || !greeting.current || !name.current) return end();
      // font sizes, not box heights: the two lines have different line-heights
      const scale = parseFloat(getComputedStyle(target!).fontSize) / parseFloat(getComputedStyle(name.current).fontSize);
      const dx = to.left + to.width / 2 - (from.left + from.width / 2);
      const dy = to.top + to.height / 2 - (from.top + from.height / 2);
      stops.push(animate(greeting.current, { opacity: 0, filter: "blur(8px)", x: -24 }, { duration: 0.35, ease: "easeIn" }));
      if (role.current) stops.push(animate(role.current, { opacity: 0, filter: "blur(8px)", y: 8 }, { duration: 0.3, ease: "easeIn" }));
      stops.push(animate(name.current, { x: dx, y: dy, scale }, { duration: 0.9, ease: EASE, delay: 0.15 }));
      const bg = animate(backdrop.current, { opacity: 0 }, { duration: 0.7, ease: "easeInOut", delay: 0.35 });
      stops.push(bg);
      timers.push(window.setTimeout(end, 1100));
    };

    // type one character at a time, then rest, then dock
    for (let i = 1; i <= FULL.length; i++) {
      timers.push(window.setTimeout(() => !cancelled && setTyped(i), 350 + i * TYPE_MS));
    }
    timers.push(window.setTimeout(() => !cancelled && dock(), 350 + FULL.length * TYPE_MS + HOLD_MS));

    const skip = () => end();
    window.addEventListener("keydown", skip);
    window.addEventListener("pointerdown", skip);
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
      stops.forEach((s) => s.stop());
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
    };
  }, []);

  if (!active) return null;

  const shownGreeting = GREETING.slice(0, Math.min(typed, GREETING.length));
  const shownName = NAME.slice(0, Math.max(0, typed - GREETING.length));
  const typing = typed < FULL.length;

  return (
    <div ref={overlay} className="intro-overlay" aria-hidden="true">
      <div ref={backdrop} className="absolute inset-0 bg-background" />
      <p className="relative text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white whitespace-pre">
        <span ref={greeting} className="inline-block">{shownGreeting}</span>
        <span
          ref={name}
          className="inline-block bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent"
        >
          {shownName}
        </span>
        {typing && <span className="intro-caret" />}
        {/* the role, small and under the line; it appears once the name is typed and leaves with the greeting */}
        <span
          ref={role}
          className="absolute left-0 right-0 top-full mt-3 sm:mt-4 text-center text-sm sm:text-base font-medium tracking-[0.18em] uppercase text-gray-500 dark:text-gray-400 transition-[opacity,transform] duration-500"
          style={{ opacity: typing ? 0 : 1, transform: typing ? "translateY(6px)" : "none" }}
        >
          {ROLE}
        </span>
      </p>
    </div>
  );
}
