import type { Metadata } from "next";
import BioCard from "@/components/bio-card";

export const metadata: Metadata = {
  title: "Ali Khaled | Links",
  description: "Full-stack software engineer. Email, WhatsApp, CV, projects and profiles in one place.",
};

export default function BioPage() {
  return (
    <main className="min-h-screen px-4 py-12 sm:py-20">
      <BioCard />
    </main>
  );
}
