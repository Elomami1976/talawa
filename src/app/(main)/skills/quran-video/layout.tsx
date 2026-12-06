import type { Metadata } from "next";
import { buildCanonicalUrl } from "@/lib/seo";
import { getSkillManifest } from "@/lib/skill";

const manifest = getSkillManifest();

export const metadata: Metadata = {
  // Kept short: the root layout appends "| <site name>" to every title.
  title: "Telawa Universal Quran Video Skill - Quran Video Standards for AI",
  description:
    "Create exceptionally professional Quran videos using your preferred AI model. Telawa provides comprehensive production guidelines covering Quranic integrity, cinematic art direction, Arabic typography, motion graphics, audio synchronization, and rigorous quality assurance. Free, model-agnostic, no API key.",
  keywords: [
    "Quran video",
    "Quran video production",
    "AI Quran video",
    "Quran video skill",
    "Arabic typography video",
    "Uthmani script rendering",
    "Quran video standards",
    "Quran Shorts",
    "Quran Reels",
    "Quranic integrity",
    "AI video production guidelines",
  ],
  alternates: { canonical: buildCanonicalUrl("/skills/quran-video") },
  openGraph: {
    type: "article",
    url: buildCanonicalUrl("/skills/quran-video"),
    title: "Telawa Universal Quran Video Skill",
    description:
      "Professional Quran video production standards for every AI model. Quranic integrity, Arabic typography, cinematography, audio synchronization and quality assurance - free and provider-neutral.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Telawa Universal Quran Video Skill",
    description:
      "Professional Quran video production standards for every AI model. Free, model-agnostic, no API key.",
  },
  other: {
    "skill-version": manifest.version,
  },
};

export default function SkillLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
