"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;
const BASE = "/ali-portfolio-next";

/*
 * The 404: the hero's blue light, a huge "404" that leans away from the cursor, and a terminal line
 * that tries to `cd` into the missing path and fails, the way a shell would.
 */
export default function NotFoundView() {
  const still = useReducedMotion();
  const [path, setPath] = useState("");

  // the real path is only known in the browser (GitHub Pages serves this page for every miss)
  useEffect(() => {
    const p = window.location.pathname.replace(new RegExp(`^${BASE}`), "") || "/";
    setPath(decodeURIComponent(p));
  }, []);

  // the digits drift a few pixels against the pointer
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 20 });
  const sy = useSpring(my, { stiffness: 120, damping: 20 });
  const x1 = useTransform(sx, (v) => v * -18);
  const y1 = useTransform(sy, (v) => v * -12);
  const x2 = useTransform(sx, (v) => v * 10);
  const y2 = useTransform(sy, (v) => v * 8);

  const onMove = (e: React.PointerEvent) => {
    if (still) return;
    mx.set(e.clientX / window.innerWidth - 0.5);
    my.set(e.clientY / window.innerHeight - 0.5);
  };

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 18, filter: "blur(6px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 0.8, ease: EASE, delay },
  });

  return (
    <main
      onPointerMove={onMove}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden px-6 pt-28 pb-16 sm:px-10"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_55%_at_50%_40%,rgb(59_130_246/0.2),transparent_70%),radial-gradient(ellipse_50%_45%_at_80%_100%,rgb(99_102_241/0.16),transparent_70%)] dark:bg-[radial-gradient(ellipse_60%_55%_at_50%_40%,rgb(37_99_235/0.26),transparent_70%),radial-gradient(ellipse_50%_45%_at_80%_100%,rgb(79_70_229/0.2),transparent_70%)]"
      />

      <div className="mx-auto w-full max-w-4xl text-center">
        <motion.div
          {...rise(0)}
          aria-hidden="true"
          className="relative select-none font-extrabold tracking-[-0.06em] leading-[0.8] text-[clamp(7rem,30vw,20rem)]"
        >
          {/* a soft echo behind, moving the other way, gives the number depth */}
          <motion.span
            style={{ x: x2, y: y2 }}
            className="absolute inset-0 text-blue-500/10 dark:text-blue-400/10 blur-[2px]"
          >
            404
          </motion.span>
          <motion.span style={{ x: x1, y: y1 }} className="relative inline-block text-gray-900 dark:text-white">
            4
            <span className="bg-gradient-to-br from-blue-500 to-indigo-500 bg-clip-text text-transparent">0</span>
            4
          </motion.span>
        </motion.div>

        <motion.h1
          {...rise(0.15)}
          className="mt-6 text-3xl sm:text-4xl font-semibold tracking-tight text-gray-900 dark:text-white"
        >
          This page took a different route.
        </motion.h1>
        <motion.p {...rise(0.25)} className="mx-auto mt-3 max-w-md text-base sm:text-lg text-gray-600 dark:text-gray-300">
          The link may be old, or the address has a typo. Everything else is still where it should be.
        </motion.p>

        {/* the shell's view of it */}
        <motion.div
          {...rise(0.35)}
          className="mx-auto mt-8 max-w-md overflow-hidden rounded-xl border border-gray-900/10 bg-white/60 text-left font-mono text-[13px] shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5"
        >
          <div className="flex items-center gap-1.5 border-b border-gray-900/10 px-4 py-2.5 dark:border-white/10">
            <span className="size-2.5 rounded-full bg-gray-300 dark:bg-white/20" />
            <span className="size-2.5 rounded-full bg-gray-300 dark:bg-white/20" />
            <span className="size-2.5 rounded-full bg-gray-300 dark:bg-white/20" />
          </div>
          <div className="space-y-1 px-4 py-3 leading-relaxed">
            <p className="truncate text-gray-700 dark:text-gray-300">
              <span className="text-blue-600 dark:text-blue-400">ali.dev</span>
              <span className="text-gray-400"> ~ $ </span>
              cd {path || "…"}
            </p>
            <p className="text-red-500 dark:text-red-400">cd: no such file or directory</p>
            <p className="text-gray-700 dark:text-gray-300">
              <span className="text-blue-600 dark:text-blue-400">ali.dev</span>
              <span className="text-gray-400"> ~ $ </span>
              <span className="inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-gray-700 motion-safe:animate-pulse dark:bg-gray-300" />
            </p>
          </div>
        </motion.div>

        <motion.div {...rise(0.45)} className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="group inline-flex items-center gap-3 rounded-full border border-gray-900/20 dark:border-white/25 py-2 pl-6 pr-2 text-base font-semibold text-gray-900 dark:text-white hover:border-blue-500 transition"
          >
            Back to home
            <span className="grid size-9 place-items-center rounded-full bg-gray-900 text-white dark:bg-white dark:text-gray-900 transition group-hover:bg-blue-600 group-hover:text-white">
              <ArrowUpRight size={18} />
            </span>
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition"
          >
            See my projects
          </Link>
          <button
            type="button"
            onClick={() => history.back()}
            className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition"
          >
            <ArrowLeft size={16} /> Go back
          </button>
        </motion.div>
      </div>
    </main>
  );
}
