import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import {
  duaCategoryDescription,
  getAbsorbedDuaCategories,
  getDuaCategoryById,
  visibleDuaCategories,
} from "@/lib/duas-data";
import { buildCanonicalUrl } from "@/lib/seo";
import { DuaCard, CategoryAudio } from "@/components/duas/dua-card";

interface Props {
  params: Promise<{ id: string }>;
}

// The root layout calls getLocale(), which opts the whole app into dynamic
// rendering; only force-static overrides it. Safe here: there is no locale
// switcher and no [locale] segment, so every request already renders in the
// default locale. Without this the page hits the DB on every request.
export const dynamic = "force-static";
export const revalidate = 86400;

export async function generateStaticParams() {
  // Merged categories have no page of their own; next.config.ts redirects
  // them to the category that absorbed them.
  return visibleDuaCategories.map((c) => ({ id: String(c.id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const cat = getDuaCategoryById(parseInt(id, 10));
  if (!cat) return {};
  return {
    title: cat.title,
    description: duaCategoryDescription(cat),
    alternates: { canonical: buildCanonicalUrl(`/duas/${cat.id}`) },
  };
}

export default async function DuaCategoryPage({ params }: Props) {
  const { id } = await params;
  const cat = getDuaCategoryById(parseInt(id, 10));
  if (!cat) notFound();

  const absorbed = getAbsorbedDuaCategories(cat.id);
  const total =
    cat.duas.length + absorbed.reduce((n, a) => n + a.duas.length, 0);

  return (
    <main className="mx-auto max-w-2xl px-4 py-8 pb-24 md:pb-12" dir="rtl">
      <Link
        href="/duas"
        className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-4"
      >
        <ChevronRight className="h-4 w-4 ml-1" />
        كل الأبواب
      </Link>

      <div className="mb-6 flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-1">
            {cat.title}
          </h1>
          <p className="text-sm text-muted-foreground">
            {total} {total === 1 ? "ذكر" : "أذكار"}
          </p>
        </div>
        {cat.audioUrl && <CategoryAudio url={cat.audioUrl} title={cat.title} />}
      </div>

      <div className="space-y-4">
        {cat.duas.map((dua, i) => (
          <DuaCard key={dua.id} categoryId={cat.id} dua={dua} index={i} />
        ))}
      </div>

      {/* Categories folded into this one. Each keeps its own heading and a
          stable anchor, so the redirect from its old URL lands on the right
          part of the page. */}
      {absorbed.map((group) => (
        <section key={group.id} id={`dua-${group.id}`} className="mt-10 scroll-mt-20">
          <h2 className="text-xl font-bold tracking-tight mb-1">
            {group.title}
          </h2>
          <p className="text-sm text-muted-foreground mb-4">
            {group.duas.length} {group.duas.length === 1 ? "ذكر" : "أذكار"}
          </p>
          <div className="space-y-4">
            {group.duas.map((dua, i) => (
              <DuaCard
                key={dua.id}
                categoryId={group.id}
                dua={dua}
                index={i}
              />
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
