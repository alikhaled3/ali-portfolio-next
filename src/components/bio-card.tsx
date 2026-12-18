"use client";
import { asset } from "@/lib/asset";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Globe, Github, Linkedin, Instagram, Copy, Check, Download, FolderOpen, ArrowUpRight } from "lucide-react";
import { WHATSAPP, WhatsAppIcon } from "@/components/sections/Contact";

const EMAIL = "alikhaledomar8@gmail.com";

const card = "rounded-3xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/60 shadow-sm";
const iconLink = "grid size-10 place-items-center rounded-xl text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/60 transition";

const socials = [
  { label: "Portfolio", href: "/", icon: Globe, external: false },
  { label: "GitHub", href: "https://github.com/alikhaled3", icon: Github, external: true },
  { label: "LinkedIn", href: "https://linkedin.com/in/ali-khaled-29488a276", icon: Linkedin, external: true },
  { label: "Instagram", href: "https://www.instagram.com/ali_khaled.___/", icon: Instagram, external: true },
];

type Row = { title: string; sub: string; href: string; icon: React.ReactNode; external?: boolean; download?: string };

const rows: Row[] = [
  { title: "Message me on WhatsApp", sub: "+20 106 838 0630", href: WHATSAPP, icon: <WhatsAppIcon size={22} />, external: true },
  { title: "Download my CV", sub: "PDF, ready to share", href: asset("/Ali_Khaled_CV.pdf"), icon: <Download size={22} />, download: "Ali_Khaled_CV.pdf" },
  { title: "See my projects", sub: "Live apps and source code", href: "/projects", icon: <FolderOpen size={22} /> },
];

const rise = (i: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as const },
});

export default function BioCard() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <div className="mx-auto w-full max-w-2xl space-y-5">
      {/* who */}
      <motion.section {...rise(0)} className={`${card} p-3 sm:flex sm:items-stretch sm:gap-6`}>
        <div className="m-3 grid size-24 place-items-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-500 sm:m-0 sm:size-auto sm:w-56 sm:shrink-0">
          <span className="text-3xl font-extrabold tracking-tight text-white sm:text-7xl">AK</span>
        </div>
        <div className="px-3 pb-4 pt-2 sm:px-0 sm:py-6 sm:pr-4">
          <h1 className="text-3xl font-extrabold tracking-tight">Ali Khaled</h1>
          <p className="mt-1 text-gray-600 dark:text-gray-400">Full-Stack Software Engineer</p>
          <div className="mt-4 -ml-2 flex gap-1">
            {socials.map(({ label, href, icon: Icon, external }) =>
              external ? (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className={iconLink}>
                  <Icon size={22} />
                </a>
              ) : (
                <Link key={label} href={href} aria-label={label} title={label} className={iconLink}>
                  <Icon size={22} />
                </Link>
              ),
            )}
          </div>
          <p className="mt-4 leading-relaxed text-gray-700 dark:text-gray-300">
            I build websites, web applications and large systems, from the first idea to the finished product
            running in production.
          </p>
        </div>
      </motion.section>

      {/* how to reach me */}
      <motion.section {...rise(1)} className={`${card} px-5 sm:px-7`}>
        <div className="flex items-center justify-between gap-4 border-b border-gray-200 dark:border-gray-800 py-6">
          <div className="min-w-0">
            <h2 className="text-xl font-bold">Email</h2>
            <a href={`mailto:${EMAIL}`} className="mt-1 block truncate text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
              {EMAIL}
            </a>
          </div>
          <button
            type="button"
            onClick={copy}
            aria-label={copied ? "Email copied" : "Copy email address"}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-gray-200 dark:border-gray-700 px-3.5 py-2 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:border-blue-500 transition"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>

        <ul>
          {rows.map((r) => {
            const inner = (
              <>
                <span className="grid size-14 shrink-0 place-items-center rounded-full bg-blue-600 text-white shadow-lg shadow-blue-500/25 transition group-hover:scale-105">
                  {r.icon}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-bold sm:text-xl">{r.title}</span>
                  <span className="block truncate text-sm text-gray-600 dark:text-gray-400">{r.sub}</span>
                </span>
                <ArrowUpRight size={20} className="shrink-0 text-gray-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
              </>
            );
            const cls = "group flex items-center gap-4 py-5";
            return (
              <li key={r.title} className="border-b border-gray-200 dark:border-gray-800 last:border-0">
                {r.external ? (
                  <a href={r.href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
                ) : r.download ? (
                  <a href={r.href} download={r.download} className={cls}>{inner}</a>
                ) : (
                  <Link href={r.href} className={cls}>{inner}</Link>
                )}
              </li>
            );
          })}
        </ul>
      </motion.section>

      <motion.p {...rise(2)} className="text-center text-sm text-gray-500 dark:text-gray-500">
        © {new Date().getFullYear()} Ali Khaled
      </motion.p>
    </div>
  );
}
