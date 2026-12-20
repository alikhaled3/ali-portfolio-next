"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, GraduationCap, MapPin } from "lucide-react";

/*
 * Work history as a timeline: dates and place on the left, the role and what was built on the
 * right. Current roles first (the main job leads, since that is what recruiters read first);
 * education sits apart below, because it is not a job.
 */
type Role = {
  role: string;
  company: string;
  period: string;
  current?: boolean;
  location: string;
  points: ReactNode[];
  stack: string[];
};

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-gray-900 dark:text-white underline decoration-gray-300 dark:decoration-gray-600 underline-offset-2 hover:text-blue-600 hover:decoration-blue-600 dark:hover:text-blue-400 transition-colors"
    >
      {children}
    </a>
  );
}

const ROLES: Role[] = [
  {
    role: "Full-Stack Developer",
    company: "dopamine (Dubai-based)",
    period: "Dec 2024 – Present",
    current: true,
    location: "Remote, full-time",
    points: [
      "Refactored the structure of 6+ production products (ERP, CRM and medical systems) into reusable components and services, so they are easier to maintain and extend.",
      "Improved performance and ran code reviews across these products, cutting average page load by 35% through faster database queries, API responses and frontend rendering.",
      "Integrate notifications (email, WhatsApp and SMS through Meta and Twilio), finance and HR services, and AI models from OpenAI, Anthropic and Google.",
      "Run production on Linux VPS servers with Nginx, PM2 and SSL, keeping 99%+ uptime.",
    ],
    stack: ["React", "Next.js", "Node.js", "Express", "GraphQL", "REST", "Linux VPS"],
  },
  {
    role: "Founder & Developer",
    company: "PlaySync",
    period: "2024 – Present",
    current: true,
    location: "Remote",
    points: [
      "Designed, built and launched it alone: a SaaS for PlayStation lounges and gaming cafés.",
      "Session tracking, subscription billing, and role-based access for owners, managers and staff.",
      "Windows desktop app with offline sync and automatic updates, shipped through a CI/CD pipeline to a VPS.",
    ],
    stack: ["React", "Node.js", "Electron", "RBAC", "CI/CD"],
  },
  {
    role: "Full-Stack Developer",
    company: "Ogiko Agency, client projects",
    period: "2026",
    location: "Remote",
    points: [
      <>
        Built three hotel booking platforms: <Ext href="https://thesantinohotel.com/">Santino Hotel</Ext>,{" "}
        <Ext href="https://ioshospitality.com/">IOS Hospitality</Ext> and{" "}
        <Ext href="https://theavenueresidence.com/">Avenue Residence</Ext>.
      </>,
      "Reservation dashboards, room inventory controls and automatic confirmation emails.",
      "Built Service Hub Health, where patients book MRI, CT, ultrasound and lab tests.",
    ],
    stack: ["Next.js", "Node.js", "SQLite", "REST APIs"],
  },
];

const EDUCATION = {
  degree: "B.Sc. Computer Science",
  school: "Modern University for Technology & Information (MTI), Cairo",
  period: "2021 – 2025",
  note: "Graduation project: reading handwritten medical prescriptions with AI, using image processing and OCR. Also completed Route Academy's full-stack diploma and Harvard's CS50x.",
};

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="py-16 px-4 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-14"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
          Work <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">Experience</span>
        </h2>
        <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto text-sm md:text-base">
          Where I've worked and what I built there.
        </p>
      </motion.div>

      <ol className="relative">
        {ROLES.map((r, i) => (
          <motion.li
            key={r.company}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="grid md:grid-cols-[180px_1fr] gap-x-10"
          >
            {/* dates and place */}
            <div className="hidden md:block pt-1 text-right">
              <p className="text-sm font-semibold text-gray-900 dark:text-white tabular-nums">{r.period}</p>
              <p className="mt-1 inline-flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                <MapPin size={12} /> {r.location}
              </p>
            </div>

            {/* the line, the dot, the role */}
            <div className={`relative border-l border-gray-200 dark:border-gray-800 pl-8 ${i === ROLES.length - 1 ? "pb-2" : "pb-12"}`}>
              <span
                aria-hidden
                className={`absolute -left-[7px] top-1.5 size-[13px] rounded-full ring-4 ring-white dark:ring-[#0a0a0f] ${
                  r.current ? "bg-blue-600" : "bg-gray-300 dark:bg-gray-600"
                }`}
              />

              <p className="md:hidden mb-1 text-xs font-semibold text-blue-600 dark:text-blue-400">
                {r.period} · {r.location}
              </p>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">{r.role}</h3>
                {r.current && (
                  <span className="rounded-full bg-blue-50 dark:bg-blue-500/10 px-2 py-0.5 text-[11px] font-semibold text-blue-700 dark:text-blue-300">
                    Current
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-sm font-medium text-blue-600 dark:text-blue-400">{r.company}</p>

              <ul className="mt-4 space-y-2">
                {r.points.map((pt, j) => (
                  <li key={j} className="relative pl-4 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                    <span aria-hidden className="absolute left-0 top-[0.6em] size-1.5 rounded-full bg-gray-300 dark:bg-gray-600" />
                    {pt}
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {r.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-gray-200 dark:border-gray-800 px-2 py-0.5 text-[11px] font-medium text-gray-700 dark:text-gray-300"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </motion.li>
        ))}
      </ol>

      {/* education, apart from the jobs */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="mt-12 md:ml-[220px] flex gap-4 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/60 p-6"
      >
        <div className="grid size-10 flex-none place-items-center rounded-xl bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400">
          <GraduationCap size={20} />
        </div>
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <h3 className="font-bold text-gray-900 dark:text-white">{EDUCATION.degree}</h3>
            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 tabular-nums">{EDUCATION.period}</span>
          </div>
          <p className="text-sm text-blue-600 dark:text-blue-400">{EDUCATION.school}</p>
          <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{EDUCATION.note}</p>
        </div>
      </motion.div>

      <div className="mt-12 text-center">
        <Link
          href="/experience"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition"
        >
          <span>View full work experience</span>
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
