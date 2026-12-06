import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SkillDocView } from "@/components/skills/skill-doc-view";
import { buildCanonicalUrl, generateBreadcrumbJsonLd } from "@/lib/seo";
import {
  getExampleDoc,
  getExampleDocs,
  getSkillManifest,
  SKILL_ROUTE,
} from "@/lib/skill";

export const dynamic = "force-static";
export const revalidate = false;
export const dynamicParams = false;

export function generateStaticParams() {
  return getExampleDocs().map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = getExampleDoc(slug);
  if (!doc) return {};
  const canonical = buildCanonicalUrl(`${SKILL_ROUTE}/examples/${slug}`);

  return {
    title: `${doc.title} - Quran Video Skill`,
    description: doc.summary.slice(0, 300),
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      title: `${doc.title} - Quran video production`,
      description: doc.summary.slice(0, 300),
    },
  };
}

export default async function ExamplePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = getExampleDoc(slug);
  if (!doc) notFound();

  const all = getExampleDocs();
  const index = all.findIndex((item) => item.slug === slug);
  const toLink = (position: number) => {
    const item = all[position];
    if (!item) return null;
    return {
      slug: item.slug,
      title: item.title,
      href: `${SKILL_ROUTE}/examples/${item.slug}`,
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
                url: buildCanonicalUrl(`${SKILL_ROUTE}/examples/${slug}`),
              },
            ])
          ),
        }}
      />
      <SkillDocView
        doc={doc}
        prev={toLink(index - 1)}
        next={toLink(index + 1)}
        sectionLabel="Example"
      />
    </>
  );
}
