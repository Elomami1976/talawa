import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SkillDocView } from "@/components/skills/skill-doc-view";
import { buildCanonicalUrl, generateBreadcrumbJsonLd } from "@/lib/seo";
import {
  getReferenceDoc,
  getReferenceDocs,
  getSkillManifest,
  SKILL_ROUTE,
} from "@/lib/skill";

export const dynamic = "force-static";
export const revalidate = false;
export const dynamicParams = false;

export function generateStaticParams() {
  return getReferenceDocs().map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = getReferenceDoc(slug);
  if (!doc) return {};
  const canonical = buildCanonicalUrl(`${SKILL_ROUTE}/references/${slug}`);

  return {
    title: `${doc.title} - Quran Video Skill`,
    description: doc.summary.slice(0, 300),
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      title: `${doc.title} - Quran video production standards`,
      description: doc.summary.slice(0, 300),
    },
  };
}

export default async function ReferencePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = getReferenceDoc(slug);
  if (!doc) notFound();

  const all = getReferenceDocs();
  const index = all.findIndex((item) => item.slug === slug);
  const toLink = (position: number) => {
    const item = all[position];
    if (!item) return null;
    return {
      slug: item.slug,
      title: item.title,
      href: `${SKILL_ROUTE}/references/${item.slug}`,
    };
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateBreadcrumbJsonLd([
              { name: "Home", url: buildCanonicalUrl("/") },
              {
                name: getSkillManifest().name,
                url: buildCanonicalUrl(SKILL_ROUTE),
              },
              {
                name: doc.title,
                url: buildCanonicalUrl(`${SKILL_ROUTE}/references/${slug}`),
              },
            ])
          ),
        }}
      />
      <SkillDocView
        doc={doc}
        prev={toLink(index - 1)}
        next={toLink(index + 1)}
        sectionLabel="Reference"
      />
    </>
  );
}
