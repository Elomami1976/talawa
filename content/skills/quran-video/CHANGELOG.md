# Changelog

All notable changes to the Telawa Universal Quran Video Skill are recorded here.

This Skill follows semantic versioning:

- **MAJOR** — a change that alters a mandatory requirement in a way that could invalidate a production built against the previous version.
- **MINOR** — new reference documents, new styles, new sections, or substantive additions that remain backwards compatible.
- **PATCH** — corrections, clarifications, wording, and updated platform figures.

## 1.0.0 — 2026-12-05

Initial public release.

**Added**

- `SKILL.md` — the primary instruction document: capability assessment, the seven-level priority hierarchy, the integrity floor, short forms for art direction, typography, motion, audio, synchronization and delivery, the reference index, the twenty-one step workflow, the acceptance gate, and the mandatory report format.
- Twenty reference documents:
  - `quran-integrity.md`, `prohibited-practices.md`
  - `art-direction.md`, `visual-composition.md`, `cinematography.md`, `color-grading.md`, `background-selection.md`, `visual-styles.md`
  - `quranic-typography.md`, `translation-design.md`, `motion-design.md`, `transitions.md`
  - `audio-engineering.md`, `synchronization.md`
  - `social-media-standards.md`, `accessibility.md`, `export-standards.md`
  - `production-workflow.md`, `quality-assurance.md`, `troubleshooting.md`
- Two example documents: `examples/prompts.md` (ten worked request templates plus capability-aware additions) and `examples/production-briefs.md` (the brief template and three worked briefs).
- Fifteen documented visual styles, each with concept, composition, palette, light, background, typography, motion, transitions, use cases, common mistakes, and acceptance criteria.
- A nine-section pass/fail quality assurance checklist with critical / major / minor classification and a nine-dimension scoring rubric.
- Consolidated single-file editions (`complete-skill.md`, `complete-skill.txt`) generated from the canonical sources.
- `metadata.json` describing the package, and a downloadable ZIP of the whole set.

**Notes on this release**

- All numeric ranges are professional defaults, not absolute rules; the Skill states when and how to adapt them.
- Platform specifications in `social-media-standards.md` were current as of the publication date and are explicitly marked as changeable information to be re-verified.
- Cross-model compatibility has not been empirically tested across every AI provider. The Skill is written in plain Markdown with no provider-specific constructs, and includes capability-awareness instructions so a model can scope its own promises honestly.

## How future versions are published

1. Edit the canonical Markdown sources under `content/skills/quran-video/` in the Telawa repository. These are the single source of truth.
2. Add an entry to this changelog and bump the version in `manifest.json`, together with the `updated` date.
3. Regenerate the published files with `npm run build:skill`. This writes `SKILL.md`, `skill.txt`, `complete-skill.md`, `complete-skill.txt`, `metadata.json`, `CHANGELOG.md`, the reference and example documents, and the ZIP archive into `public/skills/quran-video/`.
4. Deploy. The page at `/skills/quran-video` and every direct file URL update together, so no version mismatch can appear between the page and the downloads.
5. Previous versions are preserved in the repository's git history. Published archive filenames carry the version number so a specific release can be referenced.
