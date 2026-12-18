import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import Navbar from "@/components/navbar";
import Intro from "@/components/intro";
import Footer from "@/components/footer";
import { introBootScript } from "@/lib/intro";
import SiteChrome from "@/components/site-chrome";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ali Khaled | Full-Stack Software Engineer",
  description: "Full-stack software engineer with three years of experience building fast, attractive web applications with React, Next.js and Node.js. Open to remote roles.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* decides before the first paint whether the first-visit intro plays (see src/lib/intro.ts) */}
        <script dangerouslySetInnerHTML={{ __html: introBootScript }} />
      </head>
      <body className={inter.className}>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <SiteChrome><Navbar /></SiteChrome>
        <Intro />
        {children}
        <SiteChrome><Footer /></SiteChrome>
      </ThemeProvider>

      </body>
    </html>
  );
}
