"use client";

import { useEffect, useState } from "react";

/*
 * The first-visit intro ("Hello, I'm Ali" docking into the navbar logo).
 *
 * An inline script in the root layout adds `intro-run` to <html> before the first paint when the
 * intro should play: on every fresh load of the home page (not on other pages), never for people
 * who ask for reduced motion, and never without JavaScript (no script, no class, no overlay). The intro adds `intro-done` and fires
 * `intro:done` when the greeting has landed, which is when the hero starts its own entrance.
 */

export const INTRO_DONE_EVENT = "intro:done";

// plays on the home page ("/" or "/ali-portfolio-next/" on GitHub Pages); `?intro` forces it anywhere
export const introBootScript = `try{var f=/[?&]intro\\b/.test(location.search),h=/^(\\/ali-portfolio-next)?\\/?$/.test(location.pathname);if(f||(h&&!matchMedia("(prefers-reduced-motion: reduce)").matches))document.documentElement.classList.add("intro-run")}catch(e){}`;

export function introShouldRun(): boolean {
  const h = document.documentElement;
  return h.classList.contains("intro-run") && !h.classList.contains("intro-done");
}

export function finishIntro() {
  document.documentElement.classList.add("intro-done");
  window.dispatchEvent(new Event(INTRO_DONE_EVENT));
}

/** True once the page may run its own entrance: at once when there is no intro, else when it ends. */
export function useIntroDone(): boolean {
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!introShouldRun()) {
      setDone(true);
      return;
    }
    const on = () => setDone(true);
    window.addEventListener(INTRO_DONE_EVENT, on);
    return () => window.removeEventListener(INTRO_DONE_EVENT, on);
  }, []);
  return done;
}
