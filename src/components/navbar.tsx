"use client";
import { asset } from "@/lib/asset";

import { useTheme } from "next-themes";
import { Moon, Sun, Menu, X, Download } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

// jump links into the home page; "/#…" also works from the other pages
const navLinks = [
  { name: "Projects", href: "/#projects" },
  { name: "Process", href: "/#process" },
  { name: "Skills", href: "/#skills" },
  { name: "Experience", href: "/#experience" },
  { name: "Contact", href: "/#contact" },
];

const round =
  "grid size-9 place-items-center rounded-full text-gray-700 dark:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10 transition";

/** A floating, frosted pill: the name on the left, the sections in the middle, theme and CV on the right. */
export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  const themeButton = (
    <button onClick={() => setTheme(theme === "light" ? "dark" : "light")} aria-label="Toggle theme" className={round}>
      {mounted ? (theme === "light" ? <Moon size={17} /> : <Sun size={17} />) : null}
    </button>
  );

  return (
    <nav className="fixed inset-x-0 top-4 z-50 px-4">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center justify-between gap-2 rounded-full border border-black/10 dark:border-white/10 bg-white/70 dark:bg-gray-900/55 backdrop-blur-xl shadow-lg shadow-black/5 dark:shadow-black/30 py-2 pl-5 pr-2">
          <Link href="/" className="shrink-0">
            <span
              data-intro-target
              className="font-bold text-xl tracking-tight bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent"
            >
              Ali
            </span>
          </Link>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full px-3.5 py-2 text-[15px] font-semibold text-gray-700 dark:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10 transition"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-1">
            {themeButton}
            <a
              href={asset("/Ali_Khaled_CV.pdf")}
              download="Ali_Khaled_CV.pdf"
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 hover:bg-blue-700 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-blue-500/25 transition"
            >
              <Download size={15} /> CV
            </a>
          </div>

          {/* Mobile */}
          <div className="flex items-center gap-1 md:hidden">
            {themeButton}
            <button onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open} className={round}>
              {open ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden mt-2 rounded-3xl border border-black/10 dark:border-white/10 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl shadow-lg p-2 flex flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-base font-semibold text-gray-800 dark:text-gray-100 hover:bg-black/5 dark:hover:bg-white/10 transition"
              >
                {link.name}
              </Link>
            ))}
            <a
              href={asset("/Ali_Khaled_CV.pdf")}
              download="Ali_Khaled_CV.pdf"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 hover:bg-blue-700 py-3 text-base font-semibold text-white transition"
            >
              <Download size={18} /> Download CV
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
