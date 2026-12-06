import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  Clapperboard,
  Download,
  FileCode2,
  FileText,
  Film,
  Gauge,
  Link2,
  ListChecks,
  Package,
  ShieldCheck,
  Type,
  Volume2,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { CopyButton } from "@/components/skills/copy-button";
import { renderMarkdown } from "@/lib/markdown";
import { APP_URL, buildCanonicalUrl, generateBreadcrumbJsonLd } from "@/lib/seo";
import {
  getChangelogDoc,
  getExampleDocs,
  getReferenceGroups,
  getSkillManifest,
  getSkillStats,
  SKILL_ROUTE,
  skillFileUrl,
} from "@/lib/skill";

export const dynamic = "force-static";
export const revalidate = false;

const GROUP_ICONS: Record<string, typeof ShieldCheck> = {
  integrity: ShieldCheck,
  direction: Clapperboard,
  text: Type,
  sound: Volume2,
  delivery: Film,
  process: ListChecks,
};

const COMPATIBLE_MODELS = [
  "ChatGPT",
  "OpenAI Codex",
  "Claude",
  "Claude Code",
  "Google Gemini",
  "Grok",
  "DeepSeek",
  "Qwen",
  "Llama",
  "Mistral",
  "Open-weight models",
  "Local models",
];

const ENVIRONMENTS = [
  {
    title: "Agents with filesystem and terminal access",
    body: "Run the full twenty-one step workflow: verify the text, render, inspect frames, measure contrast and loudness, export and report.",
  },
  {
    title: "Models that can browse the web",
    body: "Fetch the Skill and the verse text directly, then produce a complete production brief with verified content.",
  },
  {
    title: "Models that read uploaded files",
    body: "Upload the complete Skill as one Markdown or plain-text file; no references need fetching.",
  },
  {
    title: "Plain-text-only models",
    body: "Paste the Skill. The model plans the production and marks every value that needs verification instead of inventing it.",
  },
  {
    title: "Models with video generation tools",
    body: "Use the Skill's asset-inspection rules: generated imagery must be checked, and Quranic text must never be drawn by an image model.",
  },
  {
    title: "Models that write code but cannot render",
    body: "Produce runnable FFmpeg, Remotion or Blender code with the layout, timing and type specification filled in.",
  },
];

const METHODS = [
  {
    id: "A",
    title: "Copy and paste",
    body: "Copy the complete Skill and paste it into your model before your request. Works with every chat interface.",
    action: "copy-complete",
  },
  {
    id: "B",
    title: "Upload a file",
    body: "Download the complete Markdown or plain-text edition and attach it to your conversation.",
    action: "download-complete",
  },
  {
    id: "C",
    title: "Direct URL",
    body: "Give the model the raw file URL. Only works with models that can retrieve web content.",
    action: "copy-url",
  },
  {
    id: "D",
    title: "Agent installation",
    body: "Download the ZIP and place the quran-video folder in your agent's skill or instruction directory. Installation paths differ between platforms - check your agent's documentation.",
    action: "download-zip",
  },
  {
    id: "E",
    title: "Local models",
    body: "Load SKILL.md as a system prompt or context document. With a small context window, keep the primary Skill loaded and add individual reference documents only as the current step needs them.",
    action: "download-primary",
  },
] as const;

export default function QuranVideoSkillPage() {
  const manifest = getSkillManifest();
  const stats = getSkillStats();
  const groups = getReferenceGroups();
  const examples = getExampleDocs();
  const changelog = renderMarkdown(
    getChangelogDoc().source.replace(/^#\s+.*$/m, "").trim()
  );

  const completeMdUrl = skillFileUrl(manifest.downloads.completeMarkdown);
  const completeAbsoluteUrl = `${APP_URL}${completeMdUrl}`;

  const downloads = [
    {
      icon: FileText,
      title: "Primary Skill (Markdown)",
      file: manifest.downloads.primaryMarkdown,
      note: "The essential rules plus the reference index. Start here.",
    },
    {
      icon: FileText,
      title: "Primary Skill (plain text)",
      file: manifest.downloads.primaryText,
      note: "Same content, no Markdown syntax.",
    },
    {
      icon: BookOpenCheck,
      title: "Complete Skill (Markdown)",
      file: manifest.downloads.completeMarkdown,
      note: `Everything in one self-contained file - all ${stats.references} references and the examples.`,
    },
    {
      icon: BookOpenCheck,
      title: "Complete Skill (plain text)",
      file: manifest.downloads.completeText,
      note: "The self-contained edition as plain text.",
    },
    {
      icon: Package,
      title: "Full package (ZIP)",
      file: manifest.downloads.archive,
      note: "Every document, the consolidated editions, metadata and a README.",
    },
    {
      icon: FileCode2,
      title: "metadata.json",
      file: manifest.downloads.metadata,
      note: "Machine-readable description: version, structure, file hashes.",
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: manifest.name,
    name: manifest.name,
    alternativeHeadline: manifest.subtitle,
    description:
      "Model-agnostic instructions, production rules and quality-assurance criteria for producing professional Quran videos with any AI model or agent.",
    url: buildCanonicalUrl(SKILL_ROUTE),
    inLanguage: "en",
    version: manifest.version,
    datePublished: manifest.published,
    dateModified: manifest.updated,
    license: `${APP_URL}${SKILL_ROUTE}#usage-terms`,
    isAccessibleForFree: true,
    author: { "@type": "Organization", name: manifest.author, url: APP_URL },
    publisher: { "@type": "Organization", name: manifest.author, url: APP_URL },
    about: [
      { "@type": "Thing", name: "Quran video production" },
      { "@type": "Thing", name: "Arabic typography" },
      { "@type": "Thing", name: "AI video production standards" },
    ],
    hasPart: groups.flatMap((group) =>
      group.items.map((doc) => ({
        "@type": "TechArticle",
        name: doc.title,
        url: buildCanonicalUrl(`${SKILL_ROUTE}/references/${doc.slug}`),
        abstract: doc.summary,
      }))
    ),
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 pb-24 md:pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateBreadcrumbJsonLd([
              { name: "Home", url: buildCanonicalUrl("/") },
              { name: manifest.name, url: buildCanonicalUrl(SKILL_ROUTE) },
            ])
          ),
        }}
      />

      {/* Header */}
      <header className="mb-10 text-center">
        <div className="mb-3 inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
          <Clapperboard className="h-7 w-7 text-primary" />
        </div>
        <h1 className="mb-3 text-3xl font-bold tracking-tight sm:text-4xl">
          {manifest.name}
        </h1>
        <p className="mx-auto max-w-2xl text-base font-medium text-foreground/90">
          {manifest.subtitle}
        </p>
        <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-muted-foreground">
          Create exceptionally professional Quran videos using your preferred AI
          model. Telawa provides comprehensive production guidelines covering
          Quranic integrity, cinematic art direction, Arabic typography, motion
          graphics, audio synchronization, and rigorous quality assurance.
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <Badge variant="secondary">Version {manifest.version}</Badge>
          <Badge variant="secondary">Free &amp; open</Badge>
          <Badge variant="secondary">No API key</Badge>
          <Badge variant="secondary">Any AI model</Badge>
          <Badge variant="secondary">
            {stats.documents} documents · ~
            {Math.round(stats.words / 1000)}k words
          </Badge>
        </div>
      </header>

      {/* Quick actions */}
      <Card className="mb-12 border-primary/40">
        <CardContent className="p-5">
          <h2 className="mb-1 font-semibold">Get the Skill</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            One self-contained file. Paste it, upload it, or give your model the
            URL.
          </p>
          <div className="flex flex-wrap gap-2">
            <CopyButton
              fetchUrl={completeMdUrl}
              label="Copy complete Skill"
              copiedLabel="Skill copied"
              variant="solid"
              className="px-4 py-2 text-sm"
            />
            <CopyButton
              value={completeAbsoluteUrl}
              label="Copy direct URL"
              copiedLabel="URL copied"
              className="px-4 py-2 text-sm"
            />
            <a
              href={skillFileUrl(manifest.downloads.archive)}
              download
              className="inline-flex items-center gap-1.5 rounded-md bg-muted px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
            >
              <Download className="h-4 w-4" />
              Download ZIP
            </a>
          </div>
          <div className="mt-4 flex items-start gap-2 rounded-lg bg-muted px-3 py-2.5 font-mono text-xs">
            <Link2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
            <span className="break-all">{completeAbsoluteUrl}</span>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Published {manifest.published} · last updated {manifest.updated} ·
            maintained by {manifest.author}
          </p>
        </CardContent>
      </Card>

      {/* What it is */}
      <section className="mb-12">
        <h2 className="mb-4 text-xl font-bold">What this is</h2>
        <div className="space-y-4 leading-relaxed text-foreground/90">
          <p>
            The Telawa Universal Quran Video Skill is a set of instructions, not
            software. It tells an AI model or agent how a professional Quran
            video is produced: what must be verified before anything is
            rendered, how the frame and the Arabic text should be designed, how
            recitation and text are synchronized, and what must be checked
            before a file is called finished.
          </p>
          <p>
            It carries the combined discipline of a cinematic director,
            cinematographer, motion designer, Arabic typography specialist,
            audio engineer, colorist, editor, and Quranic content reviewer -
            written as rules a model can follow and criteria a result can be
            tested against.
          </p>
          <p>
            There is no rendering engine here, no API integration and no
            account. Your model selects and operates the production tools
            available to it - FFmpeg, Remotion, Blender, a professional editing
            suite, or anything else. The Skill defines what good looks like and
            what is not acceptable.
          </p>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: "Integrity first",
              body: "Verified text, authentic recitation, correct attribution. Never generated from memory, never synthesized.",
            },
            {
              icon: Type,
              title: "Arabic that renders",
              body: "Shaping, diacritics, ligatures, leading, contrast - with an inspection procedure, not just advice.",
            },
            {
              icon: Gauge,
              title: "Honest reporting",
              body: "A model must not claim it rendered, inspected or verified anything it did not actually do.",
            },
          ].map(({ icon: Icon, title, body }) => (
            <Card key={title}>
              <CardContent className="p-4">
                <Icon className="mb-2 h-5 w-5 text-primary" />
                <h3 className="text-sm font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{body}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Priority hierarchy */}
      <section className="mb-12">
        <h2 className="mb-2 text-xl font-bold">Priority hierarchy</h2>
        <p className="mb-4 text-sm text-muted-foreground">
          When two requirements conflict, the lower item always yields to the
          one above it. A lower-priority objective must never override a
          higher-priority requirement.
        </p>
        <ol className="space-y-2">
          {[
            "Quranic accuracy and integrity",
            "Respect for the Quran and its recitation",
            "Audio and text synchronization accuracy",
            "Readability and accessibility",
            "Professional visual quality",
            "Creative preferences",
            "Technical optimization",
          ].map((item, index) => (
            <li
              key={item}
              className="flex items-center gap-3 rounded-lg border px-4 py-2.5 text-sm"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                {index + 1}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Compatibility */}
      <section className="mb-12">
        <h2 className="mb-2 text-xl font-bold">Compatibility</h2>
        <p className="mb-4 text-sm text-muted-foreground">
          Plain Markdown, no proprietary format, no provider-specific tool
          names, no exclusive model capabilities. It is written to be read by
          any of these:
        </p>
        <div className="mb-6 flex flex-wrap gap-2">
          {COMPATIBLE_MODELS.map((model) => (
            <Badge key={model} variant="secondary">
              {model}
            </Badge>
          ))}
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {ENVIRONMENTS.map((env) => (
            <div key={env.title} className="rounded-lg border px-4 py-3">
              <h3 className="text-sm font-semibold">{env.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{env.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          The Skill includes capability-awareness instructions: a model that
          cannot perform a required operation must disclose the limitation and
          provide an actionable production plan instead of pretending the
          operation happened. Not every model can render or export a video, and
          cross-model behaviour has not been empirically tested on every
          provider listed above.
        </p>
      </section>

      {/* Production standards */}
      <section className="mb-12">
        <h2 className="mb-2 text-xl font-bold">Production standards</h2>
        <p className="mb-5 text-sm text-muted-foreground">
          The primary Skill carries the essential rules and says when a
          reference is required. Each reference below is a complete document you
          can read here or download.
        </p>
        <div className="space-y-6">
          {groups.map((group) => {
            const Icon = GROUP_ICONS[group.id] ?? ListChecks;
            return (
              <div key={group.id}>
                <div className="mb-2 flex items-center gap-2">
                  <Icon className="h-4 w-4 text-primary" />
                  <h3 className="font-semibold">{group.title}</h3>
                </div>
                <p className="mb-3 text-sm text-muted-foreground">
                  {group.description}
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {group.items.map((doc) => (
                    <Link
                      key={doc.slug}
                      href={`${SKILL_ROUTE}/references/${doc.slug}`}
                      className="group rounded-lg border px-4 py-3 transition-colors hover:border-primary/50 hover:bg-muted/50"
                    >
                      <span className="flex items-center justify-between gap-2 text-sm font-medium">
                        {doc.title}
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                      </span>
                      <span className="mt-1 block line-clamp-2 text-xs text-muted-foreground">
                        {doc.summary}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* How to use */}
      <section className="mb-12" id="how-to-use">
        <h2 className="mb-2 text-xl font-bold">How to use the Skill</h2>
        <p className="mb-5 text-sm text-muted-foreground">
          Five methods. Pick whichever your model supports - not every model can
          read URLs, open files, install skills, or run production tools.
        </p>
        <div className="space-y-3">
          {METHODS.map((method) => (
            <div key={method.id} className="rounded-lg border px-4 py-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold">
                  <span className="mr-2 text-primary">Method {method.id}</span>
                  {method.title}
                </h3>
                {method.action === "copy-complete" && (
                  <CopyButton
                    fetchUrl={completeMdUrl}
                    label="Copy complete Skill"
                    copiedLabel="Copied"
                  />
                )}
                {method.action === "copy-url" && (
                  <CopyButton
                    value={completeAbsoluteUrl}
                    label="Copy URL"
                    copiedLabel="Copied"
                  />
                )}
                {method.action === "download-complete" && (
                  <span className="flex gap-2">
                    <a
                      href={completeMdUrl}
                      download
                      className="inline-flex items-center gap-1.5 rounded-md bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/20"
                    >
                      <Download className="h-3.5 w-3.5" />
                      .md
                    </a>
                    <a
                      href={skillFileUrl(manifest.downloads.completeText)}
                      download
                      className="inline-flex items-center gap-1.5 rounded-md bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/20"
                    >
                      <Download className="h-3.5 w-3.5" />
                      .txt
                    </a>
                  </span>
                )}
                {method.action === "download-zip" && (
                  <a
                    href={skillFileUrl(manifest.downloads.archive)}
                    download
                    className="inline-flex items-center gap-1.5 rounded-md bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/20"
                  >
                    <Download className="h-3.5 w-3.5" />
                    ZIP
                  </a>
                )}
                {method.action === "download-primary" && (
                  <a
                    href={skillFileUrl(manifest.downloads.primaryMarkdown)}
                    download
                    className="inline-flex items-center gap-1.5 rounded-md bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/20"
                  >
                    <Download className="h-3.5 w-3.5" />
                    SKILL.md
                  </a>
                )}
              </div>
              <p className="mt-1.5 text-sm text-muted-foreground">
                {method.body}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-lg border border-primary/30 bg-primary/5 px-4 py-3 text-sm">
          <p className="font-medium">Verified Quranic content, free</p>
          <p className="mt-1 text-muted-foreground">
            The Skill requires the model to retrieve Quranic text from a
            verifiable source rather than writing it from memory. Telawa&apos;s{" "}
            <Link href="/developers" className="text-primary underline">
              public REST API
            </Link>{" "}
            and{" "}
            <Link href="/mcp" className="text-primary underline">
              MCP server
            </Link>{" "}
            both provide Uthmani text, translations and reciter metadata with no
            API key.
          </p>
        </div>
      </section>

      {/* Examples */}
      <section className="mb-12">
        <h2 className="mb-2 text-xl font-bold">Example prompts and briefs</h2>
        <p className="mb-4 text-sm text-muted-foreground">
          Ready-to-use requests for ten common jobs, and the production brief
          template with three worked examples.
        </p>
        <div className="grid gap-2 sm:grid-cols-2">
          {examples.map((doc) => (
            <Link
              key={doc.slug}
              href={`${SKILL_ROUTE}/examples/${doc.slug}`}
              className="group rounded-lg border px-4 py-3 transition-colors hover:border-primary/50 hover:bg-muted/50"
            >
              <span className="flex items-center justify-between gap-2 text-sm font-medium">
                {doc.title}
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="mt-1 block line-clamp-2 text-xs text-muted-foreground">
                {doc.summary}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Downloads */}
      <section className="mb-12" id="downloads">
        <h2 className="mb-2 text-xl font-bold">Downloads</h2>
        <p className="mb-4 text-sm text-muted-foreground">
          Every file is a static document at a stable URL, served without
          JavaScript, authentication or cookies.
        </p>
        <div className="space-y-2">
          {downloads.map(({ icon: Icon, title, file, note }) => (
            <div
              key={file}
              className="flex flex-wrap items-center gap-3 rounded-lg border px-4 py-3"
            >
              <Icon className="h-4 w-4 shrink-0 text-primary" />
              <div className="min-w-[12rem] flex-1">
                <p className="text-sm font-medium">{title}</p>
                <p className="text-xs text-muted-foreground">{note}</p>
              </div>
              <code className="font-mono text-xs text-muted-foreground">
                {file}
              </code>
              <div className="flex gap-2">
                <a
                  href={skillFileUrl(file)}
                  className="rounded-md bg-muted px-2.5 py-1.5 text-xs font-medium hover:bg-accent"
                >
                  View
                </a>
                <a
                  href={skillFileUrl(file)}
                  download
                  className="inline-flex items-center gap-1.5 rounded-md bg-primary/10 px-2.5 py-1.5 text-xs font-medium text-primary hover:bg-primary/20"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Changelog */}
      <section className="mb-12" id="changelog">
        <h2 className="mb-2 text-xl font-bold">Changelog</h2>
        <div
          className="text-sm"
          dangerouslySetInnerHTML={{ __html: changelog.html }}
        />
      </section>

      {/* Usage terms */}
      <section className="mb-4" id="usage-terms">
        <h2 className="mb-2 text-xl font-bold">Usage terms and attribution</h2>
        <div className="space-y-3 text-sm leading-relaxed text-foreground/90">
          <p>{manifest.license}</p>
          <p>
            You may use this Skill with any AI model, for personal or
            commercial Quran video production, without payment, registration or
            an API key. If you redistribute it or build on it, credit{" "}
            <strong>Telawa.org</strong> and keep the version number so readers
            know which edition they have.
          </p>
          <p className="text-muted-foreground">
            The Skill is guidance for production decisions. Responsibility for
            the Quranic accuracy of a published video, for the authenticity of
            the recitation used, and for the usage rights of every asset rests
            with whoever publishes it. Telawa collects no prompts, no uploads
            and no usage data from this page.
          </p>
          <p className="text-muted-foreground">
            Version {manifest.version} · published {manifest.published} · last
            updated {manifest.updated} · developed and maintained by{" "}
            {manifest.author}.
          </p>
        </div>
      </section>
    </div>
  );
}
