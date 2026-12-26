import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { RECITER_PROFILES, getReciterBySlug } from "@/lib/reciters-data";
import { DEFAULT_RECITERS, POPULAR_SURAHS } from "@/lib/constants";
import { prisma } from "@/lib/prisma";
import { buildCanonicalUrl, generateBreadcrumbJsonLd } from "@/lib/seo";
import { plainArabicName } from "@/lib/utils";
import {
  ReciterPlayer,
  type PlayerSurah,
} from "@/components/reciters/reciter-player";

/**
 * Fully static reciter profile pages. The surah list is read from the
 * database at build time, not at request time, so the page stays prerendered.
 */

/** Continuous full-surah recordings for this reciter, if any exist. */
function fullSurahBase(identifier: string): string | undefined {
  return DEFAULT_RECITERS.find((r) => r.identifier === identifier)
    ?.fullSurahBaseUrl;
}

async function getPlayerSurahs(): Promise<PlayerSurah[]> {
  const rows = await prisma.surah.findMany({
    select: { id: true, nameEn: true, nameAr: true },
    orderBy: { id: "asc" },
  });
  // nameAr carries decorative prefixes in the source data; strip them so the
  // picker shows the bare surah name.
  return rows.map((r) => ({
    id: r.id,
    nameEn: r.nameEn,
    nameAr: plainArabicName(r.nameAr),
  }));
}

export const dynamic = "force-static";
export const dynamicParams = false;
export const revalidate = false;

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return RECITER_PROFILES.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const reciter = getReciterBySlug(slug);
  if (!reciter) {
    return { title: "Reciter not found" };
  }

  // Search intent for a reciter's name is overwhelmingly "let me hear them",
  // not "let me read a CV". The title leads with the recitation and keeps the
  // Arabic name out of it so the useful words survive Google's ~60 char cut.
  const title = `${reciter.nameEn} - Listen to the Full Quran Recitation`;
  const description = `Listen to ${reciter.nameEn} (${reciter.nameAr}) recite all 114 surahs of the Holy Quran, free and with no sign-up. ${reciter.taglineEn}`;
  const url = buildCanonicalUrl(`/reciters/${reciter.slug}`);

  return {
    title,
    description,
    keywords: [
      reciter.nameEn,
      reciter.nameAr,
      "Quran reciter",
      "Holy Quran",
      "Islamic recitation",
      reciter.countryEn,
      "Murattal",
      "Tilawah",
    ],
    alternates: { canonical: url },
    openGraph: {
      type: "profile",
      url,
      title,
      description,
      locale: "en_US",
      alternateLocale: ["ar_SA"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

function jsonLd(reciter: ReturnType<typeof getReciterBySlug>) {
  if (!reciter) return null;

  // `bornEn` reads like "Born 1980, Riyadh" - pull the year and the place out
  // so Google gets real birthDate/birthPlace properties instead of prose.
  const year = reciter.bornEn.match(/\b(\d{4})\b/)?.[1];
  const place = reciter.bornEn.split(",").slice(1).join(",").trim();

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: reciter.nameEn,
    alternateName: reciter.nameAr,
    nationality: reciter.countryEn,
    jobTitle: "Quran Reciter",
    description: reciter.taglineEn,
    url: buildCanonicalUrl(`/reciters/${reciter.slug}`),
    ...(year ? { birthDate: year } : {}),
    ...(place
      ? { birthPlace: { "@type": "Place", name: place } }
      : {}),
    knowsAbout: [
      "Quran recitation",
      "Tajweed",
      reciter.styleEn,
      "Islamic studies",
    ],
    // The bio paragraphs are the substance of the page; exposing them as the
    // main entity helps Google understand this is an authored profile rather
    // than a thin directory stub.
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": buildCanonicalUrl(`/reciters/${reciter.slug}`),
    },
  };
}

export default async function ReciterPage({ params }: Params) {
  const { slug } = await params;
  const reciter = getReciterBySlug(slug);
  if (!reciter) notFound();

  const audioBase = fullSurahBase(reciter.identifier);
  const playerSurahs = audioBase ? await getPlayerSurahs() : [];

  const ld = jsonLd(reciter);
  const breadcrumbLd = generateBreadcrumbJsonLd([
    { name: "Home", url: buildCanonicalUrl("/") },
    { name: "Reciters", url: buildCanonicalUrl("/reciters") },
    { name: reciter.nameEn, url: buildCanonicalUrl(`/reciters/${reciter.slug}`) },
  ]);

  return (
    <div className="container mx-auto max-w-6xl px-4 py-10 md:py-14">
      {ld && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
        <Link
          href="/reciters"
          className="text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          ← All reciters
        </Link>
        <Link
          href="/quran"
          className="text-sm text-primary hover:underline"
        >
          Listen to the Quran
          <ArrowRight className="h-4 w-4 ms-1 inline" aria-hidden="true" />
        </Link>
      </div>

      {/* Two columns: English (left, LTR) | Arabic (right, RTL) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
        {/* English column - left */}
        <article
          dir="ltr"
          lang="en"
          className="order-2 md:order-1 rounded-2xl border bg-card p-6 md:p-8 shadow-sm"
        >
          <header className="mb-6">
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
              Quran Reciter
            </p>
            <h1 className="text-3xl md:text-4xl font-bold text-primary leading-tight">
              {reciter.nameEn}
            </h1>
            <p className="text-sm text-muted-foreground mt-2">
              {reciter.bornEn} · {reciter.countryEn} · {reciter.styleEn}
            </p>
          </header>

          <p className="text-base md:text-lg leading-relaxed text-foreground/90 mb-5 font-medium">
            {reciter.taglineEn}
          </p>

          <div className="space-y-4 text-[15px] leading-relaxed text-foreground/85">
            {reciter.bioEn.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </article>

        {/* Arabic column - right */}
        <article
          dir="rtl"
          lang="ar"
          className="order-1 md:order-2 rounded-2xl border bg-card p-6 md:p-8 shadow-sm font-arabic-ui"
        >
          <header className="mb-6">
            <p className="text-xs tracking-widest text-muted-foreground mb-2">
              قارئ القرآن الكريم
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-primary leading-tight">
              {reciter.nameAr}
            </h2>
            <p className="text-sm text-muted-foreground mt-2">
              {reciter.bornAr} · {reciter.countryAr} · {reciter.styleAr}
            </p>
          </header>

          <p className="text-base md:text-lg leading-loose text-foreground/90 mb-5 font-medium">
            {reciter.taglineAr}
          </p>

          <div className="space-y-4 text-[16px] leading-loose text-foreground/85">
            {reciter.bioAr.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </article>
      </div>

      {/* Listen - the reason most people searched this name in the first
          place. The audio is on this page; the surah links below stay as
          internal links for readers who want the text alongside. */}
      {audioBase && (
        <div className="mt-10">
          <ReciterPlayer
            reciterName={reciter.nameEn}
            baseUrl={audioBase}
            surahs={playerSurahs}
          />
        </div>
      )}

      <section className="mt-6 rounded-2xl border bg-card p-6 md:p-8 shadow-sm">
        <h2 className="text-xl md:text-2xl font-bold mb-2">
          Read along with {reciter.nameEn}
        </h2>
        <p className="text-sm text-muted-foreground mb-6">
          Open any surah to follow the Arabic text, transliteration and
          translation while {reciter.nameEn} recites.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 mb-6">
          {POPULAR_SURAHS.map((s) => (
            <Link
              key={s.id}
              href={`/surah/${s.id}`}
              className="rounded-lg border px-3 py-2 text-sm hover:border-primary hover:text-primary transition-colors flex items-center justify-between gap-2"
            >
              <span>Surah {s.nameEn}</span>
              <span className="font-arabic-ui text-muted-foreground" dir="rtl" lang="ar">
                {s.nameAr}
              </span>
            </Link>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/quran"
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Browse all 114 surahs
            <ArrowRight className="h-4 w-4 ms-1 inline" aria-hidden="true" />
          </Link>
          <Link
            href="/reciters"
            className="rounded-lg border px-4 py-2 text-sm font-medium hover:border-primary hover:text-primary transition-colors"
          >
            Compare other reciters
          </Link>
        </div>
      </section>
    </div>
  );
}
