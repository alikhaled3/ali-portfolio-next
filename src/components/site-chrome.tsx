"use client";

import { usePathname } from "next/navigation";

/** The navbar and footer, everywhere except the standalone link-in-bio page. */
export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  if (path === "/bio" || path?.startsWith("/bio/")) return null;
  return <>{children}</>;
}
