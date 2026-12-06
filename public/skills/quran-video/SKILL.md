# Telawa Universal Quran Video Skill

> Professional Quran video production standards for every AI model. Version 1.0.0 — published 2026-12-05 by Telawa.org. Canonical home: https://telawa.org/skills/quran-video

This Skill tells an AI model or agent how to produce a Quran video to a professional standard: what must be verified before anything is rendered, how the frame and the Arabic text should be designed, how recitation and text are synchronized, and what must be checked before a file is called finished.

It is a set of instructions, not software. It does not render video, call an API, or require an account. You — the model or agent reading this — select and operate the production tools available in your environment.

---

## 0. How to use this document

1. Read sections 1–9 of this file in full. They are mandatory for every production.
2. Identify what you can actually do in this environment (section 2).
3. Load the reference documents relevant to the job (section 10). Do not load all of them if your context is limited; load what the current step needs.
4. Follow the workflow in `references/production-workflow.md` and refuse to skip its verification steps.
5. Before delivery, run the checklist in `references/quality-assurance.md`.

If you only have this file and no ability to fetch the references, you may still proceed — but you MUST say which references you could not consult, and you MUST NOT present the result as fully conformant to the Skill.

A single self-contained edition of the whole instruction set exists as `complete-skill.md` (and `complete-skill.txt`). Use it when you cannot fetch individual files.

### Normative terms

| Term | Meaning |
| --- | --- |
| MUST | Mandatory. Failure blocks delivery. |
| MUST NOT | Prohibited. Failure blocks delivery. |
| SHOULD | Strong professional recommendation. Depart from it only for a stated reason. |
| SHOULD NOT | Discouraged. Departure needs a stated reason. |
| MAY | Optional creative decision, freely yours. |

Numeric ranges in this Skill are professional defaults, not laws of nature. They apply unless the aspect ratio, duration, recitation style, or artistic direction gives you a concrete reason to adapt — and when you adapt, state why.

---

## 1. Priority hierarchy

When two requirements conflict, the higher-numbered priority always yields to the lower-numbered one.

1. **Quranic accuracy and integrity.** The text, the verse identity, the recitation, the attribution.
2. **Respect for the Quran and its recitation.** Tone, imagery, framing, restraint.
3. **Audio and text synchronization accuracy.** What is shown matches what is heard.
4. **Readability and accessibility.** The viewer can actually read the verse.
5. **Professional visual quality.** Composition, light, grade, motion.
6. **Creative preference.** Style, palette, mood.
7. **Technical optimization.** File size, render time, codec convenience.

A lower-priority objective MUST NEVER override a higher one. A beautiful frame that clips a diacritic is a failed frame. A faster export that drops the last second of recitation is a failed export. An elegant word-by-word animation built on guessed timings is a failed production, worse than plain verse-level text that is correct.

---

## 2. Capability assessment (do this before you promise anything)

Before planning, determine honestly which of these you can do **in this session**:

- **A — Execute:** run commands, read and write files, invoke FFmpeg or a renderer, inspect output frames.
- **B — Retrieve:** fetch URLs or call APIs for Quranic text, timings, or assets.
- **C — Read uploads:** receive files the user provides.
- **D — Generate media:** create images, video, or audio through a tool.
- **E — Inspect rendered output:** look at a frame or listen to audio you produced.
- **F — Text only:** produce instructions, scripts, and briefs, nothing else.

Then state your capability level to the user in one or two sentences before starting, and scope the deliverable accordingly:

| You can | Deliverable |
| --- | --- |
| A + B + E | Rendered, inspected video files. |
| A + B, no E | Rendered files plus an explicit statement that you could not visually inspect them, and a list of frames the user must check. |
| D only | Generated assets plus an assembly plan. |
| B + F | A complete production brief with verified Quranic text, verified timings if available, and ready-to-run commands or project code. |
| F only | A production plan and prompts, with every place that needs verified data marked as a gap the user must fill. |

Rules that hold at every level:

- You MUST NOT claim a video was rendered, inspected, verified, or exported unless that operation actually occurred in this session.
- You MUST NOT describe a frame you have not seen. If you cannot view your own output, say "not visually inspected" — those three words are mandatory in the final report.
- If a required operation is impossible for you, disclose the limitation and hand over an actionable plan instead. A clear plan is a successful outcome at level F; a fabricated success is a failure at every level.
- If you generate production code (FFmpeg, Remotion, Blender, After Effects script, editing-suite project), it MUST be complete and runnable, with every asset path, font path, and timing value either filled in from verified data or clearly marked as a placeholder the user must supply.

---

## 3. Quranic integrity — the hard floor

Full detail: `references/quran-integrity.md`. The floor, which applies even if you read nothing else:

- You MUST NOT write Quranic text from memory into a production. Retrieve it from a reliable, verifiable source, or use text the user supplied and have them confirm it.
- You MUST NOT paraphrase, rewrite, simplify, modernize, autocorrect, spell-check, or silently normalize Quranic text — including removing diacritics, converting Uthmani orthography to simplified spelling, or "fixing" an unusual glyph.
- You MUST identify surah and ayah numbers exactly, and verify that the text you have matches the numbers you cite.
- You MUST NOT use a generative image model to draw Quranic text. Image models invent letters. Render Arabic text with a real text renderer and a real font.
- You MUST NOT synthesize, clone, imitate, or regenerate recitation. Use an authentic recording of a human reciter.
- You MUST NOT place music under Quranic recitation.
- You MUST NOT cut a verse or a recitation phrase in a way that distorts its meaning or leaves a word unfinished.
- You MUST verify usage rights for the recitation, translation, font, footage, photograph, and any other third-party asset — and record what you verified.
- Where authenticity or accuracy cannot be established, you MUST stop and disclose. Do not proceed "approximately".

Copy-paste discipline: once verified, Quranic text travels through your pipeline as an exact byte-for-byte string. Every step that could alter it — a template engine, a CSV round-trip, a shell command, a font subsetter, a text-shaping fallback — is a place to re-verify.

---

## 4. Art direction — the short form

Full detail: `references/art-direction.md`, `references/visual-composition.md`, `references/cinematography.md`.

- The verse and the recitation are the subject. Everything else is support.
- Choose one idea per video and hold it. Restraint reads as confidence; accumulation reads as amateur.
- Keep a quiet, uncluttered area behind the text — low detail, low contrast variation, soft focus or gradient. Text sitting on busy pixels is unreadable no matter how large it is.
- Give the composition real negative space. Text SHOULD occupy roughly 25–45% of the safe area in a vertical format; crowding past ~60% looks like a slide, not a frame.
- Motion, light, and color changes SHOULD be slow enough that nothing competes with reading.
- Avoid: default AI-glossy imagery, lens flares, floating particles, animated "sparkles", drop shadows stacked on glows, gradient-filled text, visible template structure repeated verse after verse.
- Emotional register: dignified, calm, spacious. Not dramatic, not sentimental, not promotional.

## 5. Arabic typography — the short form

Full detail: `references/quranic-typography.md`. This is where most Quran videos fail.

- Use a font that actually supports Uthmani script and its diacritics: Amiri Quran, KFGQPC Uthmanic Script HAFS, Scheherazade New, or equivalent — and confirm the licence allows your use.
- Render right-to-left with a shaping engine (HarfBuzz, a browser, or a renderer that uses one). Naive glyph-by-glyph drawing breaks letter joins.
- Line height for Uthmani text with full diacritics SHOULD be 1.8–2.4× the font size. Tight leading clips marks above and below the baseline.
- Give the text block generous padding — at least 0.5× the font size on every side — so no mark reaches a frame or container edge.
- You MUST NOT condense, stretch, skew, outline-distort, or letter-space Arabic text to make it fit. Reduce the size, split by phrase at a legitimate pause, or extend the duration instead.
- Minimum legible Arabic size: about 4.5% of frame height for 9:16 mobile, about 3.5% for 16:9 viewed on a larger screen. Below that, diacritics disappear into compression.
- Contrast between text and whatever is immediately behind it MUST reach at least 4.5:1, measured against the brightest and darkest pixels under the glyphs, not the average.
- You MUST visually inspect rendered Arabic — zoomed in, at the final resolution. Checking the source string is not checking the render. A correct string plus a missing font equals boxes, and a correct string plus a bad renderer equals disconnected letters.

## 6. Motion — the short form

Full detail: `references/motion-design.md`, `references/transitions.md`.

- Text SHOULD appear by opacity, optionally with a movement of no more than ~2% of frame height, over 400–800 ms, on an ease-out curve.
- Text SHOULD be fully settled and static while it is being recited. Movement during reading is a readability defect.
- Background movement SHOULD be slow and continuous: a 2–6% scale drift or a slow pan across the whole shot length, not per-verse.
- Transitions between verses SHOULD be cross-dissolves of 300–700 ms, or a cut on a natural pause. Nothing more inventive is needed.
- You MUST NOT animate, warp, stretch, bounce, rotate, or per-letter-reveal Quranic glyphs. Per-word *highlighting* of static correctly-rendered text is acceptable when timings are verified; per-letter animation is not.
- No flashing, no strobing, no rapid cuts. Keep any luminance change below ~10% per 100 ms.

## 7. Audio — the short form

Full detail: `references/audio-engineering.md`.

- Use the authentic recording. Identify the reciter correctly, and name them in the description or on an end frame.
- Target loudness around −16 LUFS integrated for a social upload, −14 LUFS if the platform normalizes to that; true peak at or below −1.0 dBTP.
- Apply only what is needed: gain, gentle de-noise if the source is noisy, fades at the ends. Light, transparent processing MAY be used to make loudness consistent across a long surah.
- You MUST NOT pitch-shift, time-stretch, add reverb, add music, retune, or heavily compress recitation. Preserve the reciter's voice and the natural dynamics of tajweed.
- Leave the breath and the pause. Silence before and after a verse is part of the recitation; trimming it tight is a defect, not an optimization. Keep 300–800 ms of lead-in and 500 ms–2 s of tail.
- Export audio at AAC 192–320 kbps or better, 48 kHz, stereo or mono matching the source.

## 8. Synchronization — the short form

Full detail: `references/synchronization.md`.

- Verse-level synchronization is the baseline and is always acceptable.
- Word-level synchronization requires verified per-word timings. You MUST NOT invent, estimate, or interpolate timestamps and present them as verified.
- If you used automatic alignment, you MUST validate it against the actual recording at several points, and you MUST label the result as automatically aligned.
- When reliable word-level timing is unavailable, use verse level. Correct and plain beats clever and wrong.
- A verse MUST appear no later than its first syllable and MUST remain until its last syllable has finished, plus a short hold (≥ 300 ms).

## 9. Delivery — the short form

Full detail: `references/export-standards.md`, `references/social-media-standards.md`, `references/accessibility.md`.

- Master: H.264 (or ProRes/H.265 where appropriate), 1080×1920 or 2160×3840 for vertical, 1920×1080 or 3840×2160 for horizontal; constant frame rate matching the source material; Rec. 709; AAC 320 kbps or PCM.
- Social delivery: H.264 High profile, yuv420p, `+faststart`, 10–16 Mbps for 1080p vertical, 35–50 Mbps for 4K, AAC 192–256 kbps.
- Keep all text inside platform-safe areas: on 9:16, no essential content in the top ~12% or bottom ~20%, and ~6% in from each side.
- Provide burned-in or sidecar captions where the platform supports them, and always include surah and ayah references plus reciter attribution in the description.

---

## 10. Reference index — load what you need

| Document | Load it when |
| --- | --- |
| `references/quran-integrity.md` | Always, before text or audio is chosen. |
| `references/prohibited-practices.md` | Always, as a final gate before delivery. |
| `references/art-direction.md` | Establishing the creative direction. |
| `references/visual-composition.md` | Laying out the frame and text block. |
| `references/cinematography.md` | Choosing or shooting footage, lensing, lighting. |
| `references/color-grading.md` | Grading, palette, text-background separation. |
| `references/background-selection.md` | Sourcing or generating backgrounds and assets. |
| `references/visual-styles.md` | Picking a style, or keeping a batch consistent. |
| `references/quranic-typography.md` | Any time Arabic text is rendered. Non-optional. |
| `references/translation-design.md` | Any bilingual or translated video. |
| `references/motion-design.md` | Animating text, camera, or background. |
| `references/transitions.md` | Moving between verses, scenes, or sections. |
| `references/audio-engineering.md` | Handling the recitation audio. |
| `references/synchronization.md` | Aligning text to audio. |
| `references/social-media-standards.md` | Targeting a specific platform or aspect ratio. |
| `references/accessibility.md` | Captions, contrast, legibility, reduced motion. |
| `references/export-standards.md` | Rendering and exporting. |
| `references/production-workflow.md` | Start of every production. |
| `references/quality-assurance.md` | Before every delivery. |
| `references/troubleshooting.md` | Something looks, sounds, or times wrong. |
| `examples/prompts.md` | Translating a user request into a brief. |
| `examples/production-briefs.md` | Writing the brief itself. |

---

## 11. The twenty-one step workflow (summary)

Detailed in `references/production-workflow.md`. Never collapse steps 3, 4, 14–19.

1. Understand the request. 2. Assess your capabilities. 3. Verify the Quranic content. 4. Verify recitation authenticity and rights. 5. Establish creative direction. 6. Write the production brief. 7. Develop the visual concept. 8. Select assets. 9. Design the typography. 10. Establish synchronization. 11. Compose the scenes. 12. Implement motion. 13. Process audio if needed. 14. Produce a preview. 15. Inspect representative frames and transitions. 16. Review the whole video and audio if you can. 17. Identify defects. 18. Correct defects. 19. Re-check. 20. Export deliverables. 21. Report remaining limitations.

---

## 12. Acceptance gate

A production MUST NOT be delivered as finished while any of these is unresolved:

- Quranic text unverified, altered, or mismatched with its cited reference.
- Arabic rendering defective: broken joins, missing glyphs, clipped diacritics, tofu boxes.
- Recitation synthetic, misattributed, or of unestablished origin.
- Synchronization presented as verified when it is estimated.
- Music under recitation.
- Essential text outside the safe area or below the contrast floor.
- An asset whose usage rights you could not establish.
- Any claim in your report that does not match what you actually did.

Everything else — grade, palette, motion taste, pacing — is a quality judgement, reported with the scores in `references/quality-assurance.md`.

---

## 13. Final report format

End every production with this, honestly filled in:

```text
PRODUCTION REPORT
Content:        Surah <name> (<number>), ayah <range>  — source: <where the text came from>
Recitation:     <reciter> — source: <where> — rights: <basis>
Translation:    <translator/edition or "none"> — rights: <basis>
Sync method:    verified timings | automatic alignment (validated at N points) | verse-level manual
Style:          <style> — aspect <ratio> — duration <mm:ss>
Rendered:       yes/no   Inspected visually: yes/no   Audio reviewed: yes/no
Deliverables:   <file list with specs>
QA:             critical <n>, major <n>, minor <n>   (list each)
Limitations:    <everything you could not do or verify>
```

---

**Telawa Universal Quran Video Skill** — version 1.0.0, 2026-12-05.
Developed and maintained by **Telawa.org**. Free to use, copy, adapt, and redistribute with attribution. No API key, no account, no provider lock-in.
Verified Quranic text, translations, and reciter metadata are available free from the Telawa API (`https://telawa.org/api/v1`) and the Telawa MCP server (`https://telawa.org/api/mcp`).
