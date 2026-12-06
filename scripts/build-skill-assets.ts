/**
 * Generate the published Telawa Universal Quran Video Skill package.
 *
 * Canonical source:  content/skills/quran-video/**.md  (+ manifest.json)
 * Generated output:  public/skills/quran-video/**
 *
 * Everything the site serves as a download is produced here, so the page,
 * the individual documents, the consolidated editions and the ZIP can never
 * disagree about what version 1.x.y says.
 *
 * Usage: npm run build:skill
 */

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

import { markdownToPlainText } from "../src/lib/markdown";
import {
  buildCompleteSkillMarkdown,
  buildCompleteSkillText,
  getAllDocs,
  getExampleDocs,
  getPrimaryDoc,
  getChangelogDoc,
  getReferenceGroups,
  getSkillManifest,
  getSkillStats,
} from "../src/lib/skill";
import { createZip, type ZipEntry } from "./zip";

const OUT_DIR = path.join(process.cwd(), "public", "skills", "quran-video");

function write(file: string, contents: string | Buffer) {
  const target = path.join(OUT_DIR, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, contents);
  const size =
    typeof contents === "string" ? Buffer.byteLength(contents) : contents.length;
  console.log(`  ${file.padEnd(44)} ${(size / 1024).toFixed(1)} KB`);
  return size;
}

function sha256(contents: string | Buffer): string {
  return crypto.createHash("sha256").update(contents).digest("hex");
}

/**
 * Fails the build if a document points at a reference or example that is not
 * part of the package, so a rename can never leave a dead cross-reference in
 * the published Skill.
 */
function validateCrossReferences() {
  const docs = getAllDocs();
  const known = new Set(docs.map((doc) => doc.file));
  const problems: string[] = [];

  for (const doc of docs) {
    const matches = doc.source.matchAll(
      /(references|examples)\/([a-z0-9-]+)\.md/g
    );
    for (const match of matches) {
      const target = `${match[1]}/${match[2]}.md`;
      if (!known.has(target)) {
        problems.push(`${doc.file} -> ${target}`);
      }
    }
  }

  if (problems.length) {
    console.error("\nBroken cross-references:");
    for (const problem of problems) console.error(`  ${problem}`);
    process.exit(1);
  }
  console.log(`  cross-references: ok (${docs.length} documents scanned)`);
}

function main() {
  const manifest = getSkillManifest();
  const stats = getSkillStats();

  console.log(
    `\nBuilding ${manifest.name} v${manifest.version} (${stats.documents} documents, ~${stats.words.toLocaleString("en-US")} words)\n`
  );

  validateCrossReferences();

  // Start from a clean directory so a removed document cannot linger.
  fs.rmSync(OUT_DIR, { recursive: true, force: true });
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const files: Array<{ file: string; bytes: number; sha256: string }> = [];
  const zipEntries: ZipEntry[] = [];
  const zipDate = new Date(`${manifest.updated}T00:00:00Z`);

  const emit = (file: string, contents: string | Buffer) => {
    const bytes = write(file, contents);
    files.push({ file, bytes, sha256: sha256(contents) });
    zipEntries.push({
      name: `quran-video/${file}`,
      data: Buffer.isBuffer(contents) ? contents : Buffer.from(contents, "utf8"),
      date: zipDate,
    });
  };

  // 1. The canonical documents, verbatim.
  const primary = getPrimaryDoc();
  emit("SKILL.md", primary.source);
  emit("skill.txt", markdownToPlainText(primary.source));

  for (const group of getReferenceGroups()) {
    for (const doc of group.items) emit(doc.file, doc.source);
  }
  for (const doc of getExampleDocs()) emit(doc.file, doc.source);
  emit("CHANGELOG.md", getChangelogDoc().source);

  // 2. Consolidated, self-contained editions.
  const completeMd = buildCompleteSkillMarkdown();
  emit("complete-skill.md", completeMd);
  emit("complete-skill.txt", buildCompleteSkillText());

  // 3. Machine-readable description of the package.
  const metadata = {
    id: manifest.id,
    name: manifest.name,
    subtitle: manifest.subtitle,
    description:
      "Model-agnostic instructions, production rules and quality-assurance " +
      "criteria for producing professional Quran videos with any AI model or " +
      "agent. Covers Quranic integrity, art direction, Arabic typography, " +
      "motion design, audio engineering, synchronization, platform delivery " +
      "and acceptance testing.",
    version: manifest.version,
    published: manifest.published,
    updated: manifest.updated,
    author: manifest.author,
    homepage: manifest.homepage,
    license: manifest.license,
    language: manifest.language,
    format: "markdown",
    compatibility: {
      modelAgnostic: true,
      providerNeutral: true,
      requiresApiKey: false,
      requiresAuthentication: false,
      requiresTools: false,
      note:
        "Plain Markdown with no provider-specific constructs. Includes " +
        "capability-awareness instructions so a model can scope what it " +
        "promises to what it can actually do. Cross-model behaviour has not " +
        "been empirically tested on every provider.",
    },
    entrypoints: {
      primary: manifest.downloads.primaryMarkdown,
      primaryText: manifest.downloads.primaryText,
      complete: manifest.downloads.completeMarkdown,
      completeText: manifest.downloads.completeText,
      archive: manifest.downloads.archive,
    },
    structure: {
      primary: manifest.primary,
      references: getReferenceGroups().map((group) => ({
        group: group.id,
        title: group.title,
        documents: group.items.map((doc) => ({
          slug: doc.slug,
          file: doc.file,
          title: doc.title,
          summary: doc.summary,
        })),
      })),
      examples: getExampleDocs().map((doc) => ({
        slug: doc.slug,
        file: doc.file,
        title: doc.title,
      })),
      changelog: manifest.changelog,
    },
    stats,
    files,
  };
  emit("metadata.json", JSON.stringify(metadata, null, 2) + "\n");

  // 4. The ZIP package. Written last and NOT added to its own entry list.
  const readme =
    `${manifest.name} v${manifest.version}\n` +
    `${manifest.subtitle}\n\n` +
    `Published ${manifest.published}, updated ${manifest.updated} by ${manifest.author}.\n` +
    `${manifest.homepage}\n\n` +
    `CONTENTS\n` +
    `  quran-video/SKILL.md              the primary Skill - start here\n` +
    `  quran-video/skill.txt             the same, as plain text\n` +
    `  quran-video/complete-skill.md     everything in one self-contained file\n` +
    `  quran-video/complete-skill.txt    the same, as plain text\n` +
    `  quran-video/references/*.md       ${stats.references} specialised reference documents\n` +
    `  quran-video/examples/*.md         example prompts and production briefs\n` +
    `  quran-video/metadata.json         machine-readable package description\n` +
    `  quran-video/CHANGELOG.md          version history\n\n` +
    `HOW TO USE\n` +
    `  Copy/paste:  paste complete-skill.md into your AI model.\n` +
    `  File upload: upload complete-skill.md or complete-skill.txt.\n` +
    `  Direct URL:  give the model ${manifest.homepage}/complete-skill.md\n` +
    `  Agent:       place the quran-video/ folder in your agent's skill or\n` +
    `               instruction directory. Installation differs per platform.\n` +
    `  Local model: load SKILL.md as a system prompt or context document and\n` +
    `               add reference documents as the task needs them.\n\n` +
    `LICENCE\n  ${manifest.license}\n`;

  zipEntries.unshift({
    name: "quran-video/README.txt",
    data: Buffer.from(readme, "utf8"),
    date: zipDate,
  });
  emitZip(zipEntries, manifest.downloads.archive);

  console.log(
    `\nDone. ${files.length + 1} files in public/skills/quran-video/\n`
  );
}

function emitZip(entries: ZipEntry[], archiveName: string) {
  const zip = createZip(entries);
  write(archiveName, zip);
  // Stable, version-independent alias so links in docs never go stale.
  write("telawa-quran-video-skill.zip", zip);
}

main();
