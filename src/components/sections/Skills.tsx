"use client";

import { motion } from "framer-motion";
import { MarqueeBlock, MarqueeLogo } from "@/components/ui/avara-marquee";

type Skill = { name: string; icon: string; dark?: boolean };
type Group = { title: string; note: string; skills: Skill[] };

// Logos: gilbarbara/logos and Simple Icons (both CC0), in /public/skills.
// `dark` marks black logos that need inverting on the dark theme.
const GROUPS: Group[] = [
  {
    title: "Frontend",
    note: "Interfaces that are fast, accessible and easy to use.",
    skills: [
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs", dark: true },
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
    ],
  },
  {
    title: "Backend & APIs",
    note: "Servers and APIs, with typed data access.",
    skills: [
      { name: "Node.js", icon: "nodejs" },
      { name: "Express", icon: "express", dark: true },
      { name: "REST APIs", icon: "rest-api" },
      { name: "GraphQL", icon: "graphql" },
      { name: "Prisma", icon: "prisma", dark: true },
    ],
  },
  {
    title: "Databases",
    note: "Relational and document data, modelled to stay fast.",
    skills: [
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MySQL", icon: "mysql" },
      { name: "SQLite", icon: "sqlite" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "Supabase", icon: "supabase-icon" },
    ],
  },
  {
    title: "DevOps & Hosting",
    note: "Deploying and running apps in production.",
    skills: [
      { name: "Docker", icon: "docker-icon" },
      { name: "Managed VPS", icon: "vps-server" },
      { name: "Linux", icon: "linux-tux" },
      { name: "Nginx", icon: "nginx" },
      { name: "Cloudflare", icon: "cloudflare-icon" },
      { name: "Git", icon: "git-icon" },
      { name: "GitHub", icon: "github-icon", dark: true },
    ],
  },
  {
    title: "Integrations",
    note: "Platforms I connect apps to, not languages or frameworks.",
    skills: [
      { name: "Stripe", icon: "stripe" },
      { name: "Meta APIs", icon: "meta-icon" },
    ],
  },
  {
    title: "AI & Tools",
    note: "AI tools and platforms I build and ship with every day.",
    skills: [
      { name: "Claude", icon: "claude-icon" },
      { name: "Antigravity", icon: "antigravity" },
      { name: "Shopify", icon: "shopify" },
    ],
  },
];

const ALL = GROUPS.flatMap((g) => g.skills);

const logo = (s: Skill, className = "") => (
  <img src={`/skills/${s.icon}.svg`} alt="" className={`${className} ${s.dark ? "dark:invert" : ""}`} />
);

/** A single strip of every logo, for the bottom of the hero. No heading: it is a hint, not a section. */
export function SkillsMarquee() {
  return (
    <div className="w-full">
      <span className="sr-only">{ALL.map((s) => s.name).join(", ")}</span>
      <MarqueeBlock direction="left" speed="slow" gap="0.75rem" fade pauseOnHover className="py-5">
        {ALL.map((s) => (
          <MarqueeLogo key={s.name} name={s.name} mark={logo(s)} />
        ))}
      </MarqueeBlock>
    </div>
  );
}

/** The skills section: every tool, grouped by where it sits in an app. */
export default function Skills() {
  return (
    <section id="skills" className="py-20 px-4 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Skills &amp; <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">Tools</span>
        </h2>
        <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
          What I use day to day, grouped by where it fits in an app.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-6">
        {GROUPS.map((g, i) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            className={`md:col-span-3 lg:col-span-2 p-6 md:p-7 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/60`}
          >
            <h3 className="text-lg font-semibold">{g.title}</h3>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{g.note}</p>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {g.skills.map((s) => (
                <li
                  key={s.name}
                  className="inline-flex items-center gap-2 rounded-xl border border-gray-200 dark:border-gray-700/80 bg-gray-50 dark:bg-gray-800/50 px-3 py-2 text-sm font-medium text-gray-800 dark:text-gray-200"
                >
                  {logo(s, "size-5 shrink-0")}
                  {s.name}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
