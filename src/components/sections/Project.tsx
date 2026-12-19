"use client";
import { asset } from "@/lib/asset";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { ArrowRight, ExternalLink, Github, Download } from "lucide-react";
import GlassFolder, { type ArtPreset, type FolderFile } from "@/components/ui/glass-folder-cards";

type Project = {
  label: string; // short: it sits on the folder's glass
  stack: string;
  desc: string;
  art: ArtPreset;
  seed: number;
  image?: string;
  live?: string;
  github?: string;
  download?: string;
};

const projects: Project[] = [
  {
    label: "Deskmate",
    stack: "Next.js · Supabase · Vercel",
    desc: "AI employees that answer customers on a business's own WhatsApp number in Arabic and English, with a shared live inbox, a knowledge base, QR pairing and one-click handover to staff. Built end to end, alone.",
    art: "aurora",
    seed: 3,
    image: asset("/projects-images/deskmate.png"),
    live: "https://askdeskmate.online/",
  },
  {
    label: "PlaySync",
    stack: "React · Node.js · Electron",
    desc: "My own SaaS for PlayStation lounges: live sessions, bookings, cashier and shifts, staff roles and reports, with offline sync and a self-updating Windows app.",
    art: "ember",
    seed: 11,
    image: asset("/projects-images/playsync.png"),
    download: "https://github.com/alikhaled3/playsync-desktop-releases/releases/latest",
    github: "https://github.com/alikhaled3/playsync-desktop-releases",
  },
  {
    label: "Codra",
    stack: "Co-founder · Next.js",
    desc: "The studio I co-founded: websites, stores, booking systems and dashboards for clients in Egypt and the GCC, in Arabic and English.",
    art: "dusk",
    seed: 5,
    image: asset("/projects-images/codra.png"),
    live: "https://codra.online/",
  },
  {
    label: "Service Hub Health",
    stack: "Next.js · Node.js",
    desc: "Patients book discounted MRI, CT, ultrasound and lab tests, with secure APIs for bookings and service listings.",
    art: "glacier",
    seed: 7,
    image: asset("/projects-images/service-hub.health.png"),
    live: "https://service-hub.health/",
    github: "https://github.com/alikhaled3",
  },
  {
    label: "Santino Hotel",
    stack: "Next.js · Node.js",
    desc: "Hotel booking engine with live room availability, end-to-end booking, confirmation emails and a staff dashboard.",
    art: "verdant",
    seed: 9,
    image: asset("/projects-images/santino.jpg"),
    live: "https://thesantinohotel.com/",
  },
  {
    label: "FreshCart",
    stack: "React",
    desc: "E-commerce storefront with product search, categories, a cart and checkout on a REST API.",
    art: "aurora",
    seed: 21,
    image: asset("/projects-images/freshcart..png"),
    live: "https://alikhaled3.github.io/freshcart-v1/",
    github: "https://github.com/alikhaled3/freshcart-v1",
  },
];

// the three shown on the home page, in this order; the rest are on /projects
const HOME = ["Deskmate", "PlaySync", "Santino Hotel"];
const homeProjects = HOME.map((l) => projects.find((p) => p.label === l)!);

// what fans out of the folder when it opens: the screenshot first, then the links
function filesOf(p: Project): FolderFile[] {
  const files: FolderFile[] = [];
  if (p.github) files.push({ name: "Source code", meta: "GitHub", href: p.github });
  if (p.download) files.push({ name: "Windows app", meta: "Download", href: p.download, image: p.image, art: p.image ? undefined : p.art });
  if (p.live) files.push({ name: "Live site", meta: new URL(p.live).hostname, href: p.live, image: p.image, art: p.image ? undefined : p.art });
  return files;
}

const linkClass =
  "inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline";

export default function Projects() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const tone = mounted && resolvedTheme === "light" ? "light" : "dark";

  return (
    <section id="projects" className="py-16 px-4 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-3">
          Featured <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">Projects</span>
        </h2>
        <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base max-w-lg mx-auto">
          Products I built and shipped. Open a folder to see the work.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-10 gap-y-10 md:gap-y-14 justify-items-center mb-14 md:[&>*:nth-child(3)]:col-span-2 xl:[&>*:nth-child(3)]:col-span-1">
        {homeProjects.map((p, i) => (
          <article key={p.label} className="w-[320px] max-w-full">
            <GlassFolder
              label={p.label}
              meta={p.stack}
              tone={tone}
              art={p.art}
              seed={p.seed}
              files={filesOf(p)}
              action="none"
              width={320}
              appearDelay={(i % 3) * 140}
            />
            <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{p.desc}</p>
            <div className="mt-3 flex flex-wrap gap-4">
              {p.live && (
                <a href={p.live} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Live site <ExternalLink size={13} />
                </a>
              )}
              {p.download && (
                <a href={p.download} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Download for Windows <Download size={13} />
                </a>
              )}
              {p.github && (
                <a href={p.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  GitHub <Github size={13} />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="text-center">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition shadow-lg shadow-blue-500/20"
        >
          <span>View All Real Projects</span>
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
