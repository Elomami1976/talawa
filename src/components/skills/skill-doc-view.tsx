import Link from "next/link";
import { ArrowLeft, ArrowRight, Download, FileText } from "lucide-react";

import { CopyButton } from "@/components/skills/copy-button";
import { APP_URL, buildCanonicalUrl } from "@/lib/seo";
import { linkSkillDocuments, renderMarkdown } from "@/lib/markdown";
import { SKILL_ROUTE, skillFileUrl, type SkillDoc } from "@/lib/skill";
import { getSkillManifest } from "@/lib/skill";

export function SkillDocView({
  doc,
  prev,
  next,
  sectionLabel,
}: {
  doc: SkillDoc;
  prev?: { slug: string; title: string; href: string } | null;
  next?: { slug: string; title: string; href: string } | null;
  sectionLabel: string;
}) {
  const manifest = getSkillManifest();
  // The H1 and the standfirst block-quote are rendered from the page header,
  // so strip them from the body to avoid showing them twice.
  const body = doc.source
    .replace(/^#\s+.*$/m, "")
    .replace(/^>\s?.*(\n>\s?.*)*$/m, "")
    .trim();
  const { html, headings } = renderMarkdown(body);
  const linkedHtml = linkSkillDocuments(html, SKILL_ROUTE);
  const rawUrl = skillFileUrl(doc.file);
  const docRoute = `${SKILL_ROUTE}/${doc.kind === "example" ? "examples" : "references"}/${doc.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: doc.title,
    name: doc.title,
    abstract: doc.summary,
    description: doc.summary,
    url: buildCanonicalUrl(docRoute),
    inLanguage: "en",
    version: manifest.version,
    datePublished: manifest.published,
    dateModified: manifest.updated,
    isAccessibleForFree: true,
    encoding: {
      "@type": "MediaObject",
      encodingFormat: "text/markdown",
      contentUrl: `${APP_URL}${rawUrl}`,
    },
    author: { "@type": "Organization", name: manifest.author, url: APP_URL },
    publisher: { "@type": "Organization", name: manifest.author, url: APP_URL },
    isPartOf: {
      "@type": "TechArticle",
      name: manifest.name,
      url: buildCanonicalUrl(SKILL_ROUTE),
    },
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 pb-24 md:pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-muted-foreground">
        <Link href={SKILL_ROUTE} className="hover:text-foreground">
          {manifest.name}
        </Link>
        <span className="mx-1.5">/</span>
        <span>{sectionLabel}</span>
      </nav>

      <header className="mb-8 border-b pb-6">
        <h1 className="mb-3 text-3xl font-bold tracking-tight">{doc.title}</h1>
        {doc.summary && (
          <p className="leading-relaxed text-muted-foreground">{doc.summary}</p>
        )}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <CopyButton
            fetchUrl={rawUrl}
            label="Copy this document"
            copiedLabel="Copied"
          />
          <a
            href={rawUrl}
            className="inline-flex items-center gap-1.5 rounded-md bg-muted px-3 py-1.5 text-xs font-medium hover:bg-accent"
          >
            <FileText className="h-3.5 w-3.5" />
            View raw Markdown
          </a>
          <a
            href={rawUrl}
            download
            className="inline-flex items-center gap-1.5 rounded-md bg-muted px-3 py-1.5 text-xs font-medium hover:bg-accent"
          >
            <Download className="h-3.5 w-3.5" />
            Download
          </a>
          <span className="text-xs text-muted-foreground">
            <code className="font-mono">{doc.file}</code> · v{manifest.version}
          </span>
        </div>
      </header>

      {headings.length > 3 && (
        <aside className="mb-8 rounded-lg border bg-muted/40 px-4 py-3">
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            On this page
          </h2>
          <ul className="space-y-1 text-sm">
            {headings
              .filter((heading) => heading.level === 2)
              .map((heading) => (
                <li key={heading.id}>
                  <a
                    href={`#${heading.id}`}
                    className="text-foreground/80 hover:text-primary"
                  >
                    {heading.text}
                  </a>
                </li>
              ))}
          </ul>
        </aside>
      )}

      <article dangerouslySetInnerHTML={{ __html: linkedHtml }} />

      <nav className="mt-12 grid gap-3 border-t pt-6 sm:grid-cols-2">
        {prev ? (
          <Link
            href={prev.href}
            className="group rounded-lg border px-4 py-3 transition-colors hover:border-primary/50 hover:bg-muted/50"
          >
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <ArrowLeft className="h-3 w-3" />
              Previous
            </span>
            <span className="mt-1 block text-sm font-medium">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={next.href}
            className="group rounded-lg border px-4 py-3 text-right transition-colors hover:border-primary/50 hover:bg-muted/50 sm:text-right"
          >
            <span className="flex items-center justify-end gap-1.5 text-xs text-muted-foreground">
              Next
              <ArrowRight className="h-3 w-3" />
            </span>
            <span className="mt-1 block text-sm font-medium">{next.title}</span>
          </Link>
        ) : (
          <span />
        )}
      </nav>

      <p className="mt-8 text-xs text-muted-foreground">
        Part of the{" "}
        <Link href={SKILL_ROUTE} className="text-primary underline">
          {manifest.name}
        </Link>
        , version {manifest.version}, updated {manifest.updated}. Maintained by{" "}
        {manifest.author}. {manifest.license}
      </p>
    </div>
  );
}
