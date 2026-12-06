/**
 * Telawa Universal Quran Video Skill - content loader.
 *
 * The canonical source of truth is the Markdown under
 * `content/skills/quran-video/`. Everything else - the public page, the
 * `.md`/`.txt` downloads, the consolidated single-file editions, the ZIP
 * package and `metadata.json` - is derived from it, so there is no way for
 * a published edition to drift from the documents on the site.
 *
 * Read at build time (every Skill route is statically rendered), so there is
 * no runtime filesystem access and no client-side JavaScript involved.
 */

import fs from "node:fs";
import path from "node:path";

import { markdownToPlainText } from "./markdown";

export const SKILL_CONTENT_DIR = path.join(
  process.cwd(),
  "content",
  "skills",
  "quran-video"
);

/** Public route of the Skill page. */
export const SKILL_ROUTE = "/skills/quran-video";

/** Public directory the generated files are served from. */
export const SKILL_FILES_ROUTE = "/skills/quran-video";

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  docs: string[];
}

export interface SkillManifest {
  id: string;
  name: string;
  subtitle: string;
  version: string;
  published: string;
  updated: string;
  author: string;
  homepage: string;
  license: string;
  language: string;
  primary: string;
  changelog: string;
  groups: SkillGroup[];
  examples: string[];
  downloads: {
    primaryMarkdown: string;
    primaryText: string;
    completeMarkdown: string;
    completeText: string;
    metadata: string;
    archive: string;
  };
}

export type SkillDocKind = "primary" | "reference" | "example" | "changelog";

export interface SkillDoc {
  /** URL slug, e.g. `quranic-typography`. */
  slug: string;
  kind: SkillDocKind;
  /** Path inside the package, e.g. `references/quranic-typography.md`. */
  file: string;
  title: string;
  /** First block-quote line of the document, used as the standfirst. */
  summary: string;
  source: string;
  words: number;
}

let manifestCache: SkillManifest | null = null;

export function getSkillManifest(): SkillManifest {
  if (!manifestCache) {
    manifestCache = JSON.parse(
      fs.readFileSync(path.join(SKILL_CONTENT_DIR, "manifest.json"), "utf8")
    ) as SkillManifest;
  }
  return manifestCache;
}

function readDoc(file: string, kind: SkillDocKind): SkillDoc {
  const source = fs
    .readFileSync(path.join(SKILL_CONTENT_DIR, file), "utf8")
    .replace(/\r\n/g, "\n");

  const titleMatch = /^#\s+(.+)$/m.exec(source);
  const quoteMatch = /^>\s?(.+)$/m.exec(source);
  const slug = path.basename(file, ".md");

  return {
    slug,
    kind,
    file,
    title: titleMatch ? titleMatch[1].trim() : slug,
    summary: quoteMatch ? quoteMatch[1].trim() : "",
    source,
    words: source.split(/\s+/).filter(Boolean).length,
  };
}

export function getPrimaryDoc(): SkillDoc {
  return readDoc(getSkillManifest().primary, "primary");
}

export function getChangelogDoc(): SkillDoc {
  return readDoc(getSkillManifest().changelog, "changelog");
}

/** Reference documents in manifest order, grouped. */
export function getReferenceGroups(): Array<SkillGroup & { items: SkillDoc[] }> {
  return getSkillManifest().groups.map((group) => ({
    ...group,
    items: group.docs.map((slug) =>
      readDoc(`references/${slug}.md`, "reference")
    ),
  }));
}

export function getReferenceDocs(): SkillDoc[] {
  return getReferenceGroups().flatMap((group) => group.items);
}

export function getExampleDocs(): SkillDoc[] {
  return getSkillManifest().examples.map((slug) =>
    readDoc(`examples/${slug}.md`, "example")
  );
}

export function getReferenceDoc(slug: string): SkillDoc | null {
  if (!getSkillManifest().groups.some((g) => g.docs.includes(slug))) return null;
  return readDoc(`references/${slug}.md`, "reference");
}

export function getExampleDoc(slug: string): SkillDoc | null {
  if (!getSkillManifest().examples.includes(slug)) return null;
  return readDoc(`examples/${slug}.md`, "example");
}

/** Every document in the package, in reading order. */
export function getAllDocs(): SkillDoc[] {
  return [
    getPrimaryDoc(),
    ...getReferenceDocs(),
    ...getExampleDocs(),
    getChangelogDoc(),
  ];
}

export function getSkillStats() {
  const docs = getAllDocs();
  return {
    documents: docs.length,
    references: getReferenceDocs().length,
    words: docs.reduce((total, doc) => total + doc.words, 0),
  };
}

/** Shift every ATX heading down one level, for embedding in a larger file. */
function demoteHeadings(markdown: string): string {
  return markdown.replace(/^(#{1,5})(\s+)/gm, "#$1$2");
}

/**
 * Rewrites the cross-document links used in the canonical sources
 * (`references/x.md`, `examples/y.md`) into in-page anchors, so the
 * consolidated edition stays navigable without external files.
 */
function localiseLinks(markdown: string): string {
  return markdown.replace(
    /`(references|examples)\/([a-z0-9-]+)\.md`/g,
    (_match, _dir, slug: string) => `\`${slug}\` (below)`
  );
}

/**
 * The self-contained edition: the primary Skill plus every reference and
 * example in one file, with no external document required.
 */
export function buildCompleteSkillMarkdown(): string {
  const manifest = getSkillManifest();
  const primary = getPrimaryDoc();
  const groups = getReferenceGroups();
  const examples = getExampleDocs();
  const changelog = getChangelogDoc();

  const parts: string[] = [];

  parts.push(`# ${manifest.name} - Complete Edition`);
  parts.push(
    `> Self-contained edition. Version ${manifest.version}, updated ${manifest.updated}. ` +
      `Published by ${manifest.author} at ${manifest.homepage}. ` +
      `This single file contains the primary Skill, all ${getReferenceDocs().length} reference documents and all example documents; no external file is required.`
  );
  parts.push(
    `${manifest.license}\n\nCanonical individual documents, always current: ${manifest.homepage}`
  );

  // Contents
  const toc: string[] = ["## Contents", "", "1. Primary Skill"];
  let n = 2;
  for (const group of groups) {
    toc.push(`${n}. ${group.title}`);
    for (const item of group.items) {
      toc.push(`   - ${item.title}`);
    }
    n++;
  }
  toc.push(`${n}. Examples`);
  for (const item of examples) toc.push(`   - ${item.title}`);
  n++;
  toc.push(`${n}. Changelog`);
  parts.push(toc.join("\n"));

  parts.push("---");
  parts.push("# Part 1 - Primary Skill");
  parts.push(localiseLinks(demoteHeadings(primary.source)));

  let part = 2;
  for (const group of groups) {
    parts.push("---");
    parts.push(`# Part ${part} - ${group.title}`);
    parts.push(`> ${group.description}`);
    for (const item of group.items) {
      parts.push(localiseLinks(demoteHeadings(item.source)));
    }
    part++;
  }

  parts.push("---");
  parts.push(`# Part ${part} - Examples`);
  for (const item of examples) {
    parts.push(localiseLinks(demoteHeadings(item.source)));
  }
  part++;

  parts.push("---");
  parts.push(`# Part ${part} - Changelog`);
  parts.push(demoteHeadings(changelog.source));

  parts.push("---");
  parts.push(
    `**${manifest.name}** - version ${manifest.version}, ${manifest.updated}. ` +
      `Developed and maintained by ${manifest.author}. ${manifest.license}`
  );

  return parts.join("\n\n").replace(/\n{4,}/g, "\n\n\n") + "\n";
}

export function buildCompleteSkillText(): string {
  return markdownToPlainText(buildCompleteSkillMarkdown());
}

/** Public URL of a generated file in the package. */
export function skillFileUrl(file: string): string {
  return `${SKILL_FILES_ROUTE}/${file}`;
}
