# Production Workflow

> The twenty-one steps, in order, with what each one requires and what it must produce. Steps 3, 4, and 14–19 MUST NOT be skipped or merged.

## How to run this

Work the steps in order. Each step has an **output** — produce it, keep it, and reference it in the final report. If a step is impossible in your environment, say so explicitly at that point and carry the limitation through to the report; do not quietly pass over it.

---

## Step 1 — Understand the request

Determine: surah and verse range; language configuration (Arabic only, or with which translation); reciter preference; style direction; aspect ratio and platform; duration constraints; whether this is one video or a batch; deadline or any other constraint.

Ask only the questions whose answers change the work. Where a detail is unstated, choose a sensible default and say which default you chose. Reasonable defaults: single ayah or short passage, Arabic only, 9:16, 1080×1920, a style from `visual-styles.md` that suits the verse's register, 24 fps.

**Output:** a one-paragraph restatement of the job plus the defaults you assumed.

## Step 2 — Assess capabilities

Determine what you can actually do (see `SKILL.md` §2): execute commands, retrieve data, read uploads, generate media, inspect rendered output. State your level to the user in one or two sentences and scope the deliverable accordingly.

**Output:** a capability statement and the deliverable type.

## Step 3 — Verify the Quranic content — MANDATORY

Retrieve the text from a verifiable source. Record the source and the retrieval date. Run the five integrity checks in `quran-integrity.md` §2.5: round-trip, codepoint count, reference re-query, range check, boundary check. Decide and declare the orthography (Uthmani or simplified). If the user supplied the text, show it back and ask for confirmation.

Stop here if the text cannot be verified.

**Output:** the exact verse strings, their references, the source, and the check results.

## Step 4 — Verify recitation authenticity and rights — MANDATORY

Identify the reciter. Confirm the recording is authentic human recitation. Confirm the reading tradition matches the text. Assess audio quality (`audio-engineering.md` §3). Establish the usage basis for the recording, the translation, the font, and every visual asset.

Stop here if the reciter cannot be identified, the recording's authenticity is doubtful, or rights cannot be established.

**Output:** the asset register with a licence basis on every line.

## Step 5 — Establish creative direction

Write the governing sentence (`art-direction.md` §1). Choose the style. Fix palette, text colour, light direction, placement, and motion spec. Check the direction against the verse's register — a verse about reflection does not want drama.

**Output:** the governing sentence and the style decision.

## Step 6 — Prepare the production brief

Fill in the template in `examples/production-briefs.md`. The brief is the contract: everything downstream refers to it, and a batch is reproducible from it.

**Output:** the completed brief.

## Step 7 — Develop the visual concept

Decide the shot or shots, where the quiet region sits in each, and the sequence across the video. Decide the section structure for anything longer than ~8 verses.

**Output:** a shot list with the quiet region named for each shot.

## Step 8 — Select assets

Source or generate backgrounds against the six-point test in `background-selection.md` §1. Inspect every generated image against §4.2. Reject rather than patch. Add each asset to the register.

**Output:** final asset files plus the completed register.

## Step 9 — Design the typography

Choose the font and verify its licence and coverage. Run the shaping smoke test (`quranic-typography.md` §2.3) with the actual production pipeline. Set size, leading, measure, padding, alignment, and colour. Decide line breaks at phrase boundaries. Render one verse as a still and inspect it at 100% and 200%.

**Output:** the type spec plus an approved sample render.

## Step 10 — Establish synchronization

Mark verse boundaries from the waveform of the actual recording. Decide the sync level honestly (`synchronization.md` §1). If using automatic alignment, validate it. Record the timing data with the recording's hash and the `timingSource` label.

**Output:** the timing file.

## Step 11 — Prepare the scene composition

Build the layout on the grid (`visual-composition.md` §6). Place text, translation, reference, and credit. Verify safe areas against the ink, including diacritics. Measure contrast at the first, middle, and last frame of each shot.

**Output:** composed scenes plus the contrast measurements.

## Step 12 — Implement motion design

Apply one entrance spec, one exit spec, one transition spec, and the background drift (`motion-design.md`, `transitions.md`). Confirm text is static throughout its recitation and that every transition falls in a pause.

**Output:** the animated timeline or render configuration.

## Step 13 — Process audio

Apply only what is needed: high-pass, repair, gentle de-noise, per-verse levelling, loudness normalization, limiting, fades (`audio-engineering.md` §4). A/B against the source at matched loudness to confirm the voice is unchanged. Measure loudness and true peak.

**Output:** the final audio file plus measured loudness and peak values.

## Step 14 — Produce a preview — MANDATORY where possible

Render a preview: the full piece at a lower bitrate, or at minimum a representative 10–15 s section plus the opening and closing. Render at the delivery resolution so the type is evaluated at its real size.

If you cannot render, say so, and deliver runnable production code or a complete brief instead.

**Output:** the preview file, or an explicit statement that rendering was not possible.

## Step 15 — Inspect representative frames and transitions — MANDATORY where possible

Extract frames: the first and last frame of each shot, the middle of each verse, every transition's midpoint, the opening, and the closing. For each:

- Read the Arabic at 100% and 200%: joins, marks, ligatures, word order, no tofu.
- Measure contrast under the glyphs.
- Confirm safe areas against the ink.
- Check for background defects, generated artifacts, and anything prohibited.

**Output:** the frame set plus an inspection note per frame.

## Step 16 — Review the complete video and audio — MANDATORY where possible

Watch the whole preview at full size, then at 1/4 size. Listen on headphones start to finish. Check sync at the start, middle, and end. Check that nothing flashes, nothing moves during reading, and the recitation is complete.

**Output:** a review note, or an explicit "not reviewed" statement.

## Step 17 — Identify defects

Classify every finding as critical, major, or minor using `quality-assurance.md` §3. Write them down even if you intend to fix them immediately — the list goes in the report.

**Output:** the defect list.

## Step 18 — Correct defects

Fix all critical defects. Fix all major defects where technically possible. Fix minor defects where cheap. If a major defect cannot be fixed, say so plainly and explain what the user would need to change.

**Output:** corrected project plus a record of what changed.

## Step 19 — Repeat the quality checks — MANDATORY

Re-run steps 15 and 16 on the corrected version. A fix in one place frequently breaks another: a type size change alters line breaks, a grade change alters contrast, a timing change alters a transition's position.

**Output:** second-pass inspection results.

## Step 20 — Export the deliverables

Export the master and each delivery file to `export-standards.md`. Verify the exported files with `ffprobe` or equivalent. Extract frames from the **encoded** file and re-inspect the Arabic. Measure loudness on the muxed file. Produce the thumbnail and captions.

**Output:** the deliverable set plus the verification table.

## Step 21 — Report

Produce the report in `SKILL.md` §13, with the QA scores from `quality-assurance.md` §4, the asset register, and every limitation. Honesty here is a hard requirement: do not claim any operation you did not perform.

**Output:** the final report.

---

## Capability-adapted workflows

**Full agent (execute + retrieve + inspect).** All 21 steps.

**Agent without visual inspection.** All steps, but 15 and 16 become: extract the frames, deliver them to the user, list exactly what must be checked, and state "not visually inspected" in the report.

**Media generation only.** Steps 1–9, then generate assets, then deliver the assets plus an assembly plan and the full brief. Do not claim a video exists.

**Retrieval + text only.** Steps 1–13 on paper: a brief with verified text, verified timings where obtainable, a type spec, a shot list, and complete runnable production code or step-by-step tool instructions. Mark every value the user must supply.

**Text only, no retrieval.** Steps 1, 2, 5–9, 11, 12 as a plan. Mark the Quranic text and the timings as gaps the user MUST fill from a verifiable source, and explain how. Do not write verses from memory into the plan.

## Batch productions

1. Run steps 1–13 once to produce a locked brief and a template configuration.
2. Produce one complete video end to end, including full QA, as the reference piece.
3. Have the user approve the reference piece before producing the rest.
4. For each subsequent item, re-run steps 3, 8, 10, 15, 16, 20 — content verification, assets, timings, inspection, export. The creative steps stay locked.
5. Keep a per-item QA record; a batch report that only reports the first item is not a batch report.
6. Vary footage between items; never vary the layout, type, grade, or motion.

## Time budget guidance

For a single-ayah 9:16 video with assets available, a realistic distribution of effort:

| Phase | Share |
| --- | --- |
| Verification (steps 3, 4) | 15% |
| Direction and brief (5–7) | 10% |
| Assets and typography (8, 9) | 20% |
| Sync and composition (10, 11) | 15% |
| Motion and audio (12, 13) | 10% |
| Preview, inspection, correction (14–19) | 25% |
| Export and report (20, 21) | 5% |

If inspection and correction are taking under 20% of the work, they are not being done properly.
