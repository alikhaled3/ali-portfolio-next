"use client";

import { ProcessStepper, type ProcessStep } from "@/components/ui/process-stepper-line-art";

/*
 * How Ali takes a feature or a product from idea to production. Five steps, because the stepper's
 * line drawings belong to the steps by position (call, design, prototype, build, launch).
 */
const STEPS: ProcessStep[] = [
  {
    title: "Understand",
    description: "I start with the problem, not the code: who uses it, what they need to get done, and what success looks like.",
  },
  {
    title: "Plan & design",
    description: "I map the user journey and design the data model, the API and the screens together, so every part fits from day one.",
  },
  {
    title: "Prototype",
    description: "The key flows become a working version early, so you can click through it and give feedback before anything is final.",
  },
  {
    title: "Build",
    description: "I build the real product across the whole stack: responsive, accessible, with typed code and every error handled.",
  },
  {
    title: "Test & ship",
    description: "I test every screen, deploy it, watch how it runs in production and keep improving it after launch.",
  },
];

/*
 * Colour for the stepper, scoped to this section: three flat colours that match the rest of the
 * site in both themes. Blue (the CV button) for progress, badges and titles; indigo for the line
 * drawings; the site's neutral greys for cards and labels. No gradients or glows.
 */
const COLORS = `
#process{--blue:#2563eb;--indigo:#4f46e5;--label:#64748b}
.dark #process{--blue:#3b82f6;--indigo:#a5b4fc;--label:#94a3b8}
#process .ps-root{--primary:var(--blue);--primary-foreground:#fff;--muted:#f1f5f9}
.dark #process .ps-root{--muted:#111827;--background:#0a0a0f}
#process h2 > span:first-child{color:var(--blue)}
#process .ps-ticks line.is-past{stroke:var(--blue)}
#process [aria-live]{border:1px solid rgb(148 163 184 / .2)}
#process article[aria-hidden="false"] > div:last-child{color:var(--indigo);background:color-mix(in srgb,var(--indigo) 7%,transparent);border:1px solid color-mix(in srgb,var(--indigo) 20%,transparent)}
#process article .ps-t{fill:var(--label)}
#process article .ps-text > span:first-child{background:var(--blue);color:#fff;box-shadow:none}
#process article .ps-text h3{color:var(--blue)}
`;

export default function Process() {
  return (
    <div id="process" className="[&_.sticky]:pt-20 md:[&_.sticky]:pt-16">
      <style>{COLORS}</style>
      <ProcessStepper heading="How I work," headingMuted="from the first question to the app in production" steps={STEPS} />
    </div>
  );
}
