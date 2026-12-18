"use client";
import { asset } from "@/lib/asset";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { useIntroDone } from "@/lib/intro";
import { useState, useSyncExternalStore } from "react";
import { ParticleAgent } from "@/components/ui/particle-agent";
import { SkillsMarquee } from "@/components/sections/Skills";

// The figure only runs on wide screens: on phones it would crowd the text and cost battery.
const WIDE = "(min-width: 1024px)";
const useWide = () =>
  useSyncExternalStore(
    (on) => {
      const q = window.matchMedia(WIDE);
      q.addEventListener("change", on);
      return () => q.removeEventListener("change", on);
    },
    () => window.matchMedia(WIDE).matches,
    () => false,
  );

const EASE = [0.22, 1, 0.36, 1] as const;

/*
 * A full-height stage: a blue glow, the particle figure standing in it, the pitch at the bottom left
 * and "ali.dev" set huge along the bottom edge, its letters running off it.
 */
export default function Hero() {
  // the first-visit intro docks "Ali" into the navbar first; the hero builds itself after it lands
  const ready = useIntroDone();
  const wide = useWide();
  // the figure "thinks" (bands of light circle its head) while the cursor is over it
  const [hover, setHover] = useState(false);
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 18, filter: "blur(6px)" },
    animate: ready ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined,
    transition: { duration: 0.8, ease: EASE, delay },
  });

  return (
    <>
      {/* full-screen only on wide screens, where the figure fills the space; on phones the stage is
          as tall as its text, so there is no empty band above the pitch */}
      <section className="relative isolate overflow-hidden pt-28 sm:pt-32 lg:pt-0 lg:h-[100svh] lg:min-h-[640px]">
        {/* the light the figure stands in */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_65%_35%,rgb(59_130_246/0.22),transparent_70%),radial-gradient(ellipse_60%_50%_at_20%_100%,rgb(99_102_241/0.18),transparent_70%)] dark:bg-[radial-gradient(ellipse_70%_60%_at_65%_35%,rgb(37_99_235/0.28),transparent_70%),radial-gradient(ellipse_60%_50%_at_20%_100%,rgb(79_70_229/0.22),transparent_70%)]"
        />

        {wide && (
          <motion.div
            {...rise(0.2)}
            onPointerEnter={() => setHover(true)}
            onPointerLeave={() => setHover(false)}
            className="absolute inset-y-0 right-0 w-[62%] -z-10"
          >
            {/* its grains are white light, so on the light theme they are inverted to dark ones */}
            <ParticleAgent
              state={hover ? "thinking" : "idle"}
              className="absolute inset-0 bg-transparent! invert dark:invert-0"
            />
          </motion.div>
        )}

        <div className="pointer-events-none relative mx-auto flex lg:h-full max-w-7xl flex-col justify-end px-6 sm:px-10">
          <div className="pointer-events-auto mb-[clamp(1.5rem,4vw,3rem)] max-w-xl">
            <motion.h1
              {...rise(0.1)}
              className="text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.15] text-gray-900 dark:text-white"
            >
              I build fast, attractive web applications, from the interface people use to the server it runs
              on.
            </motion.h1>
            <motion.p {...rise(0.2)} className="mt-4 text-base sm:text-lg text-gray-600 dark:text-gray-300">
              Full-stack software engineer, three years in, working mainly with React, Next.js and Node.js.
            </motion.p>

            <motion.div {...rise(0.3)} className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/projects"
                className="group inline-flex items-center gap-3 rounded-full border border-gray-900/20 dark:border-white/25 py-2 pl-6 pr-2 text-base font-semibold text-gray-900 dark:text-white hover:border-blue-500 transition"
              >
                View my projects
                <span className="grid size-9 place-items-center rounded-full bg-gray-900 text-white dark:bg-white dark:text-gray-900 transition group-hover:bg-blue-600 group-hover:text-white">
                  <ArrowUpRight size={18} />
                </span>
              </Link>
              <a
                href={asset("/Ali_Khaled_CV.pdf")}
                download="Ali_Khaled_CV.pdf"
                className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition"
              >
                <Download size={16} /> Download CV
              </a>
            </motion.div>
          </div>

          {/* the name, as big as the page is wide; decorative, the navbar and footer carry it too */}
          <motion.div
            {...rise(0.45)}
            aria-hidden="true"
            className="pointer-events-none select-none -mx-2 mb-[0.02em] whitespace-nowrap text-center font-extrabold tracking-[-0.06em] leading-[0.74] text-[clamp(5.5rem,25vw,26rem)] text-gray-900 dark:text-white"
          >
            ali
            <span className="bg-gradient-to-br from-blue-500 to-indigo-500 bg-clip-text text-transparent">.</span>
            dev
          </motion.div>
        </div>
      </section>

      {/* the stack, as a quiet strip right under the hero */}
      <motion.div {...rise(0.6)} className="max-w-6xl mx-auto mt-4">
        <SkillsMarquee />
      </motion.div>
    </>
  );
}
