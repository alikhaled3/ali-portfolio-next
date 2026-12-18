"use client";
import { asset } from "@/lib/asset";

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
      { name: "React Native", icon: "react" },
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "HTML5", icon: "html-5" },
      { name: "CSS3", icon: "css" },
      { name: "Material UI", icon: "material-ui" },
      { name: "Ant Design", icon: "ant-design" },
      { name: "Apollo Client", icon: "apollostack", dark: true },
    ],
  },
  {
    title: "Backend & APIs",
    note: "Servers and APIs, with typed data access and secure auth.",
    skills: [
      { name: "Node.js", icon: "nodejs" },
      { name: "Express", icon: "express", dark: true },
      { name: "REST APIs", icon: "rest-api" },
      { name: "GraphQL", icon: "graphql" },
      { name: "Apollo Server", icon: "apollostack", dark: true },
      { name: "Prisma", icon: "prisma", dark: true },
      { name: "JWT", icon: "jwt-icon" },
      { name: "RBAC", icon: "shield-lock" },
    ],
  },
  {
    title: "Databases & Storage",
    note: "Relational and document data, modelled to stay fast.",
    skills: [
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MySQL", icon: "mysql" },
      { name: "SQLite", icon: "sqlite" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "Supabase", icon: "supabase-icon" },
      { name: "Firebase", icon: "firebase-icon" },
      { name: "AWS S3", icon: "aws-s3" },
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
      { name: "DNS & SSL", icon: "globe-lock" },
      { name: "CI/CD", icon: "cicd" },
      { name: "Git", icon: "git-icon" },
      { name: "GitHub", icon: "github-icon", dark: true },
    ],
  },
  {
    title: "Integrations",
    note: "Payments, messaging and AI models I connect apps to.",
    skills: [
      { name: "Stripe", icon: "stripe" },
      { name: "Meta APIs", icon: "meta-icon" },
      { name: "OpenAI API", icon: "openai-icon", dark: true },
      { name: "Gemini API", icon: "google-gemini" },
    ],
  },
  {
    title: "AI & Tools",
    note: "AI tools and platforms I build and ship with every day.",
    skills: [
      { name: "Claude", icon: "claude-icon" },
      { name: "Antigravity", icon: "antigravity" },
      { name: "Cursor", icon: "cursor", dark: true },
      { name: "Postman", icon: "postman-icon" },
      { name: "Figma", icon: "figma" },
      { name: "Shopify", icon: "shopify" },
    ],
  },
];

// How I work, not what I work with: plain chips, and left out of the logo strip.
const PRACTICES = ["System design", "Web app security (OWASP Top 10)", "Code review", "Agile / Scrum", "Responsive design"];

const ALL = GROUPS.flatMap((g) => g.skills).filter((s, i, a) => a.findIndex((t) => t.icon === s.icon) === i);

const logo = (s: Skill, className = "") => (
  <img src={asset(`/skills/${s.icon}.svg`)} alt="" className={`${className} ${s.dark ? "dark:invert" : ""}`} />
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

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="mt-6 flex flex-col gap-4 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/60 p-6 md:p-7 lg:flex-row lg:items-center lg:gap-8"
      >
        <div className="lg:w-56 lg:flex-none">
          <h3 className="text-lg font-semibold">Engineering practice</h3>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">How I work, beyond the tools.</p>
        </div>
        <ul className="flex flex-wrap gap-2.5">
          {PRACTICES.map((p) => (
            <li
              key={p}
              className="rounded-xl border border-gray-200 dark:border-gray-700/80 bg-gray-50 dark:bg-gray-800/50 px-3 py-2 text-sm font-medium text-gray-800 dark:text-gray-200"
            >
              {p}
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
