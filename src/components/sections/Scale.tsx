"use client";

import { motion } from "framer-motion";
import { ChevronRight, Gauge, Layers, ShieldCheck } from "lucide-react";

/*
 * "Built to scale": how the apps hold up in production. Only true figures go in STATS; add usage,
 * volume or income numbers here once they are confirmed, never estimates. The principles come
 * from the system-design method Ali works by: numbers first, start simple, plan for failure.
 */
const STATS = [
  { value: "Thousands", label: "of users served by the apps I build and run" },
  { value: "99%+", label: "uptime on the production servers I manage" },
  { value: "3 years", label: "shipping full-stack apps to production" },
];

const PRINCIPLES = [
  {
    icon: Gauge,
    title: "Numbers drive the architecture",
    body: "Before choosing a stack I estimate users, requests per second and data growth, so the design fits real traffic, not guesses.",
  },
  {
    icon: Layers,
    title: "Start simple, scale on purpose",
    body: "A clean modular monolith first. Indexes, caching and more servers come in when the traffic calls for them, not before.",
  },
  {
    icon: ShieldCheck,
    title: "Planned for failure",
    body: "Timeouts, retries, rate limiting, backups and monitoring are part of the build, so one slow service never takes the app down.",
  },
];

// The path a request takes through the apps I run in production.
const FLOW = ["Browser / app", "Cloudflare", "Nginx", "Node.js API", "PostgreSQL"];

export default function Scale() {
  return (
    <section id="scale" className="py-16 px-4 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
          Built to <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">scale</span>
        </h2>
        <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto text-sm md:text-base">
          Scalable applications that serve thousands of users and stay fast and online under real traffic.
        </p>
      </motion.div>

      <motion.dl
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 sm:grid-cols-3 overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/60 divide-y sm:divide-y-0 sm:divide-x divide-gray-200 dark:divide-gray-800"
      >
        {STATS.map((s) => (
          <div key={s.value} className="flex flex-row-reverse items-center justify-end gap-4 px-5 py-4 sm:flex-col-reverse sm:items-start sm:justify-start sm:gap-2 sm:p-6 md:p-8">
            <dt className="text-sm leading-snug text-gray-600 dark:text-gray-400">{s.label}</dt>
            <dd className="w-[8.5rem] shrink-0 sm:w-auto text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-blue-600 dark:text-blue-400">{s.value}</dd>
          </div>
        ))}
      </motion.dl>

      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {PRINCIPLES.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/60 p-6 md:p-7"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600 dark:bg-blue-400/10 dark:text-blue-400">
              <p.icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{p.body}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="mt-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/60 p-6 md:p-7"
      >
        <h3 className="text-lg font-semibold">How a request travels</h3>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          The production setup behind the apps: cached at the edge, proxied, served by the API, stored safely.
        </p>
        <ol className="mt-5 flex flex-wrap items-center gap-2">
          {FLOW.map((step, i) => (
            <li key={step} className="flex items-center gap-2">
              <span className="rounded-xl border border-gray-200 dark:border-gray-700/80 bg-gray-50 dark:bg-gray-800/50 px-3 py-2 text-sm font-medium text-gray-800 dark:text-gray-200">
                {step}
              </span>
              {i < FLOW.length - 1 && <ChevronRight className="h-4 w-4 text-indigo-500 dark:text-indigo-300" aria-hidden="true" />}
            </li>
          ))}
        </ol>
      </motion.div>
    </section>
  );
}
