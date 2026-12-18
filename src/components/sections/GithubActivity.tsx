"use client";

import { useEffect, useState } from "react";
import ContributionSkyline, { type ContributionDay } from "@/components/ui/contribution-skyline";

const USER = "alikhaled3";
// Personal account plus the account used for client work; their days are added together.
const ACCOUNTS = [USER, "Aly-Khaaled"];
// Public contribution counts for the last year, read from GitHub's profile graph.
const api = (user: string) => `https://github-contributions-api.jogruber.de/v4/${user}?y=last`;

async function load(user: string): Promise<ContributionDay[]> {
  const r = await fetch(api(user));
  if (!r.ok) throw new Error(String(r.status));
  const d: { contributions?: ContributionDay[] } = await r.json();
  if (!Array.isArray(d.contributions)) throw new Error("no data");
  return d.contributions.map(({ date, count }) => ({ date, count }));
}

// The site's blue → indigo, lightest activity → heaviest.
const PALETTE = {
  light: ["#c7d2fe", "#818cf8", "#4f46e5", "#312e81"],
  dark: ["#1e2a5e", "#2f45b5", "#4f6bf0", "#9fb0ff"],
};

export default function GithubActivity() {
  const [days, setDays] = useState<ContributionDay[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let live = true;
    // one account failing still shows the other; the chart sums repeated dates
    Promise.allSettled(ACCOUNTS.map(load)).then((results) => {
      if (!live) return;
      const all = results.flatMap((r) => (r.status === "fulfilled" ? r.value : []));
      if (all.length) setDays(all);
      else setFailed(true);
    });
    return () => {
      live = false;
    };
  }, []);

  // without real data there is nothing honest to show, so the section steps aside
  if (failed) return null;

  return (
    <section id="github" aria-label="GitHub activity" className="py-20 px-4 max-w-5xl mx-auto">
      {days ? (
        <ContributionSkyline data={days} palette={PALETTE} />
      ) : (
        <div className="h-[420px] w-full animate-pulse rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-100/60 dark:bg-gray-900/40" aria-label="Loading GitHub activity" />
      )}
    </section>
  );
}
