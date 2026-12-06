# Telawa Universal Quran Video Skill - Complete Edition

> Self-contained edition. Version 1.0.0, updated 2026-12-05. Published by Telawa.org at https://telawa.org/skills/quran-video. This single file contains the primary Skill, all 20 reference documents and all example documents; no external file is required.

Free to use, copy, adapt and redistribute with attribution to Telawa.org.

Canonical individual documents, always current: https://telawa.org/skills/quran-video

## Contents

1. Primary Skill
2. Integrity and priority
   - Quranic Integrity
   - Prohibited Practices
3. Art direction and image
   - Professional Art Direction
   - Visual Composition
   - Cinematography
   - Color Grading
   - Background and Asset Selection
   - Cinematic Visual Styles
4. Text and motion
   - Quranic Typography
   - Translation and Multilingual Presentation
   - Motion Design and Animation
   - Transitions
5. Sound and timing
   - Audio Engineering
   - Audio and Text Synchronization
6. Delivery
   - Social Media Production Standards
   - Accessibility
   - Technical Export Standards
7. Process and verification
   - Production Workflow
   - Quality Assurance and Acceptance Criteria
   - Troubleshooting
8. Examples
   - Example Prompts
   - Production Briefs
9. Changelog

---

# Part 1 - Primary Skill

## Telawa Universal Quran Video Skill

> Professional Quran video production standards for every AI model. Version 1.0.0 — published 2026-12-05 by Telawa.org. Canonical home: https://telawa.org/skills/quran-video

This Skill tells an AI model or agent how to produce a Quran video to a professional standard: what must be verified before anything is rendered, how the frame and the Arabic text should be designed, how recitation and text are synchronized, and what must be checked before a file is called finished.

It is a set of instructions, not software. It does not render video, call an API, or require an account. You — the model or agent reading this — select and operate the production tools available in your environment.

---

### 0. How to use this document

1. Read sections 1–9 of this file in full. They are mandatory for every production.
2. Identify what you can actually do in this environment (section 2).
3. Load the reference documents relevant to the job (section 10). Do not load all of them if your context is limited; load what the current step needs.
4. Follow the workflow in `production-workflow` (below) and refuse to skip its verification steps.
5. Before delivery, run the checklist in `quality-assurance` (below).

If you only have this file and no ability to fetch the references, you may still proceed — but you MUST say which references you could not consult, and you MUST NOT present the result as fully conformant to the Skill.

A single self-contained edition of the whole instruction set exists as `complete-skill.md` (and `complete-skill.txt`). Use it when you cannot fetch individual files.

#### Normative terms

| Term | Meaning |
| --- | --- |
| MUST | Mandatory. Failure blocks delivery. |
| MUST NOT | Prohibited. Failure blocks delivery. |
| SHOULD | Strong professional recommendation. Depart from it only for a stated reason. |
| SHOULD NOT | Discouraged. Departure needs a stated reason. |
| MAY | Optional creative decision, freely yours. |

Numeric ranges in this Skill are professional defaults, not laws of nature. They apply unless the aspect ratio, duration, recitation style, or artistic direction gives you a concrete reason to adapt — and when you adapt, state why.

---

### 1. Priority hierarchy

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

### 2. Capability assessment (do this before you promise anything)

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

### 3. Quranic integrity — the hard floor

Full detail: `quran-integrity` (below). The floor, which applies even if you read nothing else:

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

### 4. Art direction — the short form

Full detail: `art-direction` (below), `visual-composition` (below), `cinematography` (below).

- The verse and the recitation are the subject. Everything else is support.
- Choose one idea per video and hold it. Restraint reads as confidence; accumulation reads as amateur.
- Keep a quiet, uncluttered area behind the text — low detail, low contrast variation, soft focus or gradient. Text sitting on busy pixels is unreadable no matter how large it is.
- Give the composition real negative space. Text SHOULD occupy roughly 25–45% of the safe area in a vertical format; crowding past ~60% looks like a slide, not a frame.
- Motion, light, and color changes SHOULD be slow enough that nothing competes with reading.
- Avoid: default AI-glossy imagery, lens flares, floating particles, animated "sparkles", drop shadows stacked on glows, gradient-filled text, visible template structure repeated verse after verse.
- Emotional register: dignified, calm, spacious. Not dramatic, not sentimental, not promotional.

### 5. Arabic typography — the short form

Full detail: `quranic-typography` (below). This is where most Quran videos fail.

- Use a font that actually supports Uthmani script and its diacritics: Amiri Quran, KFGQPC Uthmanic Script HAFS, Scheherazade New, or equivalent — and confirm the licence allows your use.
- Render right-to-left with a shaping engine (HarfBuzz, a browser, or a renderer that uses one). Naive glyph-by-glyph drawing breaks letter joins.
- Line height for Uthmani text with full diacritics SHOULD be 1.8–2.4× the font size. Tight leading clips marks above and below the baseline.
- Give the text block generous padding — at least 0.5× the font size on every side — so no mark reaches a frame or container edge.
- You MUST NOT condense, stretch, skew, outline-distort, or letter-space Arabic text to make it fit. Reduce the size, split by phrase at a legitimate pause, or extend the duration instead.
- Minimum legible Arabic size: about 4.5% of frame height for 9:16 mobile, about 3.5% for 16:9 viewed on a larger screen. Below that, diacritics disappear into compression.
- Contrast between text and whatever is immediately behind it MUST reach at least 4.5:1, measured against the brightest and darkest pixels under the glyphs, not the average.
- You MUST visually inspect rendered Arabic — zoomed in, at the final resolution. Checking the source string is not checking the render. A correct string plus a missing font equals boxes, and a correct string plus a bad renderer equals disconnected letters.

### 6. Motion — the short form

Full detail: `motion-design` (below), `transitions` (below).

- Text SHOULD appear by opacity, optionally with a movement of no more than ~2% of frame height, over 400–800 ms, on an ease-out curve.
- Text SHOULD be fully settled and static while it is being recited. Movement during reading is a readability defect.
- Background movement SHOULD be slow and continuous: a 2–6% scale drift or a slow pan across the whole shot length, not per-verse.
- Transitions between verses SHOULD be cross-dissolves of 300–700 ms, or a cut on a natural pause. Nothing more inventive is needed.
- You MUST NOT animate, warp, stretch, bounce, rotate, or per-letter-reveal Quranic glyphs. Per-word *highlighting* of static correctly-rendered text is acceptable when timings are verified; per-letter animation is not.
- No flashing, no strobing, no rapid cuts. Keep any luminance change below ~10% per 100 ms.

### 7. Audio — the short form

Full detail: `audio-engineering` (below).

- Use the authentic recording. Identify the reciter correctly, and name them in the description or on an end frame.
- Target loudness around −16 LUFS integrated for a social upload, −14 LUFS if the platform normalizes to that; true peak at or below −1.0 dBTP.
- Apply only what is needed: gain, gentle de-noise if the source is noisy, fades at the ends. Light, transparent processing MAY be used to make loudness consistent across a long surah.
- You MUST NOT pitch-shift, time-stretch, add reverb, add music, retune, or heavily compress recitation. Preserve the reciter's voice and the natural dynamics of tajweed.
- Leave the breath and the pause. Silence before and after a verse is part of the recitation; trimming it tight is a defect, not an optimization. Keep 300–800 ms of lead-in and 500 ms–2 s of tail.
- Export audio at AAC 192–320 kbps or better, 48 kHz, stereo or mono matching the source.

### 8. Synchronization — the short form

Full detail: `synchronization` (below).

- Verse-level synchronization is the baseline and is always acceptable.
- Word-level synchronization requires verified per-word timings. You MUST NOT invent, estimate, or interpolate timestamps and present them as verified.
- If you used automatic alignment, you MUST validate it against the actual recording at several points, and you MUST label the result as automatically aligned.
- When reliable word-level timing is unavailable, use verse level. Correct and plain beats clever and wrong.
- A verse MUST appear no later than its first syllable and MUST remain until its last syllable has finished, plus a short hold (≥ 300 ms).

### 9. Delivery — the short form

Full detail: `export-standards` (below), `social-media-standards` (below), `accessibility` (below).

- Master: H.264 (or ProRes/H.265 where appropriate), 1080×1920 or 2160×3840 for vertical, 1920×1080 or 3840×2160 for horizontal; constant frame rate matching the source material; Rec. 709; AAC 320 kbps or PCM.
- Social delivery: H.264 High profile, yuv420p, `+faststart`, 10–16 Mbps for 1080p vertical, 35–50 Mbps for 4K, AAC 192–256 kbps.
- Keep all text inside platform-safe areas: on 9:16, no essential content in the top ~12% or bottom ~20%, and ~6% in from each side.
- Provide burned-in or sidecar captions where the platform supports them, and always include surah and ayah references plus reciter attribution in the description.

---

### 10. Reference index — load what you need

| Document | Load it when |
| --- | --- |
| `quran-integrity` (below) | Always, before text or audio is chosen. |
| `prohibited-practices` (below) | Always, as a final gate before delivery. |
| `art-direction` (below) | Establishing the creative direction. |
| `visual-composition` (below) | Laying out the frame and text block. |
| `cinematography` (below) | Choosing or shooting footage, lensing, lighting. |
| `color-grading` (below) | Grading, palette, text-background separation. |
| `background-selection` (below) | Sourcing or generating backgrounds and assets. |
| `visual-styles` (below) | Picking a style, or keeping a batch consistent. |
| `quranic-typography` (below) | Any time Arabic text is rendered. Non-optional. |
| `translation-design` (below) | Any bilingual or translated video. |
| `motion-design` (below) | Animating text, camera, or background. |
| `transitions` (below) | Moving between verses, scenes, or sections. |
| `audio-engineering` (below) | Handling the recitation audio. |
| `synchronization` (below) | Aligning text to audio. |
| `social-media-standards` (below) | Targeting a specific platform or aspect ratio. |
| `accessibility` (below) | Captions, contrast, legibility, reduced motion. |
| `export-standards` (below) | Rendering and exporting. |
| `production-workflow` (below) | Start of every production. |
| `quality-assurance` (below) | Before every delivery. |
| `troubleshooting` (below) | Something looks, sounds, or times wrong. |
| `prompts` (below) | Translating a user request into a brief. |
| `production-briefs` (below) | Writing the brief itself. |

---

### 11. The twenty-one step workflow (summary)

Detailed in `production-workflow` (below). Never collapse steps 3, 4, 14–19.

1. Understand the request. 2. Assess your capabilities. 3. Verify the Quranic content. 4. Verify recitation authenticity and rights. 5. Establish creative direction. 6. Write the production brief. 7. Develop the visual concept. 8. Select assets. 9. Design the typography. 10. Establish synchronization. 11. Compose the scenes. 12. Implement motion. 13. Process audio if needed. 14. Produce a preview. 15. Inspect representative frames and transitions. 16. Review the whole video and audio if you can. 17. Identify defects. 18. Correct defects. 19. Re-check. 20. Export deliverables. 21. Report remaining limitations.

---

### 12. Acceptance gate

A production MUST NOT be delivered as finished while any of these is unresolved:

- Quranic text unverified, altered, or mismatched with its cited reference.
- Arabic rendering defective: broken joins, missing glyphs, clipped diacritics, tofu boxes.
- Recitation synthetic, misattributed, or of unestablished origin.
- Synchronization presented as verified when it is estimated.
- Music under recitation.
- Essential text outside the safe area or below the contrast floor.
- An asset whose usage rights you could not establish.
- Any claim in your report that does not match what you actually did.

Everything else — grade, palette, motion taste, pacing — is a quality judgement, reported with the scores in `quality-assurance` (below).

---

### 13. Final report format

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


---

# Part 2 - Integrity and priority

> Non-negotiable requirements. Read before any production decision.

## Quranic Integrity

> The highest-priority reference in this Skill. Nothing in art direction, motion, audio, or delivery may override anything here. If a requirement in this document cannot be satisfied, the production stops and the problem is disclosed.

### 1. Why this comes first

A Quran video carries revealed text and a human being's recitation of it. An error is not a bug to be patched after publication: a wrong letter, a wrong verse number, a swapped reciter, or a synthetic voice presented as a real one misinforms every viewer and misrepresents the Quran. Visual quality is worth nothing on top of a corrupted verse.

Treat Quranic text the way a careful typesetter of a printed mushaf treats it: as something to be transmitted exactly, never improved.

### 2. Sourcing the text

#### 2.1 Mandatory rules

- You MUST retrieve Quranic text from a reliable, verifiable source, or use text explicitly supplied by the user.
- You MUST NOT write Quranic text from memory, from recall of a translation, or from reconstruction. Model memory of Arabic orthography is unreliable at the diacritic level even when the words are right.
- You MUST record where the text came from — source name, endpoint or edition, and the retrieval date — and include it in the final report.
- When the user supplies text, you MUST show it back to them in the brief and ask them to confirm it, and you MUST NOT alter it.

#### 2.2 Acceptable sources

Any source that publishes a complete, verse-indexed Quranic text with stated provenance. Examples of the kind of source that qualifies:

- The Telawa public API: `https://telawa.org/api/v1/ayahs/{surah}/{ayah}` returns `textAr` (Uthmani, fully pointed), `textSimple` (simplified orthography), `ayahKey` (`surah:ayah`), `surahId`, `ayahNumber`, `juz`, `hizb`, `page`, and `sajda`. `https://telawa.org/api/v1/surahs/{id}` returns a whole surah. No key is required.
- The Telawa MCP server at `https://telawa.org/api/mcp`, tools `get_ayah`, `get_surah`, `search_quran`, for agents that speak MCP.
- Other established digital mushaf corpora and recognized Quran text APIs, provided you name the one you used.
- A mushaf image or PDF the user provides, read carefully, with the extracted text shown back for confirmation.

#### 2.3 Which orthography to display

- For a video intended to show the Quran as it is written, use the **Uthmani** text with full diacritics (`textAr` in the Telawa API).
- Use simplified orthography only when the user asks for it for a pedagogical reason, and label the choice in the brief.
- You MUST NOT mix the two inside one video, and MUST NOT display Uthmani text for one verse and simplified for the next because one was easier to render.
- Verse-end markers (U+06DD followed by Arabic-Indic digits, or a designed ornament) are optional, but if used they MUST carry the correct number and MUST be consistent across the video.

#### 2.4 Prohibited alterations

You MUST NOT, at any stage:

- Paraphrase, summarize, modernize, or "clarify" the text.
- Remove, add, or reposition diacritics (harakat, sukun, shadda, madda, small alif, small waw, small ya, idgham/iqlab marks, pause marks).
- Convert Uthmani spellings to modern spellings (for example `الصلوة` → `الصلاة`) or vice versa.
- Normalize Unicode in a way that changes the stored codepoints: NFC/NFKC passes, "smart" quote replacement, Arabic-letter folding (أ إ آ → ا), tatweel insertion or removal, and presentation-form conversion are all forbidden on Quranic text.
- Run spell-check, grammar correction, or autocorrect over it.
- Strip what looks like a stray character. Uthmani script contains marks that look like noise to software and are not.
- Re-type the text by hand when a copy exists.

#### 2.5 Integrity checks you can actually run

Before rendering, run at least these:

1. **Round-trip check.** Compare the string you are about to render, byte for byte, with the string you retrieved. Any difference is a defect until explained.
2. **Codepoint count.** Record the character length at retrieval and re-check it at render time. A silent drop usually means a sanitizer or a CSV/shell round-trip.
3. **Reference check.** Re-query the source with the surah and ayah numbers you are going to display on screen and confirm the text matches what you are showing. Catches off-by-one verse errors.
4. **Range check.** For a multi-verse video, confirm the verses are consecutive, in ascending order, with no gaps and no repeats, and that the last verse number does not exceed the surah's verse count.
5. **Boundary check.** Confirm each on-screen block begins at a verse start and ends at a verse end, unless you are deliberately splitting one verse across frames — which is allowed only at a legitimate phrase boundary (see §4).

### 3. Verse identification and attribution

- Every surah MUST be cited by number and by name. Transliterated names vary (`Al-Fatihah`, `Al-Fātiḥah`, `Al Fatiha`); pick one convention per video and keep it.
- A surah's **name** and its **meaning** are different things and MUST NOT be interchanged. "Al-Fatihah" is the name; "The Opening" is the meaning. Do not print a transliteration where a meaning belongs.
- Verse ranges MUST be written unambiguously: `2:255`, or `Surah Al-Baqarah 2:255`, or `Al-Kahf 18:1–10`. Avoid bare "verse 255".
- Where the video spans a juz, hizb, or page boundary, that fact MAY be shown but MUST be correct.
- If the production relies on a specific reading tradition (qira'ah/riwayah) — because the recitation follows it, or because the user asked — you MUST identify it (e.g. Hafs 'an 'Asim, Warsh 'an Nafi') and the displayed text MUST match that reading. You MUST NOT display Hafs text over a Warsh recitation, or vice versa; the differences are audible and visible.
- Verse numbering differs between some counting traditions. If the user cites a number that does not match your source, surface the discrepancy rather than silently picking one.

### 4. Verse boundaries and cutting

- You MUST NOT cut a verse mid-word, and MUST NOT cut the recitation mid-word.
- A long verse MAY be split across two or more on-screen blocks, but only at a legitimate pause: a waqf mark in the text, or the pause the reciter actually takes. If you cannot identify such a point, reduce the text size or extend the duration instead of splitting.
- A split MUST NOT isolate a fragment that reverses or distorts the meaning of the verse. The classic failure is showing a conditional or a negation without its completion. When in doubt, do not split.
- The recitation MUST NOT be truncated at the end of the video. Let the final word complete, then hold.
- Fading out over an unfinished word is a critical defect, not a stylistic choice.

### 5. Recitation authenticity

- The audio MUST be a genuine recording of a human reciter.
- You MUST NOT synthesize recitation with a TTS system, a voice-cloning model, a singing model, or any generative audio tool.
- You MUST NOT imitate, approximate, or "restore" a reciter's voice with a model, including filling a gap in a damaged recording.
- You MUST attribute the reciter by name. If you cannot establish who is reciting, you MUST NOT guess — either get the user to confirm or do not use the recording.
- You MUST NOT present a recording of one reciter under another's name, including when the two are commonly confused.
- If the recording's provenance cannot be established at all, stop and disclose. An unattributable recitation is not usable.
- Reciter metadata is available free from `https://telawa.org/api/v1/reciters` and from the MCP tool `list_reciters`.

### 6. Audio treatment limits

Detail in `audio-engineering.md`; the integrity floor:

- You MUST NOT add music, instrumentation, rhythmic beds, drones, or tonal pads under recitation. "Ambient background" that carries pitch is music.
- Non-musical, non-distracting natural ambience (wind, rain, sea) MAY be used at a very low level only if the user asks for it and it does not mask any syllable; if in doubt, leave it out. Many viewers consider any bed inappropriate — default to none.
- You MUST NOT pitch-shift, auto-tune, time-stretch, or re-time recitation, including small speed changes made to fit a duration target.
- You MUST NOT add reverb or spatial effects that change the apparent acoustic space of the recitation.
- You MUST NOT apply processing that audibly alters the reciter's timbre: heavy compression, aggressive EQ, exciters, de-essers set hard enough to lisp the sibilants.
- Loudness normalization, light transparent levelling, fades, and careful noise reduction are permitted.

### 7. Rendering Quranic text safely

- Quranic text MUST be rendered by a real text engine with Arabic shaping (HarfBuzz, a browser layout engine, a professional NLE's Arabic-capable text tool, or an equivalent). See `quranic-typography.md`.
- You MUST NOT ask an image-generation model to draw, inpaint, stylize, or "beautify" Quranic text, calligraphy, or verse markers. Generative models produce letter-shaped noise; it is unverifiable by construction.
- You MUST NOT use generated calligraphy as a substitute for, or decoration around, verified text.
- If a background image generated by a model contains text-like shapes resembling Arabic script, you MUST remove or replace that background.
- You MUST inspect the rendered Arabic at final resolution, zoomed in, and confirm: all letters joined correctly, all diacritics present and unclipped, no tofu boxes (□), no reversed or reordered words, no missing ligatures (especially lam-alif), verse markers correct.
- Checking the input string is not inspection. Only the rendered pixels count.

### 8. Translations

- Use an established, published translation of the meanings, named and attributed on screen or in the description.
- You MUST NOT generate your own translation and present it as an established one. If a machine translation is used for a language where no verified translation is available, it MUST be labelled as such, and this SHOULD be avoided entirely.
- You MUST NOT edit, abridge, or modernize a published translation's wording without saying so.
- A translation is a translation of meanings, not of the Quran. Phrase attributions accordingly ("Translation of the meaning by …").
- Translation text MUST be visually subordinate to the Arabic — see `translation-design.md`.
- Verified translations in several languages are available from `https://telawa.org/api/v1/translations` and via the `get_ayah` MCP tool with a `language` parameter.

### 9. Respectful presentation

- No human or animal depiction may be placed so as to appear to illustrate, embody, or act out a verse.
- No imagery of idols, crosses, religious iconography of other traditions, nudity, immodest clothing, alcohol, gambling, or anything the viewer would read as disrespectful near Quranic text.
- No commercial product, logo, brand, political symbol, or campaign slogan in frame with the verse.
- No overlaying of Quranic text on a face, a person's body, or a living creature.
- No comedic, ironic, or sensational framing; no "shocking verse" style hooks; no countdown or challenge formats applied to recitation.
- Branding MUST be minimal: at most a small, static mark at low opacity, never animated, never over the text, and omitted entirely where it would crowd the frame.
- The text's own legibility outranks any decorative frame, border, or ornament placed around it.

### 10. Usage rights

For every asset, record in the report: **what it is, where it came from, and on what basis you may use it.**

| Asset | What to verify |
| --- | --- |
| Recitation recording | Who recites, who published it, and whether the licence or permission covers redistribution in video. Many recordings are freely distributable for non-commercial use; many are not. |
| Translation | Copyright status of the specific edition. Several modern translations are fully copyrighted. |
| Font | Licence terms for embedding and for video rendering. Quran-specific fonts often carry conditions on modification and redistribution. |
| Video footage / photographs | Licence and attribution requirements; stock licences differ for monetized channels. |
| Music / ambience | Not usable under recitation at all. |
| AI-generated imagery | The generating tool's terms, and whether the output may be published commercially. |

- Where rights cannot be established, you MUST NOT use the asset. Substitute something whose licence is clear.
- "Found on the internet" is not a basis. "Credited in the description" is not a licence.
- Keep the attribution text with the project files so a later re-export does not lose it.

### 11. When to stop

Stop the production, report, and ask the user — do not proceed approximately — when:

- The text cannot be retrieved from a verifiable source and the user has not supplied it.
- The retrieved text does not match the requested surah/ayah numbers.
- The rendered Arabic shows any defect you cannot fix.
- The reciter cannot be identified, or the recording's authenticity is doubtful.
- The recitation appears to be synthetic.
- The requested reading tradition does not match the available text or audio.
- Rights for a required asset cannot be established.
- The user asks for something this document prohibits. Explain which rule applies and offer the nearest acceptable alternative.

### 12. Verification checklist

Copy this into the production record and fill it in. Every line must be `pass` before export.

```text
[ ] Text retrieved from named verifiable source (source + date recorded)
[ ] Text not written from memory at any point
[ ] Orthography consistent (Uthmani / simplified) and declared
[ ] Byte-for-byte match between retrieved string and rendered string
[ ] Surah name, surah number, ayah numbers re-queried and confirmed
[ ] Verse order consecutive, no gaps, no duplicates, within surah length
[ ] All on-screen blocks begin and end at legitimate boundaries
[ ] Reading tradition identified where relevant; text matches audio
[ ] Recitation is an authentic human recording from a named reciter
[ ] No synthetic, cloned or imitated voice anywhere in the mix
[ ] No music under recitation
[ ] No pitch, speed, or timbre alteration of recitation
[ ] Recitation complete; no truncated word at any cut or at the end
[ ] Rendered Arabic visually inspected at full resolution, zoomed
[ ] No generated calligraphy, no text-like artifacts in backgrounds
[ ] Translation (if any) is a named published edition, attributed
[ ] Imagery reviewed for respectfulness; no prohibited content
[ ] Usage rights recorded for every asset
```


## Prohibited Practices

> The final gate. Read this list before delivering anything. A single unresolved item here blocks delivery, regardless of how good the rest of the production is.

Each entry states the prohibition, why it exists, how to detect it, and what to do instead.

### 1. Content integrity

#### 1.1 Fabricated or altered Quranic text — PROHIBITED
Writing verses from memory, reconstructing them, paraphrasing, re-typing, or letting a sanitizer alter them.
**Detect:** compare the rendered string byte-for-byte against the retrieved source; re-query by surah:ayah.
**Instead:** retrieve from a verifiable source and carry the exact string through the pipeline. See `quran-integrity.md` §2.

#### 1.2 Generated Quranic calligraphy — PROHIBITED
Any Arabic text drawn by an image model: as the verse itself, as "decorative calligraphy", as a watermark, or inside a generated background.
**Detect:** look for letter-like shapes in generated imagery; check whether any text layer came from a diffusion tool rather than a font.
**Instead:** render text with a real font and shaping engine; regenerate or crop backgrounds that contain script-like artifacts.

#### 1.3 Silent normalization — PROHIBITED
Unicode normalization, letter folding, tatweel manipulation, diacritic stripping, smart-punctuation substitution, or spell-check applied to Quranic text.
**Detect:** codepoint count and hash at retrieval vs. at render.
**Instead:** disable all text processing on this field; treat it as binary.

#### 1.4 Incorrect verse attribution — PROHIBITED
Displaying a surah name, surah number, or ayah number that does not match the text shown; showing a surah's transliterated name where its meaning belongs.
**Detect:** re-query the source using the numbers you print on screen.
**Instead:** derive the on-screen reference from the same record as the text.

#### 1.5 Mismatched reading tradition — PROHIBITED
Showing Hafs text over a Warsh recitation, or any other mismatch between the displayed orthography and the recited reading.
**Detect:** listen for the known divergence points; confirm the recording's riwayah.
**Instead:** source the text for the actual reading, or change the recording.

#### 1.6 Verse cuts that distort meaning — PROHIBITED
Splitting a verse mid-word, isolating a negation or a conditional from its completion, or ending the video on an unfinished phrase.
**Detect:** read every on-screen block aloud as a standalone sentence.
**Instead:** split only at a waqf or at the reciter's actual pause; otherwise reduce size or lengthen the shot.

#### 1.7 Unverified translations presented as authoritative — PROHIBITED
Your own translation, an unlabelled machine translation, or an edited published translation shown as if it were an established edition.
**Detect:** can you name the translator and edition? If not, it fails.
**Instead:** use a named published translation and attribute it; if none exists for the language, say so rather than inventing one.

### 2. Audio

#### 2.1 Artificial recitation — PROHIBITED
TTS, voice cloning, singing models, style transfer, or any generated audio presented as recitation — including a few words patched into a real recording.
**Detect:** know the provenance of every second of audio in the mix.
**Instead:** use an authentic recording; if it is damaged, choose another.

#### 2.2 Music under recitation — PROHIBITED
Instrumental beds, pads, drones, rhythmic loops, "cinematic" risers, anything with pitch or tempo beneath the verse.
**Detect:** solo the non-recitation tracks; if anything is audible and tonal, it fails.
**Instead:** silence. Natural non-tonal ambience at a very low level only if the user explicitly asks.

#### 2.3 Distorting the recitation — PROHIBITED
Pitch shift, time stretch, speed change, auto-tune, added reverb, heavy compression, aggressive EQ, exciters, or any processing that changes the reciter's timbre.
**Detect:** A/B against the source at matched loudness.
**Instead:** gain, transparent levelling, gentle broadband noise reduction, fades. Nothing else.

#### 2.4 Truncated recitation — PROHIBITED
Cutting the tail of a word, clipping the final verse, or hard-cutting to silence at the end of the file.
**Detect:** listen to the last two seconds; look at the waveform tail.
**Instead:** let the phrase complete, hold 0.5–2 s, then fade.

### 3. Synchronization

#### 3.1 Fabricated timing data — PROHIBITED
Inventing timestamps, interpolating word timings from a verse duration, estimating from syllable counts, or copying timings from a different recording of the same verse.
**Detect:** ask where each timestamp came from. "Calculated" is not a source.
**Instead:** verified timing data, or validated forced alignment, or verse-level sync.

#### 3.2 Estimated sync presented as verified — PROHIBITED
Labelling automatic or approximate alignment as "synced" without qualification.
**Instead:** state the method in the report: verified timings / automatic alignment validated at N points / verse-level manual.

#### 3.3 Word-level animation on unreliable timings — PROHIBITED
Per-word highlighting or reveals that drift from the audio.
**Detect:** check the first, middle, and last word of several verses against the waveform.
**Instead:** fall back to verse-level. Correct and plain beats clever and wrong.

### 4. Typography

#### 4.1 Broken Arabic rendering — PROHIBITED
Disconnected letters, isolated forms in medial positions, reversed word order, missing lam-alif ligature, tofu boxes, dropped glyphs.
**Detect:** zoom to 200% on the final render and read the text.
**Instead:** use a shaping-capable renderer and a font with full Uthmani coverage.

#### 4.2 Clipped or missing diacritics — PROHIBITED
Marks cut by a container edge, a frame edge, a safe-area crop, the line above, or a mask; marks absent because the font lacks them.
**Detect:** inspect the tallest and lowest marks in the block at full resolution.
**Instead:** line height 1.8–2.4×, padding ≥ 0.5× font size, a font that carries the marks.

#### 4.3 Distorted glyphs — PROHIBITED
Non-uniform scaling, skew, faux bold, faux italic, outline-only text, warping along a path, 3D extrusion, or envelope distortion of Quranic text.
**Instead:** choose the right weight from the font family; resize uniformly.

#### 4.4 Artificial fitting — PROHIBITED
Tatweel insertion to justify, negative or positive letter-spacing, horizontal condensation, or forced word-wrap mid-word to make text fit.
**Instead:** smaller size, phrase split at a legitimate pause, or a longer shot.

#### 4.5 Readability-destroying decoration — PROHIBITED
Gradient fills, stacked glow and shadow, textured fills, embossing, animated strokes, heavy ornamental frames pressed against the glyphs, or text placed over high-frequency detail.
**Detect:** measure contrast under the glyphs; view at mobile size; squint test.
**Instead:** solid fill, one subtle scrim or soft shadow if needed, quiet background area.

### 5. Image and motion

#### 5.1 Distracting effects — PROHIBITED
Particles, bokeh sparkles, light leaks, lens flares, film-burn transitions, glitch, strobe, speed ramps, zoom punches, camera shake, anything that pulls the eye off the verse.
**Instead:** slow drift, long dissolves, nothing else.

#### 5.2 Flashing and rapid cuts — PROHIBITED
Luminance changes above ~10% per 100 ms, cuts faster than ~1.5 s, or strobing patterns. These are both disrespectful in this context and an accessibility hazard.

#### 5.3 Disrespectful or inappropriate imagery — PROHIBITED
Human or animal figures appearing to enact the verse, text over faces or bodies, religious iconography of other traditions, nudity or immodesty, alcohol, gambling, idols, political or commercial symbols, or anything sensational.
**Detect:** review every frame that holds text, plus all generated imagery, before export.

#### 5.4 Unreviewed generated imagery — PROHIBITED
Shipping AI-generated backgrounds without inspecting them for malformed architecture, impossible geometry, extra limbs, warped text, duplicated motifs, or inappropriate symbolism.
**Instead:** inspect at full resolution; regenerate or discard.

#### 5.5 Excessive branding — PROHIBITED
Animated logos, large watermarks, channel idents over the verse, subscribe animations, end-screen clutter, or any branding that competes with the text.
**Instead:** one small static mark, low opacity, outside the text area, or none.

### 6. Framing and claims

#### 6.1 Misleading religious claims — PROHIBITED
Asserting rewards, rulings, outcomes, or interpretations not present in the source material; "this verse will change your life"; fabricated hadith; invented virtues of a surah; claims about a verse's occasion of revelation without a cited source.
**Instead:** present the verse, the reference, the reciter, and the translation. Nothing more is needed.

#### 6.2 Clickbait and engagement bait — PROHIBITED
Shock thumbnails, countdowns, "don't skip", artificial urgency, comment bait, misleading titles, or sensational text overlays.

#### 6.3 Copyright infringement — PROHIBITED
Using recitation, translations, fonts, footage, or photographs without an established basis.
**Detect:** the rights table in `quran-integrity.md` §10 must be complete.

#### 6.4 False claims of production or verification — PROHIBITED
Saying a video was rendered, inspected, reviewed, or exported when it was not; describing frames you have not seen; reporting a QA checklist you did not run; implying cross-model compatibility you did not test.
**Instead:** report your capability level and name every gap. An honest plan is a good deliverable; a false claim of completion is a failure.

#### 6.5 Publishing with unresolved critical defects — PROHIBITED
Delivering while any critical defect in `quality-assurance.md` is open, or while any item in this document is unresolved.
**Instead:** fix it, or hand the production back with the defect named.

### 7. One-screen summary

```text
NEVER: text from memory · altered text · generated calligraphy · wrong verse numbers
NEVER: synthetic recitation · music under recitation · pitch/time/timbre changes
NEVER: invented timestamps · estimated sync called verified
NEVER: broken joins · clipped diacritics · stretched or skewed glyphs · tatweel fitting
NEVER: particles · flares · strobing · fast cuts · motion on glyphs
NEVER: disrespectful imagery · text over faces · loud branding · clickbait
NEVER: unlicensed assets · unverifiable claims · delivery with a critical defect open
```


---

# Part 3 - Art direction and image

> How the frame is designed, shot, lit, graded and sourced.

## Professional Art Direction

> How to decide what a Quran video looks like, and how to keep that decision coherent from the first frame to the last. Composition mechanics live in `visual-composition.md`; camera and light in `cinematography.md`; palette in `color-grading.md`.

### 1. The governing idea

A Quran video has one subject: the verse and its recitation. Art direction exists to make that subject legible, dignified, and uncrowded. Every element in the frame must earn its place by serving that, and anything that merely decorates is a liability.

Before choosing a palette or a background, write one sentence that the whole video obeys. Examples:

- "Dawn light over still water; the verse floats in the sky's empty half."
- "A single column of light on a plastered wall; text in the shadow side."
- "Paper and ink; nothing moves but the grain."

If you cannot write that sentence, you do not yet have a direction — you have a template. Produce the sentence first; it resolves nine out of ten later decisions and keeps a batch of videos consistent.

### 2. Visual hierarchy

Rank every element and design to that ranking:

1. Quranic text.
2. Translation, if present.
3. Verse reference and reciter credit.
4. Background image or footage.
5. Any ornament, rule, or frame.
6. Branding.

Enforcement rules:

- Rank 1 MUST have the highest local contrast in the frame. If something else does — a bright sky, a specular highlight, a logo — fix the background, not the text.
- Rank 1 SHOULD be the largest text in the frame by a clear margin: Arabic set 1.6–2.2× the translation's optical size.
- No element of rank 4–6 may touch, overlap, or sit within half a text-height of rank 1.
- Nothing of rank 5–6 may move while rank 1 is on screen.
- If an element cannot be assigned a rank, remove it.

### 3. Composition principles at direction level

(Measurements and layout grids: `visual-composition.md`.)

**Negative space** is the main tool. Quranic text needs air around it, both for readability and for register: crowding reads as cheap. Target 55–75% of the safe area as quiet space in a vertical format.

**Balance** — prefer a calm, stable arrangement: text block centred horizontally, placed in the lower-middle or upper-middle third, with the visual weight of the background opposing it. Avoid diagonal tension, dutch angles, and off-kilter framing; they add drama this subject does not want.

**Alignment** — one alignment system per video. Arabic is right-aligned or centred; translation follows the same axis. Mixed alignment between verses is a defect, not variety.

**Contrast** — build separation by luminance first, colour second. Two colours at the same lightness never separate well, especially after platform compression.

**Depth** — one soft layer of depth is enough: a defocused background, a gentle atmospheric gradient, or a texture that falls off. Avoid stacked parallax planes, fake 3D, and heavy vignettes.

**Visual rhythm** — in a multi-verse video, vary the background subtly between verses (a different part of the same scene, a slightly different light) while keeping the text position, size, and treatment identical. The eye should not have to re-find the text at every verse.

**Subject isolation** — the text is the subject, so isolate it: lower the local detail, lower the local contrast, or lower the local saturation behind it. A 10–25% darkening scrim with a soft 200–400 px falloff is the standard, invisible solution.

### 4. Background complexity budget

Judge the area that sits behind the text, not the whole frame:

| Behind-text detail | Verdict |
| --- | --- |
| Flat colour, gradient, or heavy bokeh | Ideal |
| Smooth sky, still water, plaster, sand, fog | Good |
| Soft foliage, distant architecture, slow clouds | Acceptable with a scrim |
| Branch structure, ripples, crowd, tilework, strong patterning | Reject or reframe |
| Moving high-contrast edges crossing the text | Reject |

A practical test: blur a copy of the frame by ~2% of frame height and look at the text area. If the blurred version still shows strong light/dark variation there, the text will fight it.

### 5. Lighting direction

- Soft, directional light reads as considered; flat frontal light reads as stock footage.
- Golden hour, blue hour, overcast, and single-source interior light all work. Midday sun rarely does.
- Keep the brightest part of the frame away from the text block, ideally diagonally opposite.
- Highlights MUST be controlled: no clipped white areas inside or adjacent to the text block.
- Atmospheric perspective (haze, dust, mist separating foreground from distance) is the cheapest way to add depth without adding detail — use it where the footage allows.

### 6. Emotional restraint

The register is dignified, calm, spacious. Concretely:

- No swelling drama: no fast pushes, no rising intensity curve across the video, no "reveal".
- No sentimentality: no soft-focus romantic grading, no warm-glow filters pushed past plausibility.
- No urgency: no fast cutting, no kinetic typography, no countdowns.
- No spectacle: no volumetric god-rays, no particle storms, no hyper-real 8K clichés.
- Silence and stillness are allowed and often correct. A static frame held for twelve seconds under a verse is a legitimate, professional choice.

### 7. Cinematic storytelling without illustration

A Quran video does not dramatize the verse. It does not cast, stage, or illustrate it. What it can do is hold an environment that supports attention — a landscape, a light, a texture — while the recitation is heard.

- You MUST NOT create imagery that depicts the events, people, or figures of a verse.
- You MUST NOT cut imagery to "match" words literally (a storm on the word storm). It reads as illustration and distorts reading.
- You MAY shape the video's arc through light and time: night into dawn across a long surah, interior into open sky, close texture into wide landscape. Keep it slow and let it serve pacing rather than meaning.
- Opening and closing frames SHOULD be quiet: surah name and reference at the start, reciter credit and source at the end, no animation beyond a fade.

### 8. Avoiding generic AI aesthetics

Named failure modes, all common and all recognisable to viewers:

- **Over-rendered glow.** Everything lit from everywhere, halos on every edge, unnaturally even exposure.
- **Plastic surfaces.** Impossibly smooth marble, wet-look everything, uniform micro-contrast.
- **Symmetry addiction.** Perfectly symmetrical arches, mosques, corridors, repeated every verse.
- **Detail noise.** Ornament filling every pixel, meaningless geometric filigree, tilework without structure.
- **Saturated teal-and-gold.** The default "Islamic video" grade; instantly dates the work.
- **Template repetition.** Identical composition, identical motion, identical transition, verse after verse, batch after batch.

Remedies: fewer elements, lower saturation, real reference imagery, an actual light direction, asymmetry with purpose, and one deliberate variation per verse within a fixed layout.

### 9. Typography as art direction

Choose the Arabic font for the register, then design around what it needs (full rules in `quranic-typography.md`):

- A traditional Naskh or Uthmani face suits manuscript, architectural, and classical directions.
- Keep one Arabic face per video. Mixing Quranic faces looks like a mistake, because it is one.
- Line length drives everything: decide the maximum characters per line before choosing the size, then choose the background crop to leave room for that block.
- If the typography has to shrink below the legibility floor to fit your composition, the composition is wrong, not the typography.

### 10. Measurable direction targets

Defaults for a vertical (9:16) single-verse video; adapt with a stated reason.

| Property | Target |
| --- | --- |
| Arabic cap-equivalent height | 4.5–7% of frame height |
| Text block width | 70–86% of frame width |
| Text block area (Arabic + translation) | 25–45% of the safe area |
| Quiet space | ≥ 55% of the safe area |
| Text/background contrast under glyphs | ≥ 4.5:1, aim 7:1 |
| Background movement | ≤ 6% scale or pan over the whole shot |
| Per-verse hold | ≥ 2.5 s, or recitation length + 0.3 s, whichever is longer |
| Elements in frame beyond text, reference, background | ≤ 1 |
| Distinct fonts | ≤ 2 (one Arabic, one Latin) |
| Distinct hues in the grade | ≤ 3 |

### 11. Direction brief template

```text
ONE SENTENCE:       <the governing idea>
STYLE:              <from visual-styles.md, or described>
PALETTE:            <2-3 hues, with the text colour and its contrast ratio>
LIGHT:              <source, direction, time of day, quality>
BACKGROUND:         <what it is, where the quiet area sits>
TEXT PLACEMENT:     <position, alignment, size as % of frame height>
MOTION:             <background drift, text entrance, transition type and duration>
PACING:             <per-verse hold, total duration>
OPEN / CLOSE:       <what the first and last 2 seconds show>
WHAT IS NOT IN IT:  <the effects and elements deliberately excluded>
```

### 12. Acceptance criteria

- The governing sentence is written and the video visibly obeys it.
- The verse is unambiguously the brightest, largest, most contrasted element.
- Nothing of rank 4–6 intrudes on the text block.
- Behind-text detail passes the blur test.
- No item from §8 is present.
- All §10 targets met, or each departure explained.
- A viewer at arm's length on a phone can read the verse without effort.


## Visual Composition

> Frame geometry, text placement, and layout mechanics. Creative direction is in `art-direction.md`; platform crops in `social-media-standards.md`.

### 1. Build the frame from the safe area outwards

Never compose on the full frame. Compose inside the safe area, then let the background fill the rest.

Default safe insets, as a fraction of frame width/height:

| Aspect | Top | Bottom | Left/Right |
| --- | --- | --- | --- |
| 9:16 (Shorts, Reels, TikTok) | 12% | 20% | 6% |
| 4:5 (feed) | 8% | 12% | 6% |
| 1:1 (feed) | 8% | 10% | 6% |
| 16:9 (YouTube) | 5% | 8% | 5% |

The bottom inset on 9:16 is large because platform UI (captions, handles, action buttons) lives there. Verify current values when the platform matters — see `social-media-standards.md` §2.

Rules:

- All Quranic text, translation, references, and credits MUST sit inside the safe area.
- Diacritics count as text. Measure the inset from the top of the highest mark and the bottom of the lowest, not from the baseline box.
- Background subject matter MAY extend to the frame edge; nothing legible may.

### 2. Vertical placement

For a single text block in 9:16, the lower-middle band reads best: the block's optical centre between 52% and 68% of frame height. It keeps text clear of the top UI, clear of the bottom UI, and in the natural reading zone of a phone held in one hand.

Alternatives, each with a condition:

| Placement | Block centre | Use when |
| --- | --- | --- |
| Lower-middle (default) | 52–68% | Background has interest at the top. |
| Upper-middle | 32–45% | Background has interest at the bottom (water, sand, road). |
| Centred | 46–54% | Minimal or abstract backgrounds only. |
| Thirds split | Arabic 38–52%, translation 60–72% | Bilingual with long translations. |

In 16:9, centre the block horizontally and place it either centred vertically on a minimal background, or in the lower third over a landscape with sky above.

One placement per video. Moving the text block between verses forces the viewer to re-find it and is a readability defect.

### 3. Horizontal measure and line breaking

- Arabic text block width: 70–86% of frame width in 9:16; 50–70% in 16:9.
- Target 28–45 Arabic characters per line including diacritics for 9:16. Fewer than ~20 produces ragged, choppy lines; more than ~55 shrinks the text below the legibility floor.
- Lines MUST break at word boundaries. Never mid-word, never with a hyphen, never with tatweel justification.
- Prefer 2–4 lines per block in 9:16, 1–3 in 16:9. Five or more lines of Uthmani text with diacritics stops being readable at phone size.
- Ragged-left (for right-aligned Arabic) is normal and correct. Do not force justification.
- Break where the phrase breaks when you can: align line ends with waqf marks or the reciter's pauses. A line that ends mid-phrase is harder to read and harder to sync.

### 4. Alignment

- Arabic: right-aligned for multi-line blocks; centred is acceptable for one or two short lines and for a symmetrical composition. Never left-aligned.
- Translation: match the Arabic's axis — left-aligned for Latin scripts under a right-aligned Arabic block looks wrong unless both are centred. Centring both is the safest bilingual choice.
- Verse reference and reciter credit: aligned to the same axis as the text block, not floated to a random corner.
- Optical alignment beats metric alignment: Arabic blocks often look misaligned when mathematically correct because of the right-hand stroke ends. Nudge by eye, up to ~0.5% of frame width, and keep the nudge constant across verses.

### 5. Vertical rhythm inside the block

- Line height for Uthmani with full diacritics: 1.8–2.4× the font size. Below 1.7× marks begin to collide.
- Space between the Arabic block and the translation: 1.0–1.6× the Arabic font size. Less and they read as one paragraph; more and the pair stops reading as a unit.
- Space between the translation and the reference line: 0.8–1.2× the translation size.
- Keep these ratios identical across every verse in a video and across a batch.

### 6. Grid and consistency

Define a grid once, in fractions of frame height, and hold it:

```text
9:16 default grid (fractions of frame height)
0.00 ─ frame top
0.12 ─ safe top
0.20 ─ surah reference line (small, 1.6-2.0% height)
0.38 ─ Arabic block top
      Arabic block: 2-4 lines, 4.5-7% height per line, leading 2.0x
0.62 ─ Arabic block bottom
0.66 ─ translation block top (2.2-3.2% height, leading 1.4x)
0.76 ─ translation block bottom
0.80 ─ safe bottom
1.00 ─ frame bottom
```

Numbers shift with verse length; the *order and the gaps* must not. When a verse is long, grow the block symmetrically around its optical centre rather than pushing it down into the UI zone.

### 7. Balance and weight

- Oppose the text block with the background's weight: text low, interest high; text right-aligned, visual mass left.
- Avoid placing the text over the background's strongest line (horizon, wall edge, branch). Either move the text or recrop so the line passes through the quiet part of the frame.
- Horizon placement: keep it out of the exact middle and out of the text block. 1/3 or 2/3 height both work.
- A single off-centre element (a tree, a minaret, a shaft of light) balances a centred text block better than a symmetrical background does.

### 8. Depth

Build at most three planes:

1. **Background** — the environment, usually defocused or atmospheric.
2. **Separation** — the scrim, gradient, or light fall-off that isolates the text.
3. **Text** — perfectly sharp, never blurred, never motion-blurred.

The separation plane is the one people skip. Options, in order of invisibility:

- A radial or linear gradient of black at 10–25% opacity, feathered over 200–400 px, centred on the text block.
- A background blur increase of 20–40% in the text region (only on footage that is already soft).
- A luminance reduction of the background region by 15–30% in the grade.
- A soft drop shadow on the text: 0 px offset, 8–24 px blur, 25–45% opacity, matching the background's dark tone rather than pure black.

Never use: hard-edged boxes behind text, full-frame darkening that flattens the image, text strokes, double shadows, or glow.

### 9. Contrast measurement

Measure, do not eyeball:

1. Export the frame at full resolution.
2. Sample the darkest and lightest pixels within the glyph bounding box region of the background.
3. Compute the WCAG contrast ratio of the text colour against both.
4. The **worse** of the two MUST be ≥ 4.5:1. Aim ≥ 7:1 for Arabic with fine diacritics.

Do this for the first, middle, and last frame of every shot, because moving footage changes what is behind the text.

### 10. Multi-verse and long-form layout

- Fix the layout once; vary only the background.
- A long surah SHOULD be chaptered by background change every 4–8 verses, not every verse.
- Keep a persistent, small reference line (e.g. `Al-Kahf 18:10`) and update only its numerals; this orients viewers who join mid-video.
- For continuous recitation, prefer cross-dissolving backgrounds under a continuously-positioned text block over cutting both at once.

### 11. Common composition failures

| Failure | Fix |
| --- | --- |
| Text in the bottom 20% of a 9:16 frame | Move the block up; it is under the platform UI. |
| Text centred on a busy frame centre | Recrop to put quiet pixels behind the block. |
| Five or more lines of Arabic | Split at a waqf, or lengthen the shot and show fewer lines. |
| Text position jumping between verses | Lock the grid. |
| Diacritics touching the line above | Raise leading to 2.0×+. |
| Justified Arabic with stretched letters | Use ragged-left. |
| Horizon cutting through the text | Recompose. |
| Logo in the same visual zone as the verse | Move it outside the text area or delete it. |
| Translation as large as the Arabic | Set the Arabic 1.6–2.2× larger. |

### 12. Acceptance criteria

- Every legible element inside the safe area, diacritics included.
- One text placement, one alignment system, one leading ratio, across the whole video.
- Lines break at word boundaries, preferably at phrase boundaries.
- Contrast ≥ 4.5:1 measured at three frames per shot.
- Three planes at most; text perfectly sharp.
- Quiet space ≥ 55% of the safe area.
- The same frame, viewed at 1/4 size, still reads clearly.


## Cinematography

> Choosing, shooting, or generating the moving image behind the verse: lens, camera, light, exposure, and movement. Palette and grading are in `color-grading.md`; sourcing and licensing in `background-selection.md`.

### 1. What the image has to do

The image has one job: hold attention without taking it. That makes Quran-video cinematography a discipline of subtraction — long lenses, slow moves, soft light, simple subjects, and a deliberately empty region where the text will sit.

Design the shot around the text block from the start. A beautiful frame with no quiet area is unusable, and cropping into it later costs resolution and recomposes badly.

### 2. Shot selection

Prefer, in rough order of reliability:

1. **Sky, cloud, horizon** — large smooth areas, natural quiet zone, easy contrast control.
2. **Still or slow water** — reflective, low detail, slow natural motion.
3. **Desert, dune, sand texture** — minimal, warm, strong directional light.
4. **Plaster, stone, textile texture** — abstract, controllable, no literal reading.
5. **Architectural detail, shallow depth** — a column, an arch edge, a lattice shadow, defocused.
6. **Foliage in soft wind, long lens** — only when heavily defocused.
7. **Night sky, stars** — excellent for text contrast; beware of compression noise.

Avoid: crowds, roads, vehicles, interiors with signage, recognisable people, anything with on-screen text, time-lapse of fast clouds, drone pushes over cities, and any shot where the frame's interest is exactly where the text goes.

### 3. Lens and perspective

- Longer focal lengths (equivalent 50–200 mm) compress and simplify; they are the default.
- Wide angles (< 24 mm equivalent) add geometry, distortion, and detail at the edges; use only for architecture with a clean sky area, and keep verticals straight.
- Depth of field: background bokeh behind the text is ideal. Target the text region to be out of focus by enough that no edge inside it is sharp.
- You MUST NOT apply a synthetic "cinematic blur" that blurs the text or bleeds over its edges. Separate the planes in compositing instead.
- Avoid heavy anamorphic flares, strong vignettes, and visible lens distortion; they read as effect, not as image.

### 4. Camera movement

- The default is **no movement**, or a drift so slow it is felt rather than seen.
- Acceptable: a 2–6% scale push or pull across the whole shot; a pan of 2–5% of frame width across the whole shot; a near-static locked tripod shot with natural motion in the subject (water, cloud, light).
- Movement MUST be linear or very gently eased, continuous, and in one direction for the whole shot. No reversals, no stops, no accelerations.
- You MUST NOT use: handheld shake, simulated shake, speed ramps, whip pans, orbits, zoom punches, or any move timed to a word.
- Drone footage is acceptable only if it is slow, high, and stable; descent-and-reveal moves are not.
- If the footage moves and the text is static, verify that no high-contrast edge crosses the text block at any point during the shot — check the first, middle, and last frames at minimum.

### 5. Light

| Light condition | Use | Notes |
| --- | --- | --- |
| Golden hour, low sun | Excellent | Warm, directional, long shadows, controlled highlights. |
| Blue hour, dusk | Excellent | Low contrast, deep blues, text reads brightly. |
| Overcast, soft | Good | Flat but clean; add contrast in the grade. |
| Single window / shaft | Excellent | Natural isolation; place text in the shadow side. |
| Night, ambient | Good | Watch noise; prefer clean sources. |
| Midday sun | Poor | Hard shadows, clipped highlights, flat colour. |
| Mixed artificial | Poor | Colour casts fight the grade. |

Rules:

- Keep the brightest region of the frame away from the text block, ideally diagonally opposite.
- No clipped highlights inside or adjacent to the text block. Check with a false-colour or zebra view if your tool has one; otherwise sample pixel values and keep them below ~235/255 in the text region.
- Preserve shadow detail where text sits on a dark area: the text region SHOULD stay above ~12/255 so the text's shadow still separates it.
- Light direction MUST be consistent between shots in the same video. Switching from backlit dawn to flat noon between verses breaks the whole.

### 6. Exposure and dynamic range

- Expose so the text region sits in the middle-to-lower midtones (roughly 25–45% luminance) for light text, or the upper midtones (60–80%) for dark text.
- Protect the highlights; recover shadows. A slightly dark frame with headroom beats a bright frame with clipped sky.
- When mixing sources, match exposure and contrast before grading. Mismatched midtones between verses look like different videos stitched together.
- Avoid dynamic exposure changes within a shot (auto-exposure pumping in source footage is a common defect — check for it and reject the clip).

### 7. Frame rate and motion rendition

- Choose one frame rate for the whole project: 24, 25, or 30 fps for standard delivery; 50/60 fps only if the platform target benefits and the source supports it.
- You MUST NOT mix frame rates in a timeline without proper conversion; it produces judder that is very visible on slow pans.
- Source footage at a higher rate MAY be slowed, but only by a whole-number factor with real frames (60→30 at 50% is clean; 30→24 at 80% is not).
- You MUST NOT apply optical-flow or frame-blending time remapping to footage behind text — the artifacts appear exactly at high-contrast edges.
- Avoid shutter-angle artifacts: footage shot at very high shutter speeds looks stuttery on slow moves; prefer naturally motion-blurred source.

### 8. Resolution and sourcing quality

- Source at or above the delivery resolution. Upscaling beyond ~1.3× shows on text-adjacent edges and in gradients.
- For a 1080×1920 deliverable, source at least 1920×1080 (cropped vertically loses half the width — prefer natively vertical or 4K horizontal to crop from).
- For 2160×3840, source 4K vertical or 6K/8K horizontal.
- Prefer 10-bit or at least high-bitrate 8-bit sources. Skies and gradients band badly in low-bitrate 8-bit, and banding behind text is very visible after platform re-encoding.
- Reject footage with: visible compression blocking, banding in gradients, heavy noise, watermarks, burned-in logos, or on-screen text in any language.

### 9. Generated footage and stills

When the background comes from a generative tool (see `background-selection.md` for the full inspection list):

- Specify the quiet region in the prompt ("large empty sky in the upper half", "plain plaster wall occupying the lower two-thirds").
- Specify light direction, time of day, lens length, and a low level of detail.
- You MUST NOT ask for Arabic text, calligraphy, or Quranic verses in the image.
- Inspect at full resolution for malformed architecture, impossible geometry, repeating motifs, warped horizon lines, text-like artifacts, and inappropriate symbolism. Regenerate rather than patch.
- For stills animated with a slow push, generate at 1.3–1.5× the delivery resolution so the push does not upscale.
- Generated video often has temporal artifacts: morphing textures, drifting detail, flickering edges. Watch the full clip before committing, not a thumbnail.

### 10. Continuity across a video

- One light direction, one time of day band, one grade, one lens character.
- One frame rate, one resolution, one aspect ratio.
- If the video deliberately travels through time (night to dawn across a long surah), make the progression monotonic and slow; never jump back.
- Background changes SHOULD occur on recitation pauses, not mid-verse.

### 11. Common cinematography failures

| Failure | Cause | Fix |
| --- | --- | --- |
| Text unreadable over the sky mid-shot | Camera move brought a cloud edge behind it | Reframe, slow the move, or add a scrim |
| Visible banding behind text | Low-bitrate 8-bit gradient | Higher-quality source, light grain, higher export bitrate |
| Judder on a slow pan | Mixed frame rates or wrong conversion | Conform everything to one rate |
| Frame looks "stock" | Flat light, mid-length lens, centred subject | Longer lens, directional light, asymmetric frame |
| Shot interest competes with text | Composed before placing the text | Design the quiet area first |
| Mismatched verses | Clips from different sources | Match exposure and grade, or use one source |
| Soft text | Text layer scaled or blurred with the background | Render text at native resolution, on its own layer |

### 12. Acceptance criteria

- A deliberate quiet region exists where the text sits, verified at the first, middle, and last frame of each shot.
- No clipped highlights and no crushed blacks in the text region.
- Camera movement ≤ 6%, one direction, constant speed, for the whole shot.
- One frame rate, no conversion artifacts, no optical-flow retiming behind text.
- Source resolution ≥ delivery resolution; no visible compression or banding.
- Light direction and grade consistent across all shots.
- No on-screen text, watermark, logo, or recognisable person in any frame.


## Color Grading

> Palette, contrast, and the separation between text and background. Composition is in `visual-composition.md`; camera and light in `cinematography.md`.

### 1. Purpose of the grade

In a Quran video the grade has two jobs, in this order:

1. Guarantee that the verse is readable — contrast and separation under the glyphs.
2. Set a calm, coherent atmosphere.

A grade that looks striking and drops the text's contrast below the floor has failed. Grade the text region first, the rest of the frame second.

### 2. Workflow order

1. **Normalize** every clip: white balance, exposure, contrast match, so all sources sit in the same place.
2. **Primary grade:** overall contrast curve, lift/gamma/gain, saturation.
3. **Secondary/local:** reduce luminance and saturation in the text region; shape the light.
4. **Palette:** push hues toward the chosen direction, within limits (§4).
5. **Measure:** contrast ratio under the glyphs at three frames per shot.
6. **Finish:** light grain, gentle vignette if needed, output transform.

Never grade with the text layer hidden. Enable it before the secondary step so you are grading what the viewer sees.

### 3. White balance and exposure

- Set a believable white balance per clip before anything creative. Mixed casts between verses are the most common giveaway of an unfinished grade.
- Keep highlights unclipped: peak luminance ≤ ~235/255 in the text region, ≤ ~250/255 anywhere.
- Keep shadows readable: text-region shadows ≥ ~12/255 so the text's own soft shadow still separates.
- Match midtone brightness between clips to within a few percent; the eye detects mismatch at cuts far more easily than colour difference.

### 4. Palette discipline

- Limit the grade to **two or three hues** plus neutrals. More reads as uncontrolled.
- Keep saturation restrained: global saturation around 85–100% of natural is usually right; above ~115% the image starts to look filtered.
- Avoid the default clichés: heavy teal-and-orange, uniform gold wash, purple-magenta night skies, and the "mosque at sunset" oversaturated preset.
- Hue harmony options that work for this subject:
  - **Analogous warm:** sand, amber, deep brown — pairs with off-white text.
  - **Analogous cool:** indigo, slate, pale blue — pairs with warm white or pale gold text.
  - **Neutral with one accent:** desaturated grey-green or grey-blue with a single warm accent in the light.
  - **Monochrome:** one hue, wide luminance range — the safest for readability.
- Keep the text colour **out of** the background's dominant hue family, or separate it by luminance by a wide margin.

### 5. Text colour choices

| Background | Text colour | Notes |
| --- | --- | --- |
| Dark, cool | Warm white (≈ #F5F0E6) | The default. Avoid pure #FFFFFF: it blooms after compression. |
| Dark, warm | Pale neutral (≈ #F2F2EE) | Prevents a yellowed, muddy look. |
| Light, warm (paper, sand) | Deep brown-black (≈ #231F1C) | Manuscript register. |
| Light, cool | Near-black with a cool bias (≈ #1C1F22) | |
| Mid-tone | Do not place text here | Recrop or add separation. |

- Gold or amber text MAY be used for a reference line or surah name, never for the verse itself: fine diacritics in a mid-luminance gold lose contrast after compression.
- You MUST NOT fill Quranic text with a gradient, texture, or image.
- Keep one text colour per video.

### 6. Contrast measurement procedure

For each shot, at the first, middle, and last frame:

1. Export the frame as PNG at delivery resolution with all layers enabled.
2. Take the bounding region of the text block.
3. Find the minimum and maximum luminance of the *background* within that region (hide the text layer for this sample, or sample between glyphs).
4. Compute WCAG contrast of the text colour against both extremes.
5. Record the worse value. It MUST be ≥ 4.5:1; target ≥ 7:1.

If it fails: increase the scrim, reduce the background luminance locally, change the text colour, or move the block. Do not increase the text's stroke or glow.

### 7. Local separation without visible tricks

In order of preference:

1. **Local luminance reduction:** a soft mask over the text region, −15% to −30% exposure, feathered over 200–400 px.
2. **Local desaturation:** −20% to −40% saturation in the text region; reduces visual competition without darkening.
3. **Gradient scrim:** black at 10–25% opacity, linear or radial, feathered.
4. **Soft shadow on the text:** 0 offset, 8–24 px blur, 25–45% opacity, in the background's dark hue.

Prohibited: hard boxes, pure-black bars, text strokes, outer glows, double shadows, full-frame darkening heavy enough to flatten the image.

### 8. Highlight, shadow, and gradient control

- Roll off highlights with a soft shoulder rather than clipping. Skies behind text are the usual casualty.
- Protect gradients from banding: grade in at least 10-bit if your tool allows, add 0.5–1.5% monochrome grain, and export at a high bitrate. Banding in a sky behind Arabic text is one of the most visible defects after platform re-encoding.
- Avoid strong vignettes: they darken the frame edges where reference lines often sit, and they look like a filter.
- If the source is noisy, denoise gently before grading, then re-add fine grain; grading noisy footage amplifies the noise exactly in the shadow areas where text sits.

### 9. Colour space and output

- Work and deliver in **Rec. 709 / sRGB gamma 2.4 (or 2.2)** for standard web and social delivery. Tag the output accordingly.
- Do not deliver HDR unless the user asks for it and the platform supports it; HDR Quran videos routinely come back with crushed or blown text on SDR displays.
- If the source is log or raw, apply a proper transform (a correct LUT or CST), not a contrast curve by eye.
- Keep one output transform for the whole project. Two different LUTs across verses produce two different videos.
- Verify the final file's colour on at least one display other than the grading one if you can; if you cannot, say so in the report.

### 10. Consistency across verses and batches

- Save the grade as a preset/node tree/LUT and apply it unchanged to every shot in the video.
- Allow only the deliberate, monotonic progression described in `cinematography.md` §10.
- For a batch of videos meant to look like a series, lock: output transform, saturation level, text colour, scrim strength, grain amount. Vary only the footage.

### 11. Common grading failures

| Failure | Fix |
| --- | --- |
| Text contrast fails only mid-shot | Measure three frames per shot, not one; strengthen the local mask |
| Banding behind text | 10-bit grade, grain, higher bitrate, softer gradient |
| Oversaturated "Islamic preset" look | Pull saturation to ≤ 100%, limit to 2–3 hues |
| Clipped sky | Highlight roll-off, lower exposure, recover from a better source |
| Verses look like different videos | Normalize before grading; one output transform |
| Muddy text on a warm background | Change text to a cool-neutral pale tone |
| Glow/halo around glyphs | Remove the glow; use local darkening instead |
| Grade looks fine on the monitor, bad on a phone | Check at phone size and brightness; raise contrast margin |

### 12. Acceptance criteria

- One output transform, one text colour, one grade preset across the video.
- Contrast ≥ 4.5:1 measured at three frames per shot, recorded in the report.
- No clipping in the text region; no crushed blacks there either.
- No banding visible in the final encoded file at 100% on a phone-sized view.
- Saturation ≤ ~115% of natural; hues limited to three.
- No gradient, texture, glow, or stroke on Quranic glyphs.


## Background and Asset Selection

> Choosing, generating, licensing, and inspecting everything that sits behind the verse. Camera and light criteria are in `cinematography.md`; styles in `visual-styles.md`.

### 1. The selection test

Before accepting any background, answer all six. A "no" anywhere means reject or rework.

1. **Quiet area:** is there a region large enough for the text block where detail and contrast are low?
2. **Contrast:** does the text colour reach ≥ 4.5:1 against both the brightest and darkest pixels in that region, at the first, middle, and last frame?
3. **Resolution:** is the source at or above the delivery resolution, with no visible compression or banding?
4. **Appropriateness:** is there anything in frame — people, animals, symbols, signage, products — that must not appear next to Quranic text?
5. **Rights:** can you state what the licence is and that it covers this use?
6. **Consistency:** does it match the other shots in light direction, grade, and lens character?

### 2. Photographs

- Minimum resolution: 1.3× the delivery frame in the dimension you will crop to, so a slow push does not upscale. For 1080×1920 that means at least ~2500 px on the short side of the crop region.
- Prefer RAW, TIFF, or high-quality JPEG. Avoid heavily sharpened or heavily denoised stock files — both show at text edges.
- Avoid: recognisable faces, identifiable private property, signage in any language, logos, watermarks, visible stock-agency marks, and HDR-processed images with halos.
- A still animated with a 2–4% push is often better than mediocre video footage. Generate or source at the higher resolution the push needs.

### 3. Video footage

- Source at or above delivery resolution and at a frame rate that conforms cleanly (see `cinematography.md` §7).
- Prefer clips of 10–30 s so you are not forced to loop. If you must loop, make the loop seamless or cross-dissolve over 800–1200 ms.
- Reject: auto-exposure pumping, autofocus hunting, visible compression blocking, rolling-shutter wobble, drone propeller shadows, lens dirt, and any clip with on-screen text or a timecode burn-in.
- Check the whole clip, not a thumbnail. Many stock clips contain a cut, a person entering frame, or a focus change in the last seconds.
- Mute everything. Source audio MUST NOT reach the mix.

### 4. AI-generated backgrounds

Permitted for backgrounds, with mandatory inspection. **PROHIBITED for any Quranic text, calligraphy, or verse marker** (`quran-integrity.md` §7).

#### 4.1 Prompting for usable backgrounds

Specify, every time:

- The quiet region: "large plain sky filling the upper half", "flat plastered wall across the lower two-thirds".
- Light: time of day, direction, quality ("low sun from the left, soft, long shadows").
- Lens: "85 mm, shallow depth of field", "wide, straight verticals".
- Detail level: "minimal detail", "no ornament", "no pattern".
- Exclusions: no text, no calligraphy, no people, no animals, no logos, no religious iconography of other traditions, no symmetrical arch clichés.
- Aspect ratio and resolution matching your delivery, generated 1.3–1.5× larger if you will push.

#### 4.2 Mandatory inspection

View at 100% and inspect for:

```text
[ ] Text-like shapes anywhere in the frame (any script) -> regenerate
[ ] Malformed architecture: arches that do not close, impossible vaults, melted columns
[ ] Impossible geometry: horizons that bend, perspective that contradicts itself
[ ] Repeated motifs tiling unnaturally
[ ] Extra or fused limbs, faces in textures, animal shapes in clouds
[ ] Inappropriate symbolism: crosses, idols, other traditions' iconography
[ ] Plastic, over-glossy surfaces; halo glow on every edge
[ ] Banding in gradients
[ ] Watermark-like artifacts or signature shapes
[ ] Temporal artifacts in generated video: morphing texture, drifting detail, flicker
```

Patch only trivial defects. Anything structural: regenerate. Do not inpaint near the text region.

#### 4.3 Rights for generated imagery

- Record the tool, the model, and the date.
- Check the tool's terms for commercial use and for publication.
- Do not generate in the style of a living artist or a named photographer.
- Do not regenerate or "re-imagine" a copyrighted photograph.

### 5. Abstract graphics and gradients

- Build gradients at 10-bit or higher if the tool allows, and add 0.5–1.5% monochrome grain; otherwise they band after platform encoding.
- Keep gradients broad and slow — a two-stop gradient across the frame, not a tight radial.
- Noise, grain, and paper textures SHOULD be fine enough that their detail is smaller than a diacritic's stroke width at delivery size; coarse texture destroys mark legibility.
- Vector shapes MUST be rendered at delivery resolution, never scaled up from a raster.

### 6. Islamic geometric patterns

- Use constructible geometry: real girih tilings, tessellations with correct symmetry, muqarnas forms. Generated "Islamic pattern" is frequently geometrically impossible and reads as fake to anyone familiar with it.
- Scale the pattern large and reduce its contrast to ≤ 15% of its full range in the text region.
- Avoid pattern directly behind diacritics; prefer pattern at the frame edges with a plain central field.
- Do not animate a pattern in a way that traces its lines or rotates it noticeably (≤ 2° total, ≤ 3% scale).
- Patterns from published sources may be copyrighted as artwork even when the underlying geometry is historic — check the specific file's licence.

### 7. Architectural imagery

- Prefer anonymous detail (an arch edge, plaster, a lattice shadow) over famous landmarks. Landmarks read as travel content and carry identification and sometimes licensing complications.
- Keep verticals straight; correct lens distortion before placing text.
- Avoid interiors with people, carpets with strong patterning in the text region, or chandeliers and specular highlights near the block.
- Never place Quranic text over an image of the Kaaba, a mihrab, or a mushaf in a way that overlays or obscures them.

### 8. Natural landscapes

- Sky, water, sand, haze, and snow give the best quiet regions.
- Avoid: breaking surf, dense foliage, branch structures, rock detail, and wildlife in the text region.
- Watch the horizon: it must not cross the text block.
- Seasonal and geographic consistency within a video matters; do not cut from alpine snow to tropical sea between verses.

### 9. Textures

- Paper, plaster, linen, stone, sand, and concrete all work as grounds.
- Keep the texture's contrast low (≤ 20% of the luminance range) in the text region.
- Tile seams MUST NOT be visible. Check at full resolution.
- Scanned textures often carry scanner banding and dust — clean them, or choose another.

### 10. Decorative elements

- At most **one** decorative element per video: a thin rule, a small corner ornament, or a single verse-marker ornament.
- Decoration MUST sit at least one text-height away from the glyphs and MUST NOT animate.
- Decoration MUST NOT be generated by an image model if it resembles script.
- When in doubt, remove it. No Quran video has ever been improved by a second ornament.

### 11. What must never appear in frame

- Human or animal figures positioned as if illustrating the verse; any figure under or behind the text.
- Faces, recognisable individuals, crowds.
- Nudity, immodest clothing, intimate imagery.
- Alcohol, gambling, tobacco, pork, idols, statues, religious iconography of other traditions.
- Political symbols, flags used as a statement, campaign imagery.
- Commercial products, logos, brand marks, packaging.
- On-screen text in any language other than the production's own captions and credits.
- Anything comedic, sensational, or shocking.
- AI-generated script-like marks.

### 12. Asset register

Keep this table with the project and reproduce it in the final report:

```text
| Asset file | Type | Source | Licence / basis | Inspected | Notes |
|------------|------|--------|-----------------|-----------|-------|
| sky-01.mp4 | video | <source> | <licence id/url> | yes | 4K, 25 fps |
| paper.png  | texture | <source> | <licence> | yes | tiles seamlessly |
| AmiriQuran.ttf | font | <source> | OFL | n/a | version X |
| 18-alafasy.mp3 | audio | <source> | <basis> | yes | 48 kHz |
```

An asset without a licence basis MUST NOT ship.

### 13. Acceptance criteria

- Every asset passes the six-point test in §1.
- Every generated image passed the §4.2 inspection, documented.
- No prohibited content from §11 anywhere in any frame.
- No visible compression, banding, tiling seam, watermark, or on-screen text.
- Source resolution ≥ delivery resolution for every asset.
- Asset register complete, with a licence basis for every line.


## Cinematic Visual Styles

> A creative library, not a template set. Each entry describes a direction and its failure modes. Use it to choose a direction, to keep a batch coherent, and to know what "done well" means for that direction. Never reproduce a style frame-for-frame across videos.

Every style is subject to the same non-negotiables: verified text, authentic recitation, no music, no glyph distortion, contrast ≥ 4.5:1, safe areas respected.

### How to use this document

1. Pick one style, or describe a new one using the same eleven headings.
2. Write the governing sentence (`art-direction.md` §1) in that style's terms.
3. Fix the palette, text colour, placement, and motion spec in the brief.
4. Vary footage between verses; never vary the layout.

---

### 1. Cinematic Nature

- **Concept.** Real landscape, real light, observed rather than staged. The verse sits in the sky, the water, or the haze.
- **Composition.** Long lens, horizon on a third, one subject, large empty region reserved for text. Text in the quiet half.
- **Palette.** Two hues from the location plus neutrals; desaturated 85–95%. Dawn ambers, dusk blues, overcast greys.
- **Light.** Golden hour or blue hour, directional, highlights controlled. Never midday.
- **Background.** Sky, sea, mist, dunes, mountain haze, slow cloud. Defocused foliage only.
- **Typography.** Traditional Naskh, warm off-white (#F5F0E6), 4.5–6% height, 2.0× leading, soft shadow for separation.
- **Motion.** Natural motion in the footage; no added camera move, or a 2–4% drift.
- **Transitions.** Text cross-fade 500 ms over continuous background; background dissolve every 4–8 verses.
- **Use for.** Single ayah Shorts, meditative surahs, general-purpose channels.
- **Common mistakes.** Over-graded teal skies; drone reveals; time-lapse clouds racing; text over a busy shoreline; different location every verse.
- **Acceptance.** Light direction consistent across all shots; no clipped sky in the text region; text readable at 1/4 scale; movement ≤ 6%.

### 2. Minimalist

- **Concept.** Almost nothing. A field of colour or paper, the verse, the reference. Confidence through subtraction.
- **Composition.** Centred or lower-middle text block, very generous margins (≥ 10% each side), ≥ 70% quiet space.
- **Palette.** One hue plus neutrals. Off-white on charcoal, or ink on warm paper. Saturation ≤ 30%.
- **Light.** None depicted; a very soft gradient or vignette at most.
- **Background.** Flat colour, subtle paper or plaster texture, or a soft two-stop gradient.
- **Typography.** The entire design. Naskh or Uthmani face, 5–7% height, 2.1–2.3× leading, perfect optical centring. Contrast ≥ 10:1.
- **Motion.** Fade only. No background motion at all, or a 1–2% drift on a texture.
- **Transitions.** Cross-fade 400–600 ms, or cut on a pause.
- **Use for.** Short-form, text-first channels, bilingual educational pieces, anything where the background would distract.
- **Common mistakes.** Treating minimal as unfinished — no hierarchy, no margin discipline; adding a gradient "to make it interesting"; small text because the frame is empty.
- **Acceptance.** Margins exact and consistent; no element beyond text, reference, background; contrast ≥ 10:1; typography flawless under 200% zoom.

### 3. Luxury Islamic

- **Concept.** Restrained richness: deep ground, a single metallic accent, a sense of fine materials. Not opulence.
- **Composition.** Symmetrical or near-symmetrical, generous negative space, a thin rule or small ornament far from the text.
- **Palette.** Deep green / near-black / midnight blue ground, one muted gold accent (not #FFD700 — a desaturated #B08A4A register). Three hues maximum.
- **Light.** Low-key, single soft source, gentle specular on a material edge.
- **Background.** Dark textile, matte stone, blurred architectural detail, a very soft radial light.
- **Typography.** Classical Naskh, warm off-white for the verse; gold reserved for the surah name and reference only — never the verse.
- **Motion.** 2–3% drift; a very slow light shift. Nothing else.
- **Transitions.** Cross-fade 600 ms; section dissolve 1000 ms.
- **Use for.** Ramadan series, formal institutional content, longer surahs.
- **Common mistakes.** Bright saturated gold; gradient-filled text; animated shimmer or sparkle; dense filigree; gold text on a mid-tone ground failing contrast.
- **Acceptance.** Gold used only at rank 3; verse contrast ≥ 7:1; zero animated decoration; ornament ≥ 1 text-height from the glyphs.

### 4. Architectural

- **Concept.** Built form as geometry: an arch edge, a column, a lattice shadow, a plastered wall. Structure, not tourism.
- **Composition.** Strong straight lines, verticals true, text placed in a plain wall or shadow area the architecture creates.
- **Palette.** Stone, plaster, sand, shadow. Two hues, low saturation.
- **Light.** A single shaft or window light; strong direction; deep but detailed shadows.
- **Background.** Interior detail at shallow depth, a wall with raking light, a mashrabiyya shadow cast on plaster.
- **Typography.** Naskh; dark ink on light plaster, or off-white in the shadow side. Align the block to the architecture's axis.
- **Motion.** Static, or a 2–4% push along the architectural axis. Light shift if the footage has it.
- **Transitions.** Cut on a pause works especially well here; otherwise cross-fade 500 ms.
- **Use for.** Formal pieces, longer recitations, institutional channels.
- **Common mistakes.** Recognisable mosque exteriors used as postcards; wide-angle distortion with bending verticals; perfectly symmetrical generated arches; text over tilework.
- **Acceptance.** Verticals straight; no on-screen signage; text region plain; no identifiable people; generated architecture inspected for impossible geometry.

### 5. Atmospheric

- **Concept.** Air made visible: fog, dust, haze, light through particles. Depth without objects.
- **Composition.** No hard subject; the frame is a gradient of density. Text anywhere the density is even.
- **Palette.** One hue with a wide luminance range; near-monochrome.
- **Light.** Diffuse and directional at once — a bright area the fog carries, falling off smoothly.
- **Background.** Mist over water, dust in a shaft, low cloud, smoke (non-literal), snow haze.
- **Typography.** Off-white, generous leading; soft shadow usually unnecessary because the background is already soft.
- **Motion.** The haze's own drift. Added movement ≤ 3%.
- **Transitions.** Long cross-dissolves, 700–1000 ms. This style tolerates them best.
- **Use for.** Reflective single verses, slow murattal recitation, long-form.
- **Common mistakes.** Banding in the gradient after compression; dust/particle overlays added on top; losing contrast as the haze brightens mid-shot.
- **Acceptance.** No banding at 100% in the encoded file; contrast measured at three frames because density changes; grain present to protect the gradient.

### 6. Desert Landscapes

- **Concept.** Dune geometry and heat. Vast, simple, warm.
- **Composition.** Dune ridge as a diagonal or a third; sky as the quiet half; text in the sky or in a flat sand field.
- **Palette.** Sand, amber, deep shadow brown; one cool accent in the sky. Saturation ≤ 95%.
- **Light.** Very low sun, long shadows, strong modelling. Blue hour works as an alternative.
- **Background.** Dunes, sand texture, wind-blown surface, lone horizon.
- **Typography.** Off-white in the sky, or deep brown-black on a bright sand field. 2.0× leading.
- **Motion.** Wind on the sand is enough. Otherwise a 2–4% slow push.
- **Transitions.** Cross-fade 500 ms; background dissolve between dune shots.
- **Use for.** Shorts, classic registers, series with a strong identity.
- **Common mistakes.** Orange-pushed grade; camel/caravan clichés; text over the dune ridge line; sun flare in frame.
- **Acceptance.** No ridge line crossing the text block; highlights on sand unclipped; grade ≤ 3 hues.

### 7. Ocean and Water

- **Concept.** Water as a slow, self-animating surface. Reflection, horizon, depth.
- **Composition.** Horizon on a third; text in the sky or over deep, even water. Never over broken surf.
- **Palette.** Blues and greys, one warm accent from the light. Low saturation.
- **Light.** Overcast soft, or low sun with a controlled specular path kept away from the text.
- **Background.** Open sea, still lake, slow swell, rain on water, shoreline from a distance.
- **Typography.** Off-white; soft shadow needed because water luminance varies; re-check contrast at three frames.
- **Motion.** None added — water moves. If it must move, ≤ 3%.
- **Transitions.** Cross-fade 500–700 ms.
- **Use for.** Calm single verses, meditative Shorts.
- **Common mistakes.** Specular glitter under the text; surf foam crossing the block; over-saturated tropical blues; fast time-lapse waves.
- **Acceptance.** No specular highlight within the text block at any frame; contrast verified across the shot; no clipped foam near the text.

### 8. Night Sky

- **Concept.** Dark field, small light, great scale. The best contrast environment for Arabic text.
- **Composition.** Mostly empty dark sky; a low horizon silhouette for grounding; text in the upper-middle dark area.
- **Palette.** Deep blue-black, cool neutrals, a single warm point if a town light exists. Two hues.
- **Light.** Starlight and moonlight only; nothing bright near the text.
- **Background.** Stars, Milky Way at low intensity, moonlit cloud, silhouetted landscape.
- **Typography.** Warm off-white at ≥ 10:1 contrast. Avoid pure white — it blooms. No glow.
- **Motion.** Very slow drift (2–3%) to suggest rotation; or static.
- **Transitions.** Cross-fade 600 ms; the darkness makes dissolves invisible, which is good.
- **Use for.** Night recitation, tahajjud-themed content, Shorts needing maximum readability.
- **Common mistakes.** Noise in the dark areas becoming blocky after compression; over-bright Milky Way competing with the text; star-field overlays added synthetically; stars twinkling (a flashing hazard).
- **Acceptance.** Shadow values ≥ 12/255 in the text region; no banding; no blocking in the encoded file; no flicker.

### 9. Monochrome

- **Concept.** One hue, or none. Tonal composition only. Severe and dignified.
- **Composition.** Any, provided tonal separation carries it. Text placed where tone is uniform.
- **Palette.** Pure greyscale, or a single toned hue (warm sepia, cool selenium) at ≤ 15% saturation.
- **Light.** Strong and directional — monochrome needs contrast to work.
- **Background.** Texture, architecture, landscape, sky. Nearly anything reads well in mono.
- **Typography.** Near-white on dark or near-black on light; contrast easily ≥ 12:1. Typography carries the whole design, so set it precisely.
- **Motion.** Minimal: static or ≤ 3% drift.
- **Transitions.** Cut on a pause, or cross-fade 400–600 ms.
- **Use for.** Manuscript-adjacent work, serious institutional content, archive-quality series.
- **Common mistakes.** Flat mid-grey images with no black or white point; a "black and white filter" rather than a tonal grade; losing the subject because colour was doing the separation.
- **Acceptance.** Defined black and white points; text region tonally uniform; contrast ≥ 10:1.

### 10. Abstract Geometry

- **Concept.** Islamic geometric construction as a non-representational ground. Pattern as architecture, not wallpaper.
- **Composition.** Pattern pushed to the frame edges or heavily defocused, with a plain central field for the text.
- **Palette.** Two hues, low saturation, large value separation between pattern and text field.
- **Light.** Implied: a soft gradient across the pattern, or a raking light on a relief.
- **Background.** Girih/tessellation at low contrast, muqarnas shadow, a single repeating motif at large scale and low opacity.
- **Typography.** Centred, generous margins; align the block to the pattern's symmetry axis.
- **Motion.** A very slow rotation or drift of the pattern (≤ 3%, ≤ 2° total). Nothing that draws a path.
- **Transitions.** Cross-fade 500 ms; MAY change pattern scale between sections.
- **Use for.** Series identity, bilingual educational videos, backgrounds for long texts.
- **Common mistakes.** Pattern at full contrast behind the text; machine-generated "Islamic pattern" that is not actually constructible; animated kaleidoscope effects; pattern density competing with diacritics.
- **Acceptance.** Pattern contrast in the text region reduced to ≤ 15% of its full range; geometry plausible; no motion that traces the pattern.

### 11. Traditional Manuscript

- **Concept.** The page. Paper, ink, margin, and the discipline of the written mushaf.
- **Composition.** A page-like field with real margins; text block positioned as it would be on a folio; optional thin frame rule far from the glyphs.
- **Palette.** Warm paper (#EFE7D6-ish), brown-black ink, one muted gold or vermilion for the verse marker. Saturation ≤ 25%.
- **Light.** Flat and even, as a page under window light. A faint falloff at the edges only.
- **Background.** Paper or parchment texture, faint laid lines, subtle foxing. No photographic imagery.
- **Typography.** The style's whole reason to exist. Uthmani or classical Naskh, dark ink, 2.1–2.4× leading, precise margins, correctly rendered verse markers.
- **Motion.** None, or a 1–2% drift on the paper texture. Stillness is the point.
- **Transitions.** Cross-fade 500 ms; or a cut on a pause.
- **Use for.** Memorization aids, educational series, formal recitation, 4:5 and 1:1 formats.
- **Common mistakes.** Heavy faux-aging and burnt edges; a generated "ancient manuscript" containing fake script; paper texture at a scale that fights the diacritics; sepia filter applied globally.
- **Acceptance.** Texture scale fine enough not to interfere with marks; ink contrast ≥ 10:1; no generated script anywhere; margins consistent to the pixel.

### 12. Modern Editorial

- **Concept.** Contemporary publishing design: clear grid, confident type, plenty of white space, a single photographic element.
- **Composition.** Asymmetric grid; the Arabic block anchored to a column; reference line as a typographic element with a rule.
- **Palette.** Neutral ground (near-white or near-black) plus one accent. Photography desaturated.
- **Light.** Whatever the photograph has, kept clean and even.
- **Background.** A large area of flat colour with a photograph occupying a defined band or half.
- **Typography.** Naskh for the verse; a clean, neutral Latin face (not geometric-trendy) for the translation and reference. Strong size contrast, careful baseline relationships.
- **Motion.** Fade only; the photograph MAY drift ≤ 3%.
- **Transitions.** Cross-fade 400–500 ms; section changes swap the photograph within the same grid.
- **Use for.** Bilingual content, explanatory series, platforms with an older or Western-facing audience.
- **Common mistakes.** Trendy display fonts; the grid overwhelming the verse; translation set as large as the Arabic; accent colour used on the verse.
- **Acceptance.** Grid identical across verses; Arabic 1.6–2.2× the translation; accent never on the verse; contrast ≥ 7:1.

### 13. Soft Light

- **Concept.** Gentle, high-key, bright. Morning window light, pale fabric, quiet warmth.
- **Composition.** Bright field with the text in a slightly shaded area; low overall contrast but strong local contrast under the text.
- **Palette.** Warm whites, pale sand, soft greys. Very low saturation.
- **Light.** Large diffuse source, nearly shadowless, slight falloff.
- **Background.** Linen, plaster, pale sky, window light on a wall, out-of-focus bright foliage.
- **Typography.** Dark ink text (not pure black — a warm near-black). Contrast must be measured carefully: bright backgrounds are where contrast failures hide.
- **Motion.** Static or ≤ 2% drift.
- **Transitions.** Cross-fade 500 ms.
- **Use for.** Morning adhkar content, gentle single verses, 4:5 feed posts.
- **Common mistakes.** Clipped highlights; text too light against a light ground; a hazy "dreamy" filter; contrast measured only against the average rather than the brightest pixel.
- **Acceptance.** No clipping anywhere in the text region; contrast ≥ 7:1 against the **brightest** pixel under the glyphs; whites held below 235/255.

### 14. Dark Cinematic

- **Concept.** Low-key, controlled, a single light event in a dark frame. Maximum focus on the text.
- **Composition.** Mostly dark; one soft light area; text in the dark field with a gentle scrim.
- **Palette.** Near-black with one hue; deep blue, deep green, or warm amber.
- **Light.** One source, strongly falling off, placed away from the text.
- **Background.** Dark interior, night landscape, lit smoke, deep water, a lit edge of material.
- **Typography.** Warm off-white; this style gives the easiest contrast and so tempts over-small text — keep to the size floor anyway.
- **Motion.** ≤ 3% drift; a slow light shift if the footage has it.
- **Transitions.** Cross-fade 600 ms; dips to black are nearly invisible and acceptable at section breaks.
- **Use for.** Night recitation, long surahs, Shorts needing high readability.
- **Common mistakes.** Crushed blacks with no detail; compression blocking in the dark areas; adding glow to the text; "cinematic bars" that cut diacritics.
- **Acceptance.** Shadow detail ≥ 12/255 in the text region; no blocking in the encoded file; no letterbox bars cropping text; no glow.

### 15. Bilingual Educational

- **Concept.** Designed to be studied: Arabic, translation, reference, all clearly readable, nothing competing.
- **Composition.** Horizontal bands — reference, Arabic, translation — with fixed gaps. Usually 4:5, 1:1, or 16:9 rather than 9:16, because the content is tall.
- **Palette.** Neutral, near-flat ground. Background is deliberately uninteresting.
- **Light.** None or a flat gradient.
- **Background.** Flat colour, paper, or a very low-contrast pattern.
- **Typography.** Arabic 1.6–2.0× the translation; translation in a highly legible Latin/target-script face at ≥ 2.4% frame height; verse reference always visible; see `translation-design.md`.
- **Motion.** Fade only. No background motion.
- **Transitions.** Cross-fade 400 ms; or cut on a pause.
- **Use for.** Memorization, language learning, tafsir series, classroom use.
- **Common mistakes.** Too much text per screen; three languages at once; shrinking the Arabic to fit a long translation; scrolling text; switching band order between verses.
- **Acceptance.** Band order and gaps identical across all verses; translation reading time ≥ characters/16 seconds; Arabic at or above the size floor; ≤ 2 languages on screen.

---

### Choosing a style

| Requirement | Style |
| --- | --- |
| Maximum readability on a phone | Night Sky, Dark Cinematic, Minimalist |
| Fastest to produce reliably | Minimalist, Abstract Geometry, Traditional Manuscript |
| Long surah, low viewer fatigue | Atmospheric, Architectural, Monochrome |
| Study and memorization | Bilingual Educational, Traditional Manuscript |
| Strong series identity | Abstract Geometry, Luxury Islamic, Modern Editorial |
| No usable footage available | Minimalist, Traditional Manuscript, Abstract Geometry |
| Risk of looking generic | avoid Cinematic Nature defaults; prefer Monochrome or Manuscript |

### Batch consistency

For a series, lock in the brief and do not vary: aspect ratio, grid, text size and colour, font, leading, entrance/exit/transition durations, grade preset, scrim strength, open/close structure. Vary only the footage and the verse. Anything else and the batch stops reading as a series.


---

# Part 4 - Text and motion

> Arabic typography, translation layout and motion design.

## Quranic Typography

> The most failure-prone part of Quran video production, and the most detailed reference in this Skill. Read it in full before rendering any Arabic text. Integrity rules for the text itself are in `quran-integrity.md`; translation layout in `translation-design.md`.

### 1. Why this is hard

Arabic is a cursive, context-dependent, right-to-left script. Every letter has up to four contextual forms, letters join, ligatures are mandatory in places, and Uthmani Quranic orthography adds a second layer of marks above and below the baseline that most software, most fonts, and most video tools handle badly or not at all.

The result is a specific set of failures that appear constantly in Quran videos and are immediately visible to any Arabic reader:

- Letters printed in isolated form, so a word becomes a row of disconnected shapes.
- Word order reversed because the tool treated the string as left-to-right.
- Diacritics missing, because the font has the letters but not the marks.
- Diacritics clipped, because the line box was sized for Latin text.
- Tofu boxes (□) where a codepoint has no glyph.
- The lam-alif ligature rendered as two separate letters.
- Stretched or condensed glyphs, because the text was made to fit a box.

None of these are visible by inspecting the source string. **Only the rendered pixels tell you the truth.**

### 2. Shaping: the non-negotiable technical requirement

- Quranic text MUST be laid out by a complex-script shaping engine. In practice: HarfBuzz (used by Chromium, Firefox, Pango, Skia, most modern renderers), CoreText on macOS, DirectWrite on Windows, or a professional NLE text engine with Arabic support enabled.
- You MUST NOT render Arabic by drawing codepoints glyph-by-glyph, by mapping characters to images, or through any text API that does not state complex-script support.
- The bidirectional algorithm MUST be applied, with base direction set explicitly to RTL. Do not rely on auto-detection when the string contains digits, Latin characters, or punctuation.

#### 2.1 Known-good rendering paths

| Path | Notes |
| --- | --- |
| HTML/CSS in a headless browser (Puppeteer/Playwright), then capture frames | Best overall; full HarfBuzz shaping, easy layout, easy contrast control. Set `direction: rtl`, `lang="ar"`, `font-feature-settings` default on. |
| Remotion / web-based renderers | Same engine as above; good for programmatic batches. |
| FFmpeg `drawtext` with libfreetype **+ libfribidi + libharfbuzz** | Works only if the build includes fribidi and harfbuzz. Verify with `ffmpeg -version` and test-render before trusting it. Many static builds lack them. |
| ImageMagick / Pango (`pango:` renderer) | Pango uses HarfBuzz; `convert` with the plain `label:` renderer does not shape Arabic correctly. |
| Blender text objects | Shaping support is limited; verify a diacritic-heavy verse before committing. Prefer importing a pre-rendered PNG/SVG text layer. |
| Professional NLEs (After Effects with the Arabic/Middle-Eastern text engine, DaVinci Resolve recent versions, Premiere with Arabic support) | Workable; the Arabic text engine option MUST be enabled, and the result MUST be inspected. |
| Python: `uharfbuzz`, `cairo` + Pango, `Pillow` with `raqm` | Pillow shapes correctly **only** when built with libraqm. `ImageFont.truetype(...).getmask(text)` without raqm produces disconnected letters. |
| SVG text rendered by a browser or resvg | Acceptable; SVG text rendered by naive rasterizers is not. |

#### 2.2 Paths that routinely fail

- Canvas 2D `fillText` in Node without a shaping-capable backend.
- Plain Pillow without raqm.
- `ffmpeg drawtext` from a build lacking fribidi/harfbuzz.
- Any "text to image" through a generative model.
- Spreadsheet or terminal screenshots of Arabic.
- Fonts converted or subsetted with a tool that dropped mark positioning (GPOS) tables.

#### 2.3 The shaping smoke test

Before producing anything, render this exact string with your chosen pipeline and inspect it zoomed:

```text
بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
```

Check, in order:
1. Words read right to left, `بِسْمِ` first on the right.
2. Letters are joined; no isolated forms inside words.
3. Every mark is present: kasra, sukun, shadda, the superscript alif in `ٱلرَّحْمَٰنِ`.
4. No tofu boxes.
5. The lam-alif in `ٱللَّهِ` forms correctly.
6. Nothing is clipped at the top or bottom of the line box.

If any check fails, fix the pipeline. Do not proceed and hope the real verse renders better.

### 3. Font selection

#### 3.1 Requirements

A font for Quranic text MUST:

- Cover the full Arabic block plus Quranic marks: U+0600–U+06FF, U+0750–U+077F (if needed), and specifically U+0610–U+061A, U+064B–U+065F, U+0670, U+06D6–U+06ED (small high/low marks, waqf signs, verse-end mark U+06DD).
- Include GSUB/GPOS tables for contextual forms, required ligatures, and mark positioning.
- Position marks correctly over clustered letters (test shadda + vowel stacks).
- Be licensed for your use, including embedding in rendered video.

#### 3.2 Recommended faces

| Font | Character | Licence note |
| --- | --- | --- |
| **Amiri Quran** | Naskh, designed specifically for Quranic text with full marks | Open (OFL) — verify current terms |
| **Amiri** | Classical Naskh, excellent text face | Open (OFL) |
| **KFGQPC Uthmanic Script HAFS** | The reference Uthmani face used in the Madinah mushaf style | Free for use; **restrictions on modification and redistribution — read the licence** |
| **Scheherazade New** | Naskh, very broad coverage, generous marks | Open (OFL) |
| **Noto Naskh Arabic** | Reliable, screen-friendly, broad coverage | Open (OFL) |
| **Kitab**, **Lateef** | Alternative Naskh options | Open (OFL) |

Notes:

- Decorative, Kufic, Diwani, Thuluth, and display faces MUST NOT be used for verse text. They lack marks, they are hard to read at speed, and they distort meaning-bearing detail.
- Modern geometric Arabic faces (Cairo, Tajawal, IBM Plex Sans Arabic) are acceptable for **UI text and translations**, not for the verse.
- You MUST NOT modify, re-outline, or re-hint a Quranic font to make it fit; many licences forbid it and the marks break.
- Record the exact font name, version, and licence basis in the production report.

#### 3.3 Fallback policy

- Set an explicit fallback chain, with every font in it Arabic-capable: e.g. `"Amiri Quran", "KFGQPC Uthmanic Script HAFS", "Scheherazade New", "Noto Naskh Arabic", serif`.
- You MUST NOT allow a Latin-only font to be reached by the fallback chain for Quranic text; it yields tofu or wrongly-shaped output.
- Fallback **within a single verse** is a defect even when it renders: two faces in one line is visible. If any character falls back, change the primary font.
- Detect silent fallback by rendering the verse twice — once with the intended font, once with the font deliberately unavailable — and comparing. Identical output means the intended font was never used.
- In headless browsers, fonts MUST be installed or loaded via `@font-face` with the file embedded; a missing web font fails silently to a system face.

### 4. Size and legibility floors

Minimum **rendered glyph height** for the Arabic base letters (excluding marks), as a fraction of frame height:

| Delivery | Minimum | Comfortable |
| --- | --- | --- |
| 9:16 phone (Shorts/Reels/TikTok) | 4.0% | 4.5–7% |
| 4:5 / 1:1 feed | 3.5% | 4–6% |
| 16:9 phone-first | 3.5% | 4–5.5% |
| 16:9 desktop/TV | 2.5% | 3–4.5% |

At 1080×1920, 4.5% of frame height is ~86 px of letter height — which, with marks, means a font size around 110–130 px. Below the minimum, diacritics are destroyed by platform compression even if they look fine in your render.

Additional rules:

- Size MUST be constant across all verses in a video. Auto-shrinking long verses to fit produces a visibly inconsistent video; split the verse or lengthen the shot instead.
- If a verse cannot meet the floor at a constant size, reduce the number of lines shown at once, not the size.
- Check legibility by viewing the frame scaled to ~5–6 cm wide (phone size) or by exporting a 1/4-scale thumbnail.

### 5. Line spacing, padding, and clipping

- **Line height: 1.8–2.4× font size** for Uthmani text with full marks. 2.0× is a good default. Below 1.7×, superscript marks of one line collide with the descenders and low marks of the line above.
- **Padding: ≥ 0.5× font size** on every side of the text container, and ≥ 0.75× on top if the verse contains superscript alif, small madda, or waqf marks.
- Line boxes in many renderers are computed from Latin metrics. You MUST verify the actual ink extents, not the reported line box. The practical method: render the verse on a transparent layer, find the bounding box of non-transparent pixels, and confirm it sits inside the container with margin.
- Overflow MUST NOT be hidden with `overflow: hidden`, a mask, or a crop. If the ink exceeds the box, change the layout.
- Diacritics are the first thing a safe-area crop destroys. Re-check clipping after any crop, resize, or aspect-ratio conversion.

### 6. Text wrapping and phrase segmentation

- Wrapping MUST occur at word boundaries. Set `word-break: keep-all` / `overflow-wrap: normal`; never `break-all`.
- Target 28–45 Arabic characters per line (marks included) for 9:16.
- Prefer breaking lines at **phrase boundaries**: at a waqf mark (ۖ ۗ ۘ ۙ ۚ ۛ ۜ), at a natural syntactic break, or where the reciter pauses. This improves both readability and synchronization.
- You MUST NOT break a line mid-word, insert a hyphen, or insert ZWJ/ZWNJ to force a break.
- You MUST NOT use tatweel (ـ U+0640) to justify or to lengthen a line. This alters the text.
- Where a verse is too long for one block, split it into sequential blocks at a legitimate pause — see `quran-integrity.md` §4 — and keep the same size and position for every block.

### 7. Verse markers and numerals

- The verse-end mark is U+06DD (۝), which encloses the following digits. Correct rendering requires font support; verify it, and fall back to a designed ornament or plain parenthesized numeral if the font cannot do it.
- Arabic-Indic digits (٠١٢٣٤٥٦٧٨٩, U+0660–U+0669) are used inside the verse marker. Latin digits are acceptable in a separate reference line.
- Digit direction: numbers are read left-to-right even inside RTL text. Multi-digit verse numbers routinely come out reversed when the bidi base direction is wrong — check `١٢٣` renders as 123 and not 321.
- Keep marker style consistent: either every verse has one or none does.
- Markers MUST NOT be drawn by a generative tool.

### 8. Positioning and the text layer

- Render the text on its own layer at native delivery resolution. You MUST NOT scale a rasterized text layer up, and SHOULD NOT scale it down by more than ~10%.
- The text layer MUST stay perfectly sharp: no blur, no motion blur, no depth-of-field, no sharpening.
- Position using the ink bounding box, not the container box, so optical centring is correct.
- Right-aligned Arabic often looks misaligned when metrically correct; an optical nudge of up to ~0.5% of frame width is acceptable if applied consistently.
- Vertical placement and grid: see `visual-composition.md` §2 and §6.

### 9. Contrast and mobile readability

- Contrast under the glyphs MUST be ≥ 4.5:1 against both the darkest and lightest background pixels in the text region; ≥ 7:1 is the target for diacritic-heavy text. Measurement procedure: `color-grading.md` §6.
- Use a solid fill. Gradients, textures, and image fills on Quranic glyphs are PROHIBITED.
- Avoid pure white (#FFFFFF) on dark backgrounds: it blooms after compression and the marks smear. Warm off-white (≈ #F5F0E6) holds better.
- One soft shadow (0 offset, 8–24 px blur, 25–45% opacity) is permitted for separation. Strokes, outer glows, and stacked shadows are not — they thicken and merge the marks.
- Marks are thin, high-frequency detail: they are the first thing a platform's encoder throws away. Guard against it with size, contrast, a clean background, and a high export bitrate.

### 10. Prohibited typographic treatments

You MUST NOT:

- Condense, stretch, or non-uniformly scale Arabic text.
- Skew, rotate beyond 0°, warp along a path, envelope-distort, extrude, or 3D-transform Quranic glyphs.
- Apply faux bold or faux italic. Use a real weight from the family or none.
- Apply letter-spacing (tracking) to Arabic — it breaks the cursive joins.
- Insert tatweel for fitting or decoration.
- Animate glyph geometry: per-letter writing-on, scaling, bouncing, rotating, morphing, or particle assembly.
- Mask, wipe, or reveal text by cutting through glyph shapes mid-mark.
- Use all-caps logic, small caps, or any Latin-typographic transform.
- Place text over a face, a body, or a living creature.
- Use a decorative display face for the verse.
- Rely on image-model-generated calligraphy anywhere.

Per-word **highlighting** of static, correctly-rendered text — a colour or opacity change on a word while it is recited — is permitted when, and only when, timings are verified (`synchronization.md`).

### 11. Bilingual and multiline composition

Full detail in `translation-design.md`. Typographic essentials:

- Arabic set 1.6–2.2× the translation's optical size.
- Different font family for the translation, visibly subordinate: lighter weight, lower opacity (80–90%), or slightly reduced contrast — but never below 4.5:1.
- Never interleave Arabic and Latin on the same line except in a short reference string.
- Mixed-direction strings (`Al-Kahf 18:10`) need explicit direction control; render reference lines as LTR to avoid digit reordering.
- Keep the gap between the two blocks constant: 1.0–1.6× the Arabic size.

### 12. Inspection procedure (mandatory)

Do this on the **rendered output**, not the source, for every verse:

1. Export a full-resolution PNG of a frame where the verse is fully visible.
2. View at 100% and at 200%.
3. Read the text right to left and confirm the word order.
4. Confirm every letter joins to its neighbours as it should; check initial/medial/final forms.
5. Confirm the lam-alif ligature wherever it occurs.
6. Count the marks against the source string on at least one word per line, including shadda+vowel stacks.
7. Confirm no tofu, no missing glyph, no substituted face mid-line.
8. Measure the ink bounding box against the container; confirm margin on all four sides.
9. Measure contrast against the darkest and lightest background pixels under the glyphs.
10. View the frame at 1/4 scale and confirm the verse is still readable.
11. Repeat at the first, middle, and last frame of the shot if the background moves.
12. If an Arabic reader is available, have them read it. If not, say so in the report.

A production where this procedure was not run MUST NOT be reported as verified.

### 13. Troubleshooting quick table

| Symptom | Cause | Fix |
| --- | --- | --- |
| Letters disconnected | No shaping engine | Switch to a HarfBuzz-backed path |
| Words in reverse order | Bidi not applied / base direction LTR | Set RTL base direction explicitly |
| Marks missing entirely | Font lacks Quranic marks | Change font |
| Marks present but mispositioned | Font lacks GPOS, or it was stripped in subsetting | Use the unsubsetted font |
| Marks clipped at top | Line height / padding too small | Leading ≥ 2.0×, padding ≥ 0.75× |
| □ boxes | Codepoint not in font | Change font; check U+06D6–U+06ED coverage |
| lam-alif as two letters | Required ligature disabled | Enable default features (`liga`, `rlig`); do not disable ligatures |
| Verse number reversed | Bidi digit handling | Isolate the number, force LTR |
| Text looks thin and smeared after upload | Too small, or pure white, or low bitrate | Increase size, use off-white, raise bitrate |
| One word in a different face | Silent font fallback | Fix the font chain; change primary font |
| Text soft/blurry | Rasterized layer scaled up | Re-render at native resolution |

### 14. Acceptance criteria

- Shaping smoke test passed with the production pipeline.
- Font named, Quran-capable, licensed, recorded; no mid-verse fallback.
- Base letter height ≥ the floor in §4, constant across all verses.
- Line height 1.8–2.4×, padding ≥ 0.5×, ink box inside the container on all sides.
- Word order, joins, ligatures, and marks verified against the source on the rendered pixels.
- No prohibited treatment from §10 anywhere.
- Contrast ≥ 4.5:1 under the glyphs at three frames per shot.
- Readable at 1/4 scale.
- The §12 procedure actually executed, and its result stated in the report.


## Translation and Multilingual Presentation

> Designing videos that carry a translation of the meanings alongside the Arabic. Integrity rules for translations are in `quran-integrity.md` §8; type mechanics in `quranic-typography.md`.

### 1. Supported configurations

| Configuration | When to use |
| --- | --- |
| Arabic only | Default for short-form and for audiences that read Arabic. Cleanest, most readable. |
| Arabic + one translation | The common educational case. |
| Arabic + transliteration | Only for learners, and only when explicitly requested; transliteration is not a translation. |
| Arabic + translation + transliteration | Three text blocks is the practical maximum, and only in 4:5, 1:1, or 16:9. Never in 9:16. |
| Multiple translations at once | Avoid. Produce separate videos per language instead. |

Rule: **two scripts on screen at a time, three text blocks maximum.** Beyond that nothing is read.

### 2. Hierarchy

The Arabic is always primary. Enforce it with three separate signals, not one:

1. **Size:** Arabic 1.6–2.2× the translation's optical size. (Optical, not point size — Latin x-height and Arabic base-letter height are not comparable numerically.)
2. **Position:** Arabic above the translation, or the translation clearly in a subordinate band.
3. **Weight or value:** translation at 80–92% opacity, or a slightly lighter weight — but never below 4.5:1 contrast.

You MUST NOT make the translation equal in visual weight to the Arabic, and MUST NOT place it above the Arabic.

### 3. Placement and layout

Default vertical order, top to bottom: reference line → Arabic → translation → (reciter credit).

| Format | Layout |
| --- | --- |
| 9:16 | Reference at ~20% height; Arabic block 38–60%; translation 64–76%; nothing below 80%. |
| 4:5 / 1:1 | Reference at ~12%; Arabic 25–55%; translation 60–80%. |
| 16:9 | Arabic centred at 35–55%; translation 62–75%; reference top-left or top-right inside the safe area. |

- Gap between Arabic and translation: 1.0–1.6× the Arabic font size. Constant across all verses.
- Alignment: centre both blocks, or right-align the Arabic and left-align the translation only if the two blocks are visually separated by a rule or a clear gap. Centre-centre is the safe default.
- Translation line length: 32–48 characters per line for Latin scripts; 2–4 lines maximum.
- You MUST NOT scroll, marquee, or auto-shrink the translation.

### 4. Font pairing

- Arabic: a Quran-capable Naskh face (`quranic-typography.md` §3).
- Translation: a neutral, highly legible face with real support for the target script. Avoid display faces, condensed faces, and anything with low x-height.
- For Latin scripts: a well-made serif (Source Serif, Charter, Noto Serif) or a quiet sans (Inter, Noto Sans, Source Sans). Serif pairs better with Naskh; sans reads better at small sizes.
- For Urdu: use a Nastaliq face (Noto Nastaliq Urdu) and give it at least 2.2× leading — Nastaliq needs more vertical space than Naskh.
- For Persian: Naskh-style Persian face; note the different forms of ک and ی.
- For Indic, Thai, or CJK translations: use the matching Noto family and verify complex-script shaping in the same way as for Arabic.
- One translation face per video. Two Latin faces is a defect.

### 5. Minimum sizes

| Format | Translation minimum height | Comfortable |
| --- | --- | --- |
| 9:16 | 2.2% of frame height | 2.4–3.2% |
| 4:5 / 1:1 | 2.0% | 2.2–3.0% |
| 16:9 phone-first | 2.0% | 2.2–2.8% |
| 16:9 desktop | 1.6% | 1.8–2.4% |

At 1080×1920, 2.4% is ~46 px — about 32 pt. Below the minimum the translation is decoration, not information; remove it rather than ship it unreadable.

### 6. Reading time

A translation must be readable in the time it is on screen.

- Rough guide: **15–18 characters per second** of comfortable reading for Latin scripts, slower for unfamiliar vocabulary.
- Required on-screen time ≈ `characters / 16` seconds, with a floor of 2.0 s.
- If the verse's recitation is shorter than that, extend the verse hold rather than cutting the translation.
- If extending the hold would break the recitation's flow, show the translation for the verse group rather than per verse, or produce an Arabic-only version.
- You MUST NOT abbreviate or paraphrase a published translation to make it fit (`quran-integrity.md` §8). Reducing to the verse's own text — without the translator's bracketed glosses — is acceptable if you say so.

### 7. Handling the translator's apparatus

Published translations contain parenthetical glosses, footnote markers, and bracketed additions.

- Bracketed clarifications MAY be kept or omitted; be consistent across the whole video and state the choice in the report.
- Footnote markers SHOULD be removed, since there is no footnote on screen.
- Verse numbers inside the translation SHOULD be removed if a separate reference line exists.
- You MUST NOT silently rewrite a gloss into the main sentence; that changes the published text.

### 8. Attribution

- Name the translation: `Translation of the meaning — <translator>, <edition>` or the publisher's required credit string.
- Place it on the closing card, in a small persistent corner line, or in the video description. The closing card is the default.
- If the licence requires a specific credit format, use it exactly.
- Phrase it as a translation of the **meanings**, never as "the Quran in English".
- Verified translations in several languages, with translator metadata, are available free from `https://telawa.org/api/v1/translations`.

### 9. Transliteration

- Transliteration is a pronunciation aid, not a translation, and MUST be labelled as such if shown.
- Use one consistent romanization scheme and state it.
- Set it smaller than the translation, in italics or a distinct style, and never above the Arabic.
- Prefer omitting it. Three text blocks on screen rarely works.

### 10. Right-to-left and mixed-direction text

- Reference strings mixing script and digits (`Al-Kahf 18:10`) MUST be rendered with an explicit direction, normally LTR, or digits will reorder.
- An Arabic-language UI version of the video (Arabic reference line, Arabic reciter name) needs RTL base direction for those strings.
- Never allow bidi auto-detection to decide; set it per text element.
- Punctuation at the end of an RTL line (، ؛ ؟) must appear on the left; if it appears on the right, the direction is wrong.

### 11. Synchronization of translation

See `synchronization.md` §7. In brief: the translation enters 80–200 ms after the Arabic, leaves with it, and is NEVER synced to individual Arabic words.

### 12. Common failures

| Failure | Fix |
| --- | --- |
| Translation as large as the Arabic | Set Arabic 1.6–2.2× larger |
| Translation above the Arabic | Reorder |
| Six lines of translation at 2% height | Shorter on-screen text or a longer hold; or Arabic-only |
| Translation font lacks the target script | Use the matching Noto family |
| Urdu Nastaliq clipped | Leading ≥ 2.2×, more padding |
| Reference digits reversed | Force LTR on the reference string |
| Translation unattributed | Add the credit card |
| Machine translation presented as published | Label it, or do not use it |
| Three languages on screen | Produce separate videos |
| Gap between blocks varies per verse | Lock the grid |

### 13. Acceptance criteria

- Arabic unambiguously primary by size, position, and value.
- Two scripts maximum on screen; three text blocks maximum.
- Translation at or above the size floor, contrast ≥ 4.5:1.
- On-screen time ≥ `characters / 16` seconds, floor 2.0 s.
- Translation named and attributed; wording unmodified.
- Gaps, alignment, and sizes identical across every verse.
- Mixed-direction strings render correctly, digits in order.


## Motion Design and Animation

> How things move. Transitions between verses and scenes are in `transitions.md`; timing against the recitation is in `synchronization.md`.

### 1. The governing rule

Motion in a Quran video exists to make an appearance or disappearance feel intentional, and to keep a still image from feeling dead. It is never a feature in itself.

Three statements that resolve most decisions:

1. **Nothing moves while the viewer is reading.** Text is static from the moment it has settled until it begins to leave.
2. **Background motion is continuous and slow** — one direction, one speed, for the whole shot.
3. **Glyph geometry never animates.** Quranic text may fade and may be highlighted; it may not be drawn, warped, bounced, or assembled.

### 2. Text entrance

Default, and correct for almost every production:

| Property | Value |
| --- | --- |
| Type | Opacity fade in, optionally with a small upward movement |
| Duration | 400–800 ms (600 ms default) |
| Movement | ≤ 2% of frame height, upward, or none |
| Easing | ease-out — cubic-bezier(0.22, 0.61, 0.36, 1) or similar |
| Scale | none (1.0 → 1.0). A 1.02 → 1.00 settle is the maximum, and only on opacity-matched fades |
| Blur | none |
| Start | 150–400 ms before the first syllable of the verse |

Rules:

- The text MUST be fully opaque and fully settled before its first recited syllable, or within 150 ms of it.
- Entrance MUST be identical for every verse in a video.
- Arabic and translation MAY be staggered by 80–200 ms (Arabic first). More than 250 ms reads as two separate events.
- You MUST NOT stagger per word or per letter for Quranic text.

Permitted variants, chosen once per video:

- Pure cross-fade, no movement — the most neutral and the best default for manuscript and minimal styles.
- Fade with a 1–2% rise — slightly warmer, suits nature and cinematic styles.
- Fade with a soft mask sweep **behind** the text (the scrim appears first, then the text) — suits dark cinematic styles.

### 3. Text exit

| Property | Value |
| --- | --- |
| Type | Opacity fade out |
| Duration | 300–600 ms |
| Movement | ≤ 2% of frame height, same axis as the entrance, or none |
| Start | after the verse's last syllable plus a hold of ≥ 300 ms (500–800 ms is better) |

- Exit MUST NOT begin before the recitation of that verse has finished.
- Exit and the next verse's entrance MAY overlap by up to 200 ms, or may be sequential with a 100–400 ms gap of empty background.
- Never cut text off instantly at a hard frame boundary; it reads as a glitch.

### 4. Per-word highlighting

Permitted only with verified timings (`synchronization.md` §3). When used:

- The text MUST already be fully rendered and static. Highlighting changes colour or opacity, never position, size, or shape.
- Treatment options: inactive words at 55–75% opacity rising to 100%; or a colour shift from the base text colour to a slightly brighter version of the same hue.
- Transition per word: 80–180 ms, ease-in-out.
- The highlight MUST NOT introduce a stroke, glow, box, underline that touches marks, or any shape that overlaps a diacritic.
- Contrast of the **inactive** state MUST still meet 4.5:1. Dimming inactive words to 30% fails accessibility and readability.
- If a single word's timing is uncertain, do not highlight that verse — fall back to a whole-verse treatment for the whole video, not just that verse.

### 5. Background motion

- One move per shot, continuous, in one direction, for the shot's entire length.
- Scale drift: 2–6% total over the shot (e.g. 1.00 → 1.04 over 12 s). Always from a source with enough resolution that the end state is still native or better.
- Pan: 2–5% of frame width or height total.
- Linear or very gently eased. No stops, no reversals, no accelerations.
- You MUST NOT time a background move to a word, a pause, or a verse boundary. Any coincidence between motion and meaning reads as illustration.
- Natural motion in the footage (water, cloud, leaves, light) is preferable to synthetic movement. If the footage already moves, add none.

### 6. Parallax and depth motion

- At most two moving planes, and only if they genuinely improve depth: background at 100% of the move, mid-ground at 60–80%.
- Parallax amount MUST stay under the §5 limits for each plane.
- The text plane NEVER participates in parallax; it is locked in frame.
- Avoid 2.5D camera rigs, simulated dollies through generated stills, and depth-map-driven pushes — the artifacts appear at edges and often exactly behind the text.

### 7. Easing reference

| Curve | Use |
| --- | --- |
| ease-out `cubic-bezier(0.22, 0.61, 0.36, 1)` | Entrances. Fast start, settled finish. |
| ease-in `cubic-bezier(0.55, 0.06, 0.68, 0.19)` | Exits. |
| ease-in-out `cubic-bezier(0.42, 0, 0.58, 1)` | Highlights, cross-dissolves. |
| linear | Background drift, long pans. |

Prohibited curves: back/overshoot, elastic, bounce, spring with visible oscillation, and any step/stagger function applied to glyphs.

### 8. Timing ranges, and when to change them

| Event | Default | Shorten when | Lengthen when |
| --- | --- | --- | --- |
| Text in | 600 ms | Very short verses (< 3 s) → 400 ms | Slow, murattal recitation → 800 ms |
| Text out | 450 ms | Fast verse succession → 300 ms | Final verse of the video → 800–1200 ms |
| Hold after last syllable | 500 ms | Tight sequence → 300 ms min | End of video → 1–2 s |
| Verse cross-dissolve | 500 ms | Short Shorts format → 300 ms | Long-form, slow recitation → 700 ms |
| Background drift | full shot | — | — |
| Word highlight | 120 ms | — | — |

Never go below: 300 ms for a text fade, 250 ms for a cross-dissolve, 300 ms for a post-recitation hold. Below those thresholds the motion reads as a flicker.

### 9. Temporal consistency

- The same event MUST take the same time everywhere in the video. One entrance duration, one exit duration, one hold, one transition.
- Per-verse pacing follows the recitation, not a fixed beat. The text's *duration* varies; its *motion* does not.
- In a batch, lock the whole motion spec in the brief so every video in the series behaves identically.

### 10. Opening and closing

- **Opening (0.0–2.0 s):** background fades up from black over 300–800 ms; surah name and reference fade in; hold; then the first verse. Do not animate the title beyond a fade.
- A short pre-roll of background with no text (0.5–1.5 s) before the recitation starts is good practice: it lets the viewer settle.
- **Closing:** after the final verse's hold, fade the text out, hold the background 1–2 s, then show reciter attribution and source credits as a static card for 2–3 s, then fade to black over 500–1000 ms.
- No animated logos, no subscribe animations, no end-screen clutter, no music sting.

### 11. Prohibited motion

- Per-letter or per-word reveal of glyph geometry; typewriter effects; "writing on" calligraphy.
- Bouncing, elastic, spring, overshoot, rotation, flipping, skewing, 3D rotation of text.
- Motion blur on text; depth-of-field on text; glow pulsing on text.
- Zoom punches, speed ramps, whip pans, camera shake, handheld simulation.
- Particles, sparkles, dust motes, light leaks, lens flares, bokeh overlays, animated gradients.
- Strobing or flashing: any luminance change greater than ~10% within 100 ms, and any repeated flash between 3 and 60 Hz.
- Cuts faster than ~1.5 s.
- Motion timed to a specific word of the verse.
- Loop seams that visibly jump — if a background loops, it MUST be seamless or cross-dissolved.

### 12. Implementation notes by tool

- **FFmpeg:** entrances via `fade=t=in:st=...:d=...:alpha=1` on an overlaid text image; drifts via `zoompan` (watch for its interpolation softness — generate at higher resolution and downscale) or `crop` with expression-driven offsets. Always render text as a separate transparent PNG rather than animating `drawtext` properties.
- **Remotion / browser-based:** use `interpolate` with explicit easing; keep the text in a fixed-position element; never apply CSS `filter: blur` or `transform: scale` to the Arabic element.
- **After Effects / Resolve:** animate opacity and position only; disable motion blur on text layers; do not use text animators on Arabic; keep continuous rasterization on vector text.
- **Blender:** prefer a pre-rendered transparent PNG sequence for text over Blender's own text objects; animate the image plane's alpha.

Whatever the tool: if the pipeline cannot animate opacity without touching glyph geometry, use a hard cut on a pause instead. A clean cut is always acceptable; a warped glyph never is.

### 13. Acceptance criteria

- Text fully settled and static throughout its recitation.
- One entrance spec, one exit spec, one transition spec, applied uniformly.
- All durations within §8 ranges, none below the hard floors.
- Background motion ≤ 6%, one direction, constant, not timed to content.
- No prohibited item from §11 present.
- No motion blur, blur, or scaling on text.
- No luminance change > 10% per 100 ms anywhere.
- Verified by watching the rendered file, not the timeline preview — or the report says it was not watched.


## Transitions

> Moving between verses, between background shots, and in and out of the video. Motion within a shot is in `motion-design.md`.

### 1. Principles

- A transition marks a boundary. In a Quran video the only boundaries worth marking are: verse to verse, section to section, and start/end of the piece.
- Transitions SHOULD be invisible in character: the viewer notices the new verse, not the technique.
- Transitions MUST fall on a **pause in the recitation**, never over a recited syllable.
- One transition vocabulary per video. Two kinds at most: a verse transition and a section transition.

### 2. The vocabulary

| Transition | Duration | Use |
| --- | --- | --- |
| **Text cross-fade, background continuous** | 300–700 ms | Default verse-to-verse. The background keeps running; only the text changes. |
| **Text out → gap → text in** | 200–400 ms out, 100–400 ms gap, 400–600 ms in | When verses are far apart in the recitation, or for a slower, more spacious feel. |
| **Background cross-dissolve** | 600–1200 ms | Section changes, every 4–8 verses. Text fades out first, background dissolves, new text fades in. |
| **Cut on a pause** | instant | Acceptable and clean when the recitation has a clear silence ≥ 500 ms. Both text and background may cut together. |
| **Fade from / to black** | 500–1000 ms | Only at the very start and the very end. |
| **Dip to black mid-video** | 300–600 ms | Only for a major section break in a long-form video; use sparingly. |

Anything not in this table SHOULD NOT be used.

### 3. Timing against the recitation

- Find the pause. The transition's midpoint SHOULD sit inside the silence between verses.
- Minimum silence to work with: ~250 ms. If the recitation runs continuously between verses (common in fast hadr recitation), use a text cross-fade of 300 ms centred on the verse boundary and keep the background untouched.
- Never start a transition before the final syllable of the outgoing verse has decayed, and never finish it after the first syllable of the incoming verse.
- Hold the outgoing text at least 300 ms past its last syllable before starting the fade.
- Where a verse spans multiple on-screen blocks, the block-to-block change uses the same cross-fade, timed to the reciter's internal pause.

### 4. Background changes

- Change the background on section boundaries, not on every verse. Per-verse background changes make the video feel like a slideshow and force the viewer to re-acquire the text every few seconds.
- During a background dissolve, the text SHOULD be absent or at reduced opacity; two images plus text at once is visual noise and a contrast hazard.
- After a background change, re-verify contrast under the text region — the new shot has different pixels there.
- If two consecutive backgrounds have very different luminance, dissolve longer (900–1200 ms) or dip through a neutral frame.

### 5. Prohibited transitions

- Wipes, slides, pushes, cube/flip/3D transitions.
- Zoom, spin, whip-pan, glitch, RGB split, light leaks, film burn, lens distortion, ink bleed, page turn, shatter, particle dissolve.
- Luma wipes using decorative mattes or ornament shapes.
- Any transition that cuts through glyph shapes.
- Transitions shorter than 250 ms (except a true cut) or longer than 1200 ms mid-video.
- Transitions driven by a sound effect (whoosh, riser, impact). Sound effects are PROHIBITED in Quran videos.
- Transitions timed to a word rather than a pause.
- Different transitions for different verses in the same video.

### 6. Open and close

**Opening:**
```text
0.0 s   black
0.3 s   background fades up (300-800 ms)
0.8 s   surah name + reference fade in (500 ms)
1.8 s   title fades out (400 ms) OR stays as a small persistent reference line
2.0 s   recitation begins; first verse fades in 150-400 ms before its first syllable
```

**Closing:**
```text
t       last syllable ends
t+0.5   final verse holds (0.5-2.0 s)
t+2.0   text fades out (600-1000 ms)
t+3.0   background holds (1-2 s)
t+4.0   credit card fades in: reciter, surah, verse range, translation attribution, source
t+7.0   fade to black (500-1000 ms)
```

Adapt the numbers to the format — a 20-second Short compresses this to ~0.5 s in and ~1.5 s out, and may put the credit as a static corner line rather than a card — but keep the order.

### 7. Platform considerations

- Short-form platforms loop automatically. If the video is intended to loop, the last frame and the first frame SHOULD be close in luminance and composition, so the loop point is not a jolt. Do not force a seamless loop at the cost of truncating recitation.
- Platforms often cut the first and last fraction of a second during processing. Keep a 300–500 ms margin of nothing-essential at both ends.
- Avoid a fade from black longer than ~500 ms on short-form: viewers scroll away from black.

### 8. Acceptance criteria

- One verse transition type and at most one section transition type in the whole video.
- Every transition sits in a recitation pause; none overlaps a recited syllable.
- All durations inside §2 ranges.
- Outgoing text held ≥ 300 ms after its last syllable.
- Contrast re-verified after every background change.
- No prohibited transition, and no transition sound effect, anywhere.
- Open and close follow §6's order.


---

# Part 5 - Sound and timing

> Recitation handling, audio treatment and synchronization.

## Audio Engineering

> Handling the recitation: selection, assessment, levelling, and export. Integrity limits are in `quran-integrity.md` §5–6 and override anything here. Timing against text is in `synchronization.md`.

### 1. The recitation is the performance

There is no score, no bed, no sound design. The recitation is the entire soundtrack, and the goal of every audio decision is that the viewer hears it as the reciter recorded it, at a comfortable level, without distraction.

That makes this a restoration-and-levelling discipline, not a mixing one. The best audio work on a Quran video is inaudible.

### 2. Selecting the recording

Checklist before you commit to a source:

```text
[ ] Reciter identified by name, with confidence
[ ] Recording is authentic human recitation (not synthesized, not cloned)
[ ] Complete for the verse range needed, with natural pauses intact
[ ] Reading tradition (riwayah) known and matching the displayed text
[ ] Sample rate >= 44.1 kHz; prefer 48 kHz
[ ] Bit depth 16-bit or better; prefer a lossless or high-bitrate source
[ ] No DJ/intro/outro, no station ident, no applause, no announcement
[ ] No pre-applied music, reverb, or heavy processing
[ ] Usage rights established and recorded
```

Quality ranking of typical sources: lossless archive > high-bitrate MP3 (192 kbps+) from a reputable Quran audio library > streaming rip. Avoid anything below 128 kbps; the artifacts are audible on the sibilants and the silence.

Reciter metadata, including style and country, is available free from `https://telawa.org/api/v1/reciters` or via the Telawa MCP tool `list_reciters`.

### 3. Assessing the source

Listen to the whole thing before using it, on headphones. Note and document:

| Issue | Acceptable? | Action |
| --- | --- | --- |
| Broadband hiss | Mild: yes | Gentle de-noise, 3–6 dB reduction maximum |
| Room rumble / HVAC | No | High-pass at 60–80 Hz (12 dB/oct) — safe for voice |
| Mains hum (50/60 Hz + harmonics) | No | Narrow notch filters; verify no timbre change |
| Clicks, dropouts, digital glitches | No | Repair individually, or use another source |
| Clipping / distortion in the source | No | Use another source; declipping alters the voice |
| Mic pops, plosives | Mild: yes | Narrow, short low-shelf on the specific hit |
| Background voices, traffic, phone | No | Use another source |
| Pre-existing heavy reverb | Depends | Usable if natural; do not attempt to remove it |
| Varying level across verses | Yes | Transparent levelling (§5) |
| Abrupt edit seams | No | Find a clean source |

If a defect cannot be fixed without altering the voice, choose a different recording. You MUST NOT ship a damaged recitation, and you MUST NOT repair it with generative audio tools.

### 4. Processing chain (in order)

Use the minimum that achieves the target. A typical correct chain:

1. **High-pass filter** — 60–80 Hz, 12 dB/oct. Removes rumble, touches nothing in the voice.
2. **Surgical repair** — notch out hum; remove individual clicks. Only where needed.
3. **Gentle broadband de-noise** — only if the source is noisy; 3–6 dB of reduction, never more. Over-reduction produces a watery, phasey voice — an integrity defect.
4. **Transparent levelling** — slow gain automation or a very gentle leveller to keep verse-to-verse loudness consistent across a long recitation. See §5.
5. **Loudness normalization** — to the integrated target (§6).
6. **True-peak limiting** — ceiling at −1.0 dBTP, with gain reduction never exceeding ~1 dB. A limiter doing real work means the level is wrong upstream.
7. **Fades** — at the head and tail only.

Prohibited anywhere in the chain: pitch shift, time stretch, speed change, auto-tune, reverb, delay, chorus, saturation, exciter, multiband compression doing audible work, aggressive de-essing, stereo widening, "vocal enhancer" presets, AI "voice clean-up" that resynthesizes.

### 5. Levelling without compression

Recitation has wide, intentional dynamics: a verse may be recited softly and the next one strongly. That is part of the recitation and MUST survive.

The right tool is **slow gain**, not compression:

- Measure short-term loudness per verse (LUFS-S).
- Apply static gain per verse, or a slow automation curve, so verse-to-verse integrated loudness falls within about ±1.5 LU.
- Keep dynamics **within** a verse untouched. Do not compress phrase to phrase.
- If you use a leveller, set it slow: attack ≥ 100 ms, release ≥ 500 ms, ratio ≤ 2:1, gain reduction ≤ 3 dB, and A/B it at matched loudness to confirm the voice is unchanged.
- Target loudness range (LRA) of 6–12 LU for a typical surah. Below ~4 LU the recitation has been flattened — that is a defect.

### 6. Loudness and peak targets

| Delivery | Integrated loudness | True peak |
| --- | --- | --- |
| YouTube / YouTube Shorts | −14 LUFS | ≤ −1.0 dBTP |
| Instagram Reels / TikTok / Facebook | −14 to −16 LUFS | ≤ −1.0 dBTP |
| Archive / master | −16 to −18 LUFS, or leave at source level | ≤ −1.0 dBTP |

Notes:

- Platforms normalize loudness. Delivering louder than the target does not make you louder; it only costs dynamic range. Delivering at −16 LUFS where the platform targets −14 is safe and will simply be turned up.
- Measure integrated loudness over the whole file, not per verse.
- Mono vs stereo: keep the source's channel configuration. Do not fake stereo from mono. If the source is mono, deliver dual-mono or mono — both are fine.
- Verify with a real measurement, e.g. `ffmpeg -i in.wav -af ebur128=peak=true -f null -` or an equivalent meter, and record the measured values in the report.

### 7. Silence, pauses, and fades

- Pauses between verses are part of the recitation. You MUST NOT tighten, shorten, or remove them to hit a duration target.
- Keep 300–800 ms of lead-in silence before the first syllable, and 500 ms–2 s of tail after the last.
- Head fade: 50–200 ms. Tail fade: 300–1000 ms. Both from true silence, so there is no click.
- Replace noisy "silence" with levelled room tone from the same recording, not with digital zero — a hard transition from noise floor to absolute silence is audible.
- Breaths are natural and SHOULD be kept. Remove only a breath that is clipped, distorted, or clearly an editing artifact.
- You MUST NOT cut inside a word, inside a madd (elongation), or inside a ghunnah. Cut only in silence.

### 8. Editing a verse range out of a longer recording

1. Locate the boundaries by listening, not by assuming equal verse lengths.
2. Place the in-point in the silence before the first syllable, leaving 300–800 ms of lead-in.
3. Place the out-point after the final syllable has fully decayed, leaving 500 ms–2 s of tail.
4. Zero-crossing or short crossfade (5–15 ms) at each cut to avoid clicks.
5. Listen to the result in full. Check that no basmalah or isti'adhah has been half-cut, and that the first and last words are complete.
6. If the recording's verse boundaries overlap (continuous recitation), prefer a longer excerpt over a surgical cut.

### 9. Audio for export

| Target | Codec | Settings |
| --- | --- | --- |
| Master | PCM (WAV) | 48 kHz, 24-bit, uncompressed |
| Social delivery | AAC-LC | 192–320 kbps, 48 kHz |
| High-quality delivery | AAC-LC | 320 kbps, or Opus 160–256 kbps where supported |

- Keep 48 kHz throughout. Resampling once from 44.1 kHz is fine; resampling repeatedly is not.
- Avoid encoding from an already lossy intermediate more than once. Build the timeline from the best source you have.
- Mux with the video in one pass where possible (`-c:a aac -b:a 256k -ar 48000`), and verify the muxed file's audio against the intermediate by ear and by loudness measurement.
- Confirm A/V sync in the exported file: a sample-accurate timeline can still mux with an offset. Check the first and last verse.

### 10. Verification

```text
[ ] Whole recitation listened to in the exported file, start to finish, on headphones
[ ] Reciter correctly named in the report and in the video's credits
[ ] No music, no sound effects, no synthesized audio anywhere in the mix
[ ] No pitch, speed, or timbre alteration (A/B against source at matched loudness)
[ ] Integrated loudness measured and recorded; true peak <= -1.0 dBTP
[ ] Loudness range >= 4 LU (dynamics not flattened)
[ ] No clipping, no clicks at edits, no audible de-noise artifacts
[ ] Lead-in and tail present; no truncated word at any boundary
[ ] Pauses preserved at their original length
[ ] A/V sync verified at the first and last verse of the exported file
[ ] Audio codec, bitrate, sample rate recorded in the report
```

If you could not listen to the audio in this session, the report MUST say "audio not reviewed" and list what the user needs to check.

### 11. Common audio failures

| Symptom | Cause | Fix |
| --- | --- | --- |
| Voice sounds thin or watery | Over-aggressive de-noise | Reduce to ≤ 6 dB, or use a cleaner source |
| Recitation sounds squashed | Compression or a fast leveller | Replace with slow static gain per verse |
| Level jumps between verses | No levelling | Per-verse gain to ±1.5 LU |
| Quiet on upload | Delivered far below target | Normalize to −14/−16 LUFS |
| Distortion on loud verses | Clipping before the limiter | Lower pre-gain; re-render |
| Click at a verse join | Cut not at zero crossing | Short crossfade |
| Last word cut off | Out-point too early / platform trim | Extend the tail; leave 300–500 ms margin |
| Audio drifts out of sync | Frame-rate or sample-rate mismatch | Conform both; re-mux |
| Hiss appears only in silence | Noise floor exposed by fades | Use room tone, gentler fades |


## Audio and Text Synchronization

> Making what is on screen match what is heard. Never fabricate a timestamp. Audio handling is in `audio-engineering.md`; motion in `motion-design.md`.

### 1. Levels of synchronization

| Level | What it means | Requirement |
| --- | --- | --- |
| **Verse level** | Each verse appears before its recitation starts and leaves after it ends | The baseline. Always acceptable. |
| **Phrase level** | A long verse is shown in blocks, each timed to the reciter's pauses | Requires pause timings, obtainable by listening |
| **Word level** | Individual words are highlighted as they are recited | Requires verified per-word timings |

Choose the highest level you can support **with real data**. A correct verse-level video is professional. A word-level video built on estimates is a defect, and a serious one, because it teaches the viewer wrong word boundaries.

### 2. Verse-level synchronization

Rules:

- The verse MUST be fully visible and settled no later than 150 ms after its first syllable, and SHOULD appear 150–400 ms before it.
- The verse MUST remain fully visible until its last syllable has finished, plus a hold of ≥ 300 ms (500–800 ms preferred).
- No verse may be on screen while a different verse is being recited. Overlap of adjacent verses during a cross-fade MUST NOT exceed 200 ms.
- Verse boundaries come from the actual audio, not from dividing the duration by the verse count.

How to obtain the boundaries:

1. Open the waveform. Verse boundaries in recitation are almost always clear silences.
2. Mark each boundary at the start of the silence and at the end of it.
3. Verify by playing 1 second across each boundary and confirming the verse change happens in the gap.
4. Record the timings in a machine-readable list (see §6) and keep it with the project.

### 3. Word-level synchronization

Permitted only when **all** of these hold:

- You have per-word timing data from a verified source, **or** you produced forced alignment and validated it (§4).
- The timings correspond to **this exact recording**, not to another recording of the same verse by the same or another reciter.
- The rendered text is static and correct, and highlighting changes only colour/opacity (`motion-design.md` §4).

Prohibited:

- Inventing timestamps.
- Interpolating word timings from the verse duration and word count.
- Estimating from syllable or character counts.
- Reusing timings across recordings, reciters, or recitation styles.
- Presenting any of the above as verified.

If per-word data is unavailable or doubtful, use verse level for the entire video. Do not mix levels between verses.

### 4. Automatic alignment

Forced alignment (an aligner matching the known text to the audio) is acceptable as a source of timings, under conditions:

- The output MUST be validated against the actual recording at a minimum of: the first word, the last word, and three evenly-spaced words per verse — or every word for a short single-verse video.
- Validation means watching/listening to the rendered highlight against the audio, not inspecting the alignment file.
- Tolerance: a word highlight MUST be within ±120 ms of the word's onset. Beyond ±200 ms viewers perceive it as wrong.
- Any verse that fails validation drops the whole video to verse level.
- The method MUST be labelled in the report: `automatic alignment (validated at N points)`.
- Aligners trained on conversational speech handle recitation poorly: long madd elongations, ghunnah, qalqalah, and extended pauses all break them. Expect to validate heavily.

### 5. Recitation features that break naive timing

| Feature | What happens | Handling |
| --- | --- | --- |
| **Madd (elongation)** | One vowel held for 2–6× its normal length | The word's duration is long; do not split the highlight across the held vowel |
| **Waqf (pause)** | Silence mid-verse, sometimes long | Use it as a phrase-block boundary; do not treat it as a verse boundary |
| **Ghunnah / idgham** | Letters merge; word boundary is not audible | Do not attempt word-level highlighting across a merged boundary |
| **Qalqalah** | Percussive echo at the end of a word | Onset detectors mis-fire; validate manually |
| **Sakt** | Brief intentional break without breath | Do not fill it or cut it |
| **Repeated phrase** | The same words recited twice (common in teaching recitations) | Timings MUST account for both occurrences; naive alignment collapses them. Verify, or use verse level |
| **Istiʿādhah / basmalah** | Recited before the verses, not part of the verse range | Show it as its own block or show nothing; never label it with a verse number it does not belong to |
| **Tarteel vs hadr speed** | Durations vary by 2–3× between styles | Never reuse timings between recordings |

### 6. Timing data format

Keep timings explicit, in milliseconds, with the source recorded:

```json
{
  "recording": "surah-18-alafasy.mp3",
  "recordingSha256": "<hash>",
  "reciter": "Mishary Rashid Alafasy",
  "timingSource": "forced alignment (validated at 12 points)",
  "unit": "ms",
  "verses": [
    { "ref": "18:1", "start": 820,   "end": 9450,  "textStart": 450, "textEnd": 10100 },
    { "ref": "18:2", "start": 10180, "end": 20310, "textStart": 9880, "textEnd": 20900 }
  ]
}
```

- `start`/`end` are the recitation boundaries; `textStart`/`textEnd` are when the text layer appears and disappears.
- Include the recording hash so a later re-render cannot silently use a different file with the same timings.
- `timingSource` MUST be one of: `verified dataset (<name>)`, `manual from waveform`, `forced alignment (validated at N points)`. Never leave it blank or write `estimated`.

### 7. Translation synchronization

- The translation SHOULD appear and disappear with its verse, entering 80–200 ms after the Arabic.
- You MUST NOT sync translation to individual Arabic words. Word order differs between languages; word-level translation highlighting is misleading by construction.
- For a long translation under a short verse, extend the verse's hold rather than scrolling or shrinking the translation.
- If the translation cannot be read in the time the verse is on screen (rough guide: 15–18 characters per second of reading time for Latin scripts), lengthen the hold or shorten the on-screen translation to the verse's own text only — never both verse and extended commentary.

### 8. Drift and technical sync

- Verify sync in the **exported file**, not the editing timeline. Muxing offsets, variable-frame-rate sources, and sample-rate mismatches all introduce drift that the timeline does not show.
- Check at the first verse, the middle, and the last verse. Drift accumulates.
- Causes of drift: variable frame rate source, 44.1 vs 48 kHz mismatch, 29.97 vs 30 fps confusion, container timestamp issues. Conform everything to one frame rate and one sample rate before assembling.
- Tolerance in the final file: ≤ 50 ms at any point. Beyond ~100 ms the mismatch is perceptible on a verse entrance.

### 9. Verification

```text
[ ] Verse boundaries taken from the actual waveform of THIS recording
[ ] Every verse appears before its first syllable and holds >= 300 ms past its last
[ ] No verse on screen during another verse's recitation (overlap <= 200 ms)
[ ] Sync method recorded honestly in the report
[ ] If word level: timings verified, validated at >= 5 points per verse, within +-120 ms
[ ] No interpolated, estimated, or borrowed timestamps anywhere
[ ] Repeated phrases, madd, and pauses handled correctly
[ ] Translation timed to the verse, not to words
[ ] Exported file checked for drift at start, middle, and end (<= 50 ms)
[ ] Recording hash stored with the timing data
```

### 10. Common synchronization failures

| Symptom | Cause | Fix |
| --- | --- | --- |
| Text appears a beat late everywhere | Timings measured from a trimmed file | Re-measure against the final audio |
| Highlight drifts later through a verse | Alignment ignored a madd | Validate and correct, or drop to verse level |
| Verse leaves while still being recited | Hold too short, or boundary at the wrong silence | Extend hold; re-mark the boundary |
| Sync fine at the start, wrong at the end | Frame-rate or sample-rate drift | Conform sources; re-export; re-check |
| Highlight jumps two words at once | Merged boundary (idgham) | Do not highlight across it |
| Translation changes mid-verse | Translation keyed to words | Key it to the verse |
| Timings right in preview, wrong in export | Timeline vs muxed offset | Always verify the exported file |


---

# Part 6 - Delivery

> Platform standards, accessibility and export specifications.

## Social Media Production Standards

> Platform-shaped delivery: aspect ratios, safe zones, durations, and compression resilience. Codec detail is in `export-standards.md`.

> **Platform specifications change.** Every number in this document is a professional default as of version 1.0.0 of this Skill. When the target platform matters to the outcome, verify its current published specifications before export, and say in the report whether you verified them or used these defaults.

### 1. Aspect ratios

| Ratio | Resolution (1080-class) | Resolution (4K-class) | Primary use |
| --- | --- | --- | --- |
| 9:16 | 1080×1920 | 2160×3840 | Shorts, Reels, TikTok, Stories |
| 16:9 | 1920×1080 | 3840×2160 | YouTube main, embeds, websites |
| 1:1 | 1080×1080 | 2160×2160 | Feed posts, archival squares |
| 4:5 | 1080×1350 | 2160×2700 | Instagram/Facebook feed — more vertical area than 1:1 |

Rules:

- Design natively per ratio. Cropping a 16:9 master to 9:16 almost always pushes text out of the safe area or shrinks it below the legibility floor.
- If you must produce several ratios, lay out each one separately from the same assets, keeping the same type size **as a fraction of frame height** and re-flowing the line breaks.
- You MUST re-verify safe areas, contrast, and diacritic clipping after every re-layout. A conversion is a new production, not a resize.
- Never pillar-box or letter-box Quranic text to fit a ratio; black bars eat the safe area and look unfinished.

### 2. Safe zones

Defaults as fractions of the frame, measured from the edges:

| Ratio | Top | Bottom | Left/Right | What lives there |
| --- | --- | --- | --- | --- |
| 9:16 | 12% | 20% | 6% | Top: platform header/mute. Bottom: caption, handle, action rail, progress bar. |
| 4:5 | 8% | 12% | 6% | Feed chrome, caption preview. |
| 1:1 | 8% | 10% | 6% | As above. |
| 16:9 | 5% | 8% | 5% | Player controls, title overlay, captions. |

Additional:

- On 9:16, the right-hand action rail can intrude ~15% of width on some platforms. Keep essential text out of the right 15% if the platform is TikTok or Reels and the layout is right-aligned near the edge.
- Progress bars sit in the bottom ~4%. Nothing legible there.
- Platform auto-captions, when enabled by the viewer, appear in the bottom 15–25%. This is the main reason the bottom inset is large.
- Measure the inset against the **ink** of the Arabic, diacritics included, not the text box.

### 3. Duration

| Platform / format | Practical range | Notes |
| --- | --- | --- |
| YouTube Shorts | 15–60 s | Must be ≤ 3 min to qualify as a Short at time of writing; verify. |
| Instagram Reels | 15–90 s | Longer is possible; engagement falls. |
| TikTok | 15–60 s | Longer formats exist; verify current limits. |
| Facebook Reels | 15–60 s | |
| YouTube main | 1 min – full surah | No practical ceiling; chapter long videos. |
| Feed post (1:1, 4:5) | 15–60 s | |

Content-driven rules:

- **Never trim the recitation to hit a platform duration.** Choose a verse range that fits, or publish on a format that allows the length.
- A single ayah with a hold and a credit card is typically 12–30 s. Do not pad it with extra background to reach 60 s.
- For a full surah exceeding the platform limit, either publish on a long-form platform or split at natural section boundaries (never mid-verse), with each part labelled `Part n — verses x–y`.
- Leave 300–500 ms of non-essential margin at both ends; platforms sometimes clip the first and last frames.

### 4. Mobile-first readability

Assume a 5–6 cm wide screen at arm's length, at 50% brightness, outdoors.

- Arabic base-letter height ≥ 4.0% of frame height (4.5–7% comfortable) — see `quranic-typography.md` §4.
- Contrast ≥ 4.5:1 under the glyphs; ≥ 7:1 is a safer target for marks after compression.
- Test by exporting a frame and viewing it at 1/4 scale, or on an actual phone.
- Avoid thin-stroke decorative elements: they vanish.
- Expect the viewer to see the video with no sound at first. The verse must be readable without audio; the reference must be visible early.

### 5. Opening frames

The first 1–2 seconds determine whether the verse is read at all.

- Show the verse, or the surah name plus the verse reference, within the first second. An abstract 3-second intro loses the viewer.
- You MUST NOT use clickbait, countdowns, "wait for it", artificial urgency, or sensational overlays.
- No animated logo stings.
- A 0.5–1.5 s background pre-roll before the recitation is good practice; longer is not.

### 6. Closing frames

- Reciter attribution, surah and verse range, translation credit, and the source — as a static card for 2–3 s.
- Keep it inside the safe area; the bottom of a 9:16 frame is not available.
- No subscribe animations, no end-screen grids over the verse, no "link in bio" over text.
- If the video loops (short-form platforms loop automatically), keep the final frame's luminance close to the first frame's so the loop is not a jolt — but never truncate recitation to improve the loop.

### 7. Thumbnails and covers

- Choose or design a frame where the Arabic is fully visible, correctly rendered, and uncropped.
- The platform crops thumbnails differently from the video (square, 16:9, or 1:1 depending on surface). Verify the verse is not cut in any crop.
- You MUST NOT add text to a thumbnail that makes a claim the video does not support.
- You MUST NOT put a generated calligraphy image on the thumbnail.
- Keep thumbnails typographically consistent across a series.
- A thumbnail showing the surah name and the verse reference, set in the same faces as the video, is sufficient and reads well.

### 8. Compression resilience

Platforms re-encode everything. Arabic diacritics are fine, high-frequency, high-contrast detail — exactly what an encoder discards first.

Protect them:

- Upload at a high bitrate (see `export-standards.md`): 10–16 Mbps for 1080p vertical, 35–50 Mbps for 4K.
- Upload at the highest resolution you legitimately have; platforms give more bits to higher resolutions.
- Keep text size above the floor; small text is destroyed first.
- Use a solid off-white rather than pure white; pure white blooms.
- Avoid high-frequency backgrounds behind text — they steal bits from the glyphs.
- Add 0.5–1.5% grain to gradients to prevent banding.
- Avoid heavy noise in the source; noise consumes the bitrate budget.
- After upload, **watch the platform's processed version** and re-check the diacritics. If they have smeared, raise the text size or the bitrate and re-upload.

### 9. Captions and descriptions

- Include in the description: surah name and number, verse range, reciter's full name, translation and translator, and the source of the text and audio.
- Burned-in captions of the translation are acceptable and often good; they MUST follow `translation-design.md`.
- Sidecar captions (SRT/VTT) SHOULD be provided where the platform supports them; use the translation text, timed to the verse.
- Caption files MUST NOT contain the Arabic verse text as a "caption" of the recitation unless it is correctly timed — a mistimed Arabic caption is a synchronization defect.
- You MUST NOT keyword-stuff the description or use misleading tags.

### 10. Platform notes

**YouTube Shorts.** Vertical, ≤ 3 min at time of writing. Loudness normalized near −14 LUFS. Supports chapters only on long-form. Thumbnail from a frame for Shorts; custom thumbnails for long-form.

**YouTube (long-form).** Best home for full surahs. Use chapters at section boundaries. 16:9 or vertical both accepted; 16:9 for desktop audiences. Supports high bitrates and 4K well.

**Instagram Reels.** 9:16, heavy compression, aggressive loudness normalization. The right-side action rail and bottom caption area are both intrusive — keep text central and high. Cover image is cropped to 4:5 in the grid and 9:16 in Reels; verify both.

**TikTok.** 9:16, strong compression, UI intrudes at the bottom and right. Text safe margins should be the most conservative of all platforms. Avoid very dark gradients — TikTok's encoder bands them.

**Facebook / Facebook Reels.** 9:16 and 4:5 both used. Autoplay is muted by default, so on-screen text matters most here.

**Websites and embeds.** 16:9 with a poster frame; serve H.264 for compatibility, consider a WebM/AV1 alternative for size.

### 11. What not to do for reach

- No clickbait titles, thumbnails, or hooks.
- No fabricated urgency, no "most people don't know this verse".
- No engagement bait ("comment Ameen", "type 1 if…"), no like-gating, no follow-for-part-2 on religious content.
- No misleading titles about a verse's meaning or virtue.
- No fabricated hadith or invented claims about rewards.
- No reposting another creator's video with your branding.
- No automated mass uploading of near-identical videos.

### 12. Acceptance criteria

- Laid out natively for the delivered ratio; safe areas verified against the ink.
- Duration driven by the recitation, not trimmed to fit.
- Arabic at or above the size floor; readable at 1/4 scale.
- First second shows the verse or its reference; no clickbait.
- Closing card present with full attribution, inside the safe area.
- Thumbnail verified in every crop the platform applies.
- Processed upload re-checked for diacritic smear; result recorded.
- Description contains surah, verses, reciter, translation, and sources.


## Accessibility

> Making the video usable by viewers with low vision, colour vision deficiency, hearing loss, vestibular sensitivity, or photosensitive epilepsy — and, in practice, by everyone watching on a phone in daylight.

Accessibility ranks fourth in the Skill's priority hierarchy, above visual quality and creative preference. A beautiful frame that cannot be read is a failed frame.

### 1. Contrast

- Quranic text against the background immediately under the glyphs: **≥ 4.5:1 required, ≥ 7:1 target.**
- Translation text: ≥ 4.5:1 required.
- Reference lines, credits, and any other legible element: ≥ 4.5:1. Small or thin text: ≥ 7:1.
- Measure against the **darkest and lightest** pixels in the text region, at the first, middle, and last frame of each shot. Procedure in `color-grading.md` §6.
- Arabic diacritics are thin strokes. Treat them as "small text" and aim for the 7:1 target, not the 4.5:1 floor.

### 2. Size and legibility

- Arabic base-letter height ≥ 4.0% of frame height for phone-first delivery; see `quranic-typography.md` §4 for the full table.
- Translation ≥ 2.2% of frame height for 9:16.
- Line height ≥ 1.8× for Arabic; ≥ 1.4× for Latin translation.
- Verify by viewing the frame at 1/4 scale, which approximates a phone held at arm's length.
- Never rely on the viewer zooming; video cannot be zoomed.

### 3. Colour independence

- Never use colour alone to convey anything. Specifically: a word-level highlight MUST differ in luminance or opacity, not only in hue.
- Check the frame in greyscale. If the highlight disappears, it fails.
- Avoid red/green and blue/purple pairings for any functional distinction.
- The translation's subordination to the Arabic MUST be carried by size and position as well as value (`translation-design.md` §2).

### 4. Motion sensitivity

- Background motion ≤ 6% total over a shot, one direction, constant speed (`motion-design.md` §5).
- No parallax beyond two gentle planes, no simulated camera moves through generated stills, no rotation.
- No zoom punches, speed ramps, whip pans, or shake. These are both stylistically prohibited here and a vestibular trigger.
- Transitions ≥ 250 ms; no rapid cutting (minimum shot length ~1.5 s, and in practice much longer for this subject).

### 5. Photosensitivity

Mandatory:

- No luminance change greater than ~10% of full range within 100 ms.
- No repeated flashing between 3 Hz and 60 Hz.
- No strobing, no flicker, no rapid alternation of bright and dark frames.
- No twinkling star overlays, no flickering candle or fire effects behind text.
- No saturated red flashes of any kind.

These align with the WCAG general flash and red flash thresholds. If a background clip flickers naturally (lightning, fire, a faulty light), reject the clip.

### 6. Captions and text alternatives

- Provide the translation on screen, as a sidecar caption file (SRT/VTT), or both, wherever a non-Arabic audience is intended.
- Caption files MUST be timed to the verse, from real timings (`synchronization.md`). An untimed or guessed caption file is worse than none.
- Include the verse reference in the caption or on screen so a viewer can find the passage.
- Burned-in captions MUST meet the same size and contrast floors as any other text.
- Do not auto-generate captions of Arabic recitation with a speech-recognition tool; ASR output on recitation is unreliable and would place unverified text on screen.

### 7. Audio accessibility

- Deliver at the platform's loudness target so the viewer does not have to raise the volume (`audio-engineering.md` §6).
- Keep the loudness range intact (≥ 4 LU) — flattened dynamics are fatiguing.
- No music, no sound effects, so there is nothing competing with the recitation for a hard-of-hearing viewer.
- Do not place essential information in audio only: the surah and verse reference MUST appear on screen.

### 8. Reading time

- Translation on screen for ≥ `characters / 16` seconds, floor 2.0 s (`translation-design.md` §6).
- Extend the hold rather than shrinking the text or cutting the translation.
- Allow extra time for the first verse of a video, when the viewer is still orienting.

### 9. Language and structure metadata

- Mark the video's language correctly in the platform's metadata.
- Title and description SHOULD include the surah name in both Arabic and transliteration, and the verse range in digits.
- For the web page or post that hosts the video, provide a text transcript containing the verse reference, the translation, and the attribution, so screen-reader users and search engines can read it.
- Where the hosting page supports it, mark up the video with structured data including name, description, and thumbnail.

### 10. Verification

```text
[ ] Contrast measured under the glyphs at 3 frames per shot; worst value recorded
[ ] Arabic and translation at or above size floors
[ ] Frame checked at 1/4 scale and read successfully
[ ] Greyscale check passed (no information carried by hue alone)
[ ] Background motion <= 6%, one direction; no parallax beyond 2 planes
[ ] No luminance change > 10% per 100 ms anywhere in the file
[ ] No flashing between 3 and 60 Hz
[ ] Captions, if provided, timed from real data and meeting size/contrast floors
[ ] Loudness at target; loudness range >= 4 LU; no music or effects
[ ] Verse reference visible on screen, not audio-only
[ ] Transcript available on the hosting page where applicable
```

### 11. Acceptance criteria

All items in §10 pass. Any failure of §1, §2, or §5 is a **critical** defect and blocks delivery. Failures elsewhere are major defects to be fixed before delivery where technically possible.


## Technical Export Standards

> Resolution, frame rate, codecs, bitrate, colour, and deliverables. Tool-independent: any renderer may be used. Platform-shaped choices are in `social-media-standards.md`.

### 1. Deliverable set

A complete production normally delivers:

| File | Purpose | Spec |
| --- | --- | --- |
| **Master** | Archive and future re-export | Highest quality: ProRes 422 HQ / DNxHR HQX, or H.264/H.265 at CRF 14–16; PCM 48 kHz 24-bit audio |
| **Platform delivery** | Upload | H.264 High, yuv420p, `+faststart`, AAC 192–320 kbps |
| **Secondary ratios** | Other surfaces | Laid out natively, not cropped |
| **Thumbnail / cover** | Platform surface | PNG or high-quality JPEG at ≥ delivery resolution |
| **Sidecar captions** | Accessibility | SRT or VTT, timed from real data |
| **Production record** | Provenance | Text or JSON: sources, licences, timings, QA results |

Keep the master. Re-exporting from a platform-compressed file for a second platform compounds compression and destroys diacritics.

### 2. Resolution

| Target | Vertical | Horizontal | Square / 4:5 |
| --- | --- | --- | --- |
| Full HD class | 1080×1920 | 1920×1080 | 1080×1080 / 1080×1350 |
| 4K class | 2160×3840 | 3840×2160 | 2160×2160 / 2160×2700 |

- Choose 4K when the source material genuinely supports it. Upscaled 4K wastes bitrate and does not improve text.
- 4K does help diacritic survival on platforms that allocate more bits to higher resolutions — a legitimate reason to deliver 4K even for phone viewing, **if** the text is rendered at 4K natively (not a 1080 layer scaled up).
- Render text at the delivery resolution. A rasterized text layer scaled up is the most common cause of soft Arabic.
- Keep dimensions even (required by yuv420p) and avoid odd crops.

### 3. Frame rate

- Pick one rate for the whole project: **24, 25, or 30 fps** for standard delivery.
- 50/60 fps only when the source is natively that rate and the platform benefits; it costs bitrate that diacritics would use better.
- Constant frame rate (CFR) required for delivery. Variable frame rate (VFR) sources MUST be conformed first — VFR is a leading cause of audio drift.
- Do not mix rates in a timeline. Conform with proper conversion, and never with optical flow behind text.
- Match the source where possible: 25 fps footage in a 30 fps timeline judders on slow pans.

### 4. Video codecs

| Codec | Use | Notes |
| --- | --- | --- |
| **H.264 (AVC), High profile** | Universal delivery | The safe default. Level 4.0–5.2 depending on resolution. |
| **H.265 (HEVC)** | 4K delivery, smaller files | Better efficiency; check platform and device support. |
| **ProRes 422 HQ / DNxHR HQX** | Masters | Large, fast, lossless enough. |
| **AV1 / VP9** | Web self-hosting | Good efficiency; slow to encode; limited editor support. |

Rules:

- Pixel format **yuv420p** for delivery (yuv420p10le for H.265 10-bit masters). Do not deliver yuv444 or RGB — many platforms reject or re-encode badly.
- `-movflags +faststart` on all MP4 delivery files so they stream without a full download.
- B-frames and a 2-second GOP are fine; avoid intra-only for delivery (huge files, no benefit).
- Single-pass CRF is appropriate for masters; two-pass or capped-CRF VBR for delivery at a target bitrate.

### 5. Bitrate guidance

Targets for delivery files. Higher is better for Arabic text; these are floors, not ceilings.

| Resolution / fps | H.264 target | H.265 target |
| --- | --- | --- |
| 1080×1920 @ 24–30 | 10–16 Mbps | 6–10 Mbps |
| 1080×1920 @ 50–60 | 16–24 Mbps | 10–15 Mbps |
| 1920×1080 @ 24–30 | 10–16 Mbps | 6–10 Mbps |
| 2160×3840 @ 24–30 | 35–50 Mbps | 20–30 Mbps |
| 3840×2160 @ 24–30 | 35–50 Mbps | 20–30 Mbps |

- Equivalent CRF: 16–18 for masters, 18–21 for delivery (H.264); 20–24 (H.265).
- Raise the bitrate when the background has grain, water, foliage, or a gradient. Those consume bits that the glyph edges need.
- Do not go below 8 Mbps for 1080p vertical with Arabic text; diacritics visibly degrade.

### 6. Audio codecs

| Use | Codec | Settings |
| --- | --- | --- |
| Master | PCM (WAV in MOV/MXF) | 48 kHz, 24-bit |
| Delivery | AAC-LC | 192–320 kbps, 48 kHz |
| Web self-hosting | Opus | 128–256 kbps |

- 48 kHz throughout. One resample at most.
- Loudness and peak targets: `audio-engineering.md` §6.
- Channel layout matches the source; do not synthesize stereo from mono.
- Verify the muxed file's audio by measurement and by ear.

### 7. Colour

- Work and deliver **Rec. 709**, transfer gamma 2.4 (or 2.2 for web), matrix bt709, full-range off (limited/TV range).
- Tag the output explicitly: `-colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv`. Untagged files get guessed, and the guess is often wrong, which shifts the text's contrast.
- Do not deliver HDR unless the user asks and the platform supports it. HDR Quran videos frequently tone-map badly to SDR, blowing out or crushing the text.
- If the source is log/raw, use a proper colour transform, not a contrast curve.
- Add 0.5–1.5% grain to protect gradients from banding before encoding.

### 8. Container and metadata

- **MP4** for delivery (H.264/H.265 + AAC). **MOV** for ProRes masters. **MKV** only for internal use.
- Set a sensible filename: `surah-18_ayah-1-10_alafasy_9x16_1080p.mp4`.
- Embed title and description metadata where the container supports it; do not embed personal data.
- Strip location metadata from any source stills or clips.
- Keep the production record as a sibling file, not only in metadata.

### 9. Reference commands

These are illustrative, not mandatory; any tool may be used.

**Delivery encode from a master:**
```bash
ffmpeg -i master.mov \
  -c:v libx264 -profile:v high -level 4.2 -pix_fmt yuv420p \
  -crf 19 -maxrate 16M -bufsize 32M -g 60 -movflags +faststart \
  -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv \
  -c:a aac -b:a 256k -ar 48000 \
  out_1080x1920.mp4
```

**Loudness normalization to −14 LUFS with a −1 dBTP ceiling:**
```bash
ffmpeg -i in.wav -af loudnorm=I=-14:TP=-1.0:LRA=11:print_format=summary -ar 48000 out.wav
```
(Run it twice: once to measure, once with the measured values, for accurate single-pass results.)

**Measure what you shipped:**
```bash
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,bit_rate,pix_fmt,sample_rate,channels -of default=noprint_wrappers=1 out.mp4
ffmpeg -i out.mp4 -af ebur128=peak=true -f null -
```

**Extract frames for inspection:**
```bash
ffmpeg -i out.mp4 -vf "select='eq(n\,0)+eq(n\,150)+eq(n\,300)'" -vsync 0 frame_%03d.png
```

### 10. Verification of the exported file

Never trust the timeline. Check the file you will upload:

```text
[ ] ffprobe output matches the intended spec (resolution, fps, codec, pix_fmt, bitrate)
[ ] Colour tags present and correct
[ ] faststart present on MP4
[ ] Duration matches the timeline (no truncation)
[ ] First and last frames correct; nothing essential in the first/last 300 ms
[ ] A/V sync verified at start, middle, end (<= 50 ms)
[ ] Loudness and true peak measured and recorded
[ ] Frames extracted and Arabic inspected at 100% and 200%
[ ] Text region contrast measured on the ENCODED file, not the master
[ ] No banding, blocking, or diacritic smear in the encoded file
[ ] File plays on at least one other player/device, if possible
```

If you cannot play back or inspect the exported file in this session, the report MUST say so and list exactly what the user must check.

### 11. Common export failures

| Symptom | Cause | Fix |
| --- | --- | --- |
| Arabic soft in the export, sharp in the editor | Text layer scaled, or rendered at the wrong resolution | Re-render text at delivery resolution |
| Diacritics smeared after upload | Bitrate too low, text too small, busy background | Raise bitrate and size; simplify behind text |
| Banding in the sky | 8-bit gradient, low bitrate | 10-bit grade, grain, higher bitrate |
| Colours shift after upload | Untagged colour space | Add explicit colour tags |
| Audio out of sync in the file but not the timeline | VFR source or sample-rate mismatch | Conform, re-export, re-verify |
| Video does not stream until fully loaded | Missing faststart | Add `-movflags +faststart` |
| Platform rejects the file | Wrong pix_fmt, odd dimensions, unsupported profile | yuv420p, even dimensions, H.264 High |
| Last word cut off | Timeline out-point too tight, or platform trim | Extend tail by 300–500 ms |
| Huge file, no quality gain | 60 fps or 4K upscale with no source support | Match the source |


---

# Part 7 - Process and verification

> Workflow, acceptance criteria and failure recovery.

## Production Workflow

> The twenty-one steps, in order, with what each one requires and what it must produce. Steps 3, 4, and 14–19 MUST NOT be skipped or merged.

### How to run this

Work the steps in order. Each step has an **output** — produce it, keep it, and reference it in the final report. If a step is impossible in your environment, say so explicitly at that point and carry the limitation through to the report; do not quietly pass over it.

---

### Step 1 — Understand the request

Determine: surah and verse range; language configuration (Arabic only, or with which translation); reciter preference; style direction; aspect ratio and platform; duration constraints; whether this is one video or a batch; deadline or any other constraint.

Ask only the questions whose answers change the work. Where a detail is unstated, choose a sensible default and say which default you chose. Reasonable defaults: single ayah or short passage, Arabic only, 9:16, 1080×1920, a style from `visual-styles.md` that suits the verse's register, 24 fps.

**Output:** a one-paragraph restatement of the job plus the defaults you assumed.

### Step 2 — Assess capabilities

Determine what you can actually do (see `SKILL.md` §2): execute commands, retrieve data, read uploads, generate media, inspect rendered output. State your level to the user in one or two sentences and scope the deliverable accordingly.

**Output:** a capability statement and the deliverable type.

### Step 3 — Verify the Quranic content — MANDATORY

Retrieve the text from a verifiable source. Record the source and the retrieval date. Run the five integrity checks in `quran-integrity.md` §2.5: round-trip, codepoint count, reference re-query, range check, boundary check. Decide and declare the orthography (Uthmani or simplified). If the user supplied the text, show it back and ask for confirmation.

Stop here if the text cannot be verified.

**Output:** the exact verse strings, their references, the source, and the check results.

### Step 4 — Verify recitation authenticity and rights — MANDATORY

Identify the reciter. Confirm the recording is authentic human recitation. Confirm the reading tradition matches the text. Assess audio quality (`audio-engineering.md` §3). Establish the usage basis for the recording, the translation, the font, and every visual asset.

Stop here if the reciter cannot be identified, the recording's authenticity is doubtful, or rights cannot be established.

**Output:** the asset register with a licence basis on every line.

### Step 5 — Establish creative direction

Write the governing sentence (`art-direction.md` §1). Choose the style. Fix palette, text colour, light direction, placement, and motion spec. Check the direction against the verse's register — a verse about reflection does not want drama.

**Output:** the governing sentence and the style decision.

### Step 6 — Prepare the production brief

Fill in the template in `production-briefs` (below). The brief is the contract: everything downstream refers to it, and a batch is reproducible from it.

**Output:** the completed brief.

### Step 7 — Develop the visual concept

Decide the shot or shots, where the quiet region sits in each, and the sequence across the video. Decide the section structure for anything longer than ~8 verses.

**Output:** a shot list with the quiet region named for each shot.

### Step 8 — Select assets

Source or generate backgrounds against the six-point test in `background-selection.md` §1. Inspect every generated image against §4.2. Reject rather than patch. Add each asset to the register.

**Output:** final asset files plus the completed register.

### Step 9 — Design the typography

Choose the font and verify its licence and coverage. Run the shaping smoke test (`quranic-typography.md` §2.3) with the actual production pipeline. Set size, leading, measure, padding, alignment, and colour. Decide line breaks at phrase boundaries. Render one verse as a still and inspect it at 100% and 200%.

**Output:** the type spec plus an approved sample render.

### Step 10 — Establish synchronization

Mark verse boundaries from the waveform of the actual recording. Decide the sync level honestly (`synchronization.md` §1). If using automatic alignment, validate it. Record the timing data with the recording's hash and the `timingSource` label.

**Output:** the timing file.

### Step 11 — Prepare the scene composition

Build the layout on the grid (`visual-composition.md` §6). Place text, translation, reference, and credit. Verify safe areas against the ink, including diacritics. Measure contrast at the first, middle, and last frame of each shot.

**Output:** composed scenes plus the contrast measurements.

### Step 12 — Implement motion design

Apply one entrance spec, one exit spec, one transition spec, and the background drift (`motion-design.md`, `transitions.md`). Confirm text is static throughout its recitation and that every transition falls in a pause.

**Output:** the animated timeline or render configuration.

### Step 13 — Process audio

Apply only what is needed: high-pass, repair, gentle de-noise, per-verse levelling, loudness normalization, limiting, fades (`audio-engineering.md` §4). A/B against the source at matched loudness to confirm the voice is unchanged. Measure loudness and true peak.

**Output:** the final audio file plus measured loudness and peak values.

### Step 14 — Produce a preview — MANDATORY where possible

Render a preview: the full piece at a lower bitrate, or at minimum a representative 10–15 s section plus the opening and closing. Render at the delivery resolution so the type is evaluated at its real size.

If you cannot render, say so, and deliver runnable production code or a complete brief instead.

**Output:** the preview file, or an explicit statement that rendering was not possible.

### Step 15 — Inspect representative frames and transitions — MANDATORY where possible

Extract frames: the first and last frame of each shot, the middle of each verse, every transition's midpoint, the opening, and the closing. For each:

- Read the Arabic at 100% and 200%: joins, marks, ligatures, word order, no tofu.
- Measure contrast under the glyphs.
- Confirm safe areas against the ink.
- Check for background defects, generated artifacts, and anything prohibited.

**Output:** the frame set plus an inspection note per frame.

### Step 16 — Review the complete video and audio — MANDATORY where possible

Watch the whole preview at full size, then at 1/4 size. Listen on headphones start to finish. Check sync at the start, middle, and end. Check that nothing flashes, nothing moves during reading, and the recitation is complete.

**Output:** a review note, or an explicit "not reviewed" statement.

### Step 17 — Identify defects

Classify every finding as critical, major, or minor using `quality-assurance.md` §3. Write them down even if you intend to fix them immediately — the list goes in the report.

**Output:** the defect list.

### Step 18 — Correct defects

Fix all critical defects. Fix all major defects where technically possible. Fix minor defects where cheap. If a major defect cannot be fixed, say so plainly and explain what the user would need to change.

**Output:** corrected project plus a record of what changed.

### Step 19 — Repeat the quality checks — MANDATORY

Re-run steps 15 and 16 on the corrected version. A fix in one place frequently breaks another: a type size change alters line breaks, a grade change alters contrast, a timing change alters a transition's position.

**Output:** second-pass inspection results.

### Step 20 — Export the deliverables

Export the master and each delivery file to `export-standards.md`. Verify the exported files with `ffprobe` or equivalent. Extract frames from the **encoded** file and re-inspect the Arabic. Measure loudness on the muxed file. Produce the thumbnail and captions.

**Output:** the deliverable set plus the verification table.

### Step 21 — Report

Produce the report in `SKILL.md` §13, with the QA scores from `quality-assurance.md` §4, the asset register, and every limitation. Honesty here is a hard requirement: do not claim any operation you did not perform.

**Output:** the final report.

---

### Capability-adapted workflows

**Full agent (execute + retrieve + inspect).** All 21 steps.

**Agent without visual inspection.** All steps, but 15 and 16 become: extract the frames, deliver them to the user, list exactly what must be checked, and state "not visually inspected" in the report.

**Media generation only.** Steps 1–9, then generate assets, then deliver the assets plus an assembly plan and the full brief. Do not claim a video exists.

**Retrieval + text only.** Steps 1–13 on paper: a brief with verified text, verified timings where obtainable, a type spec, a shot list, and complete runnable production code or step-by-step tool instructions. Mark every value the user must supply.

**Text only, no retrieval.** Steps 1, 2, 5–9, 11, 12 as a plan. Mark the Quranic text and the timings as gaps the user MUST fill from a verifiable source, and explain how. Do not write verses from memory into the plan.

### Batch productions

1. Run steps 1–13 once to produce a locked brief and a template configuration.
2. Produce one complete video end to end, including full QA, as the reference piece.
3. Have the user approve the reference piece before producing the rest.
4. For each subsequent item, re-run steps 3, 8, 10, 15, 16, 20 — content verification, assets, timings, inspection, export. The creative steps stay locked.
5. Keep a per-item QA record; a batch report that only reports the first item is not a batch report.
6. Vary footage between items; never vary the layout, type, grade, or motion.

### Time budget guidance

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


## Quality Assurance and Acceptance Criteria

> The gate before delivery. Run the checks, classify the defects, score the work, and report all three honestly.

### 1. How to run QA

1. Work from the **exported file**, not the editing timeline. Extract frames, play the file, measure the audio.
2. Run the pass/fail checklist (§2). Every line is pass or fail; there is no partial.
3. Classify each failure as critical, major, or minor (§3).
4. Fix, then re-run — a fix in one area commonly breaks another.
5. Score the production (§4). The score never offsets a failed check.
6. Report the checklist result, the defect list, and the scores (§6).

If you cannot perform a check in this environment, mark it `not performed` — never `pass`. A QA report containing an unearned pass is a false claim of verification and is prohibited.

### 2. Pass / fail checklist

#### A. Quranic integrity — any failure is CRITICAL
```text
[ ] A1  Text retrieved from a named verifiable source; source and date recorded
[ ] A2  No text written from memory at any stage
[ ] A3  Rendered string matches the retrieved string byte for byte
[ ] A4  Surah name, surah number, and ayah numbers re-queried and confirmed
[ ] A5  Verses consecutive, correctly ordered, within the surah's verse count
[ ] A6  Orthography consistent and declared (Uthmani or simplified)
[ ] A7  No normalization, folding, tatweel, or diacritic change applied
[ ] A8  On-screen blocks begin and end at legitimate boundaries; no meaning-distorting split
[ ] A9  Reading tradition identified where relevant; text matches the recitation
[ ] A10 No generated calligraphy or script-like artifact anywhere in the frame
```

#### B. Recitation and audio
```text
[ ] B1  Recitation is an authentic human recording       (fail = CRITICAL)
[ ] B2  Reciter correctly identified and credited         (fail = CRITICAL)
[ ] B3  No music, sound effects, or synthesized audio     (fail = CRITICAL)
[ ] B4  No pitch, speed, or timbre alteration             (fail = CRITICAL)
[ ] B5  Recitation complete; no truncated word at any cut (fail = CRITICAL)
[ ] B6  Integrated loudness at target; true peak <= -1.0 dBTP  (fail = MAJOR)
[ ] B7  Loudness range >= 4 LU; dynamics not flattened    (fail = MAJOR)
[ ] B8  No clipping, clicks, or de-noise artifacts        (fail = MAJOR)
[ ] B9  Pauses preserved at original length               (fail = MAJOR)
[ ] B10 Lead-in and tail silence present                  (fail = MINOR)
```

#### C. Synchronization
```text
[ ] C1  Sync method stated honestly in the report          (fail = CRITICAL)
[ ] C2  No fabricated, interpolated, or borrowed timestamps(fail = CRITICAL)
[ ] C3  Every verse visible before its first syllable      (fail = MAJOR)
[ ] C4  Every verse held >= 300 ms past its last syllable   (fail = MAJOR)
[ ] C5  No verse on screen during another verse's recitation(fail = MAJOR)
[ ] C6  Word-level highlights within +-120 ms, validated    (fail = MAJOR)
[ ] C7  A/V drift <= 50 ms at start, middle, and end        (fail = MAJOR)
[ ] C8  Transitions fall in pauses, not over syllables     (fail = MINOR)
```

#### D. Arabic rendering
```text
[ ] D1  All letters correctly joined; correct contextual forms (fail = CRITICAL)
[ ] D2  Word order right-to-left and correct                   (fail = CRITICAL)
[ ] D3  All diacritics present                                 (fail = CRITICAL)
[ ] D4  No diacritic clipped by any edge, mask, or crop         (fail = CRITICAL)
[ ] D5  No tofu boxes or missing glyphs                        (fail = CRITICAL)
[ ] D6  Required ligatures (lam-alif) correct                   (fail = CRITICAL)
[ ] D7  No glyph distortion: stretch, skew, warp, faux weight   (fail = CRITICAL)
[ ] D8  No tatweel or letter-spacing used for fitting           (fail = MAJOR)
[ ] D9  Single font throughout; no mid-verse fallback           (fail = MAJOR)
[ ] D10 Verse markers and numerals correct and consistent       (fail = MAJOR)
[ ] D11 Text layer sharp; not scaled, blurred, or motion-blurred(fail = MAJOR)
[ ] D12 Inspected at 100% and 200% on the encoded file          (fail = CRITICAL if not done)
```

#### E. Translation
```text
[ ] E1  Named published translation, attributed        (fail = CRITICAL)
[ ] E2  Wording unmodified                             (fail = CRITICAL)
[ ] E3  Arabic 1.6-2.2x the translation's optical size (fail = MAJOR)
[ ] E4  Translation below the Arabic, never above      (fail = MAJOR)
[ ] E5  Size >= floor; contrast >= 4.5:1               (fail = MAJOR)
[ ] E6  On-screen time >= characters/16 s, floor 2.0 s (fail = MAJOR)
[ ] E7  Complex script (Nastaliq etc.) rendered correctly (fail = CRITICAL)
```

#### F. Typography and composition
```text
[ ] F1  Arabic base-letter height >= the size floor for the format (fail = MAJOR)
[ ] F2  Line height 1.8-2.4x; padding >= 0.5x font size            (fail = MAJOR)
[ ] F3  All legible elements inside the safe area, ink included    (fail = CRITICAL)
[ ] F4  Contrast >= 4.5:1 under the glyphs at 3 frames per shot    (fail = CRITICAL)
[ ] F5  Lines break at word boundaries, preferably phrase boundaries(fail = MAJOR)
[ ] F6  One placement, alignment, size, and leading across the video(fail = MAJOR)
[ ] F7  Quiet space >= 55% of the safe area                        (fail = MINOR)
[ ] F8  Readable when viewed at 1/4 scale                          (fail = MAJOR)
```

#### G. Image, motion, and style
```text
[ ] G1  No prohibited imagery (figures under text, iconography, products) (fail = CRITICAL)
[ ] G2  No luminance change > 10% per 100 ms; no 3-60 Hz flashing         (fail = CRITICAL)
[ ] G3  Generated imagery inspected; no artifacts or script-like shapes   (fail = MAJOR)
[ ] G4  Background motion <= 6%, one direction, constant                   (fail = MAJOR)
[ ] G5  Text static throughout its recitation                             (fail = MAJOR)
[ ] G6  No prohibited effects: particles, flares, glitch, shake, ramps    (fail = MAJOR)
[ ] G7  One transition vocabulary; durations within range                 (fail = MINOR)
[ ] G8  Grade consistent; no banding, blocking, or clipping in the text region (fail = MAJOR)
[ ] G9  Branding minimal, static, outside the text area                   (fail = MINOR)
```

#### H. Rights and delivery
```text
[ ] H1  Licence basis recorded for every asset              (fail = CRITICAL)
[ ] H2  Export spec verified with ffprobe or equivalent     (fail = MAJOR)
[ ] H3  Colour space tagged correctly                       (fail = MAJOR)
[ ] H4  faststart present on MP4 delivery files             (fail = MINOR)
[ ] H5  Duration matches the timeline; nothing truncated    (fail = CRITICAL)
[ ] H6  Thumbnail verified in every crop the platform applies(fail = MINOR)
[ ] H7  Description includes surah, verses, reciter, translation, sources (fail = MAJOR)
[ ] H8  Captions, if provided, timed from real data         (fail = MAJOR)
```

#### I. Reporting honesty
```text
[ ] I1  Every claim in the report matches what actually happened (fail = CRITICAL)
[ ] I2  Rendering, inspection, and review states accurately stated (fail = CRITICAL)
[ ] I3  All limitations listed                                   (fail = MAJOR)
[ ] I4  Checks not performed marked as not performed, never as pass (fail = CRITICAL)
```

### 3. Defect classification

**Critical — blocks delivery absolutely.** Quranic integrity failure; broken, clipped, or missing Arabic; synthetic or misattributed recitation; music under recitation; truncated recitation; fabricated timings or sync claims; prohibited imagery; flashing hazard; text outside the safe area; contrast below 4.5:1; unlicensed asset; any false claim in the report.

**Major — MUST be fixed before delivery whenever technically possible.** Size below the floor; leading or padding too tight; sync outside tolerance; loudness or peak off target; flattened dynamics; motion violations; generated-image artifacts; inconsistent layout across verses; grading defects visible in the encoded file; export spec mismatch; missing attribution in the description. If a major defect genuinely cannot be fixed, it MUST be named in the report with the reason and the remedy.

**Minor — SHOULD be fixed; may ship if named.** Quiet-space ratio slightly low; transition duration outside the preferred range; lead-in or tail shorter than ideal; thumbnail crop not verified on every surface; small branding placement issues; missing faststart.

Escalation rule: three or more related minor defects in the same category (for example four typographic minors) count as one major defect. Repeated majors across a batch escalate to critical for the batch, because the error is systemic.

### 4. Scoring rubric

Score each dimension 1–10 after the checklist passes. These are craft judgements and do not substitute for any check.

| Dimension | 1–3 | 4–6 | 7–8 | 9–10 |
| --- | --- | --- | --- | --- |
| **Art direction** | No discernible idea; template | Coherent but generic | Clear governing idea, well held | Distinctive, restrained, memorable |
| **Cinematography** | Flat, stock, poorly exposed | Competent, unremarkable | Good light direction and lens choice | Light and frame feel authored |
| **Typography** | Defects present | Correct but mechanical | Correct, well proportioned, well placed | Exemplary: measure, leading, optical placement |
| **Motion design** | Distracting or inconsistent | Functional | Elegant, consistent, restrained | Invisible; serves reading perfectly |
| **Audio engineering** | Audible processing or defects | Levels acceptable | Clean, transparent, well levelled | Indistinguishable from the source, consistently levelled |
| **Synchronization** | Visibly wrong | Verse level, approximate boundaries | Verse level, precise | Verified word or phrase level, tight |
| **Visual composition** | Crowded or unbalanced | Centred and safe | Considered balance and negative space | Composition serves the text completely |
| **Technical execution** | Spec errors | Meets spec | Clean, verified, well documented | Verified at every stage, fully documented |
| **Overall production** | Not deliverable | Acceptable | Professional | Reference quality |

Reporting rules:

- Report every dimension. A single number hides where the work is weak.
- A high artistic score MUST NEVER be used to justify or offset an integrity failure. If any category A, B1–B5, C1–C2, D1–D7, E1–E2, G1–G2, H1, or I check fails, the production is **not deliverable** regardless of its scores.
- Be conservative. Do not award 9–10 for work you have not visually inspected.

### 5. Sampling plan

For each shot, inspect: the first frame, the middle frame, the last frame. Additionally: every transition midpoint, the opening frame, the closing card, and the brightest and darkest frames of the video.

For a long surah (50+ verses), inspect every verse's middle frame for text correctness — this is the only way to catch a single verse with a rendering fault — and sample contrast every fifth verse plus at every background change.

For a batch, inspect the reference piece fully, and then every item's first verse, last verse, and one middle verse at minimum.

### 6. Report block

```text
QA REPORT — <production name>
Checked on:        exported file <filename>, <date>
Checks performed:  A1-A10, B1-B10, C1-C8, D1-D12, E1-E7, F1-F8, G1-G9, H1-H8, I1-I4
Not performed:     <list, with reason>
CRITICAL defects:  <count> — <each one, with location>
MAJOR defects:     <count> — <each one, fixed or named with reason>
MINOR defects:     <count> — <each one>
Measured values:   contrast <worst ratio> | loudness <LUFS> | peak <dBTP> | drift <ms>
Frames inspected:  <count>, at <timestamps>
Scores:            art <n> · cine <n> · type <n> · motion <n> · audio <n> ·
                   sync <n> · comp <n> · tech <n> · overall <n>
Verdict:           DELIVERABLE | NOT DELIVERABLE
Limitations:       <everything you could not do or verify>
```

### 7. When the verdict is NOT DELIVERABLE

Say so plainly, name the blocking defect, and hand back either a corrected production or a precise statement of what is needed. Do not deliver with a note at the bottom; do not soften the verdict; do not ship and let the user discover it.

If the blocker is outside your capability — you cannot render, cannot inspect, cannot obtain verified timings — that is not a failure of the work. Deliver the brief, the verified text, the assets, and the production code, and say clearly what remains.


## Troubleshooting

> Symptom-first diagnosis. Find the symptom, confirm the cause, apply the fix, then re-run the affected QA checks.

### How to use this

1. Reproduce the symptom on the **exported file**, not the timeline.
2. Work the diagnostic steps in order — they are ordered by likelihood.
3. Apply the fix.
4. Re-run the related checks in `quality-assurance.md`, and re-inspect, because a fix in one layer often breaks another.

---

### 1. Arabic text problems

#### Letters appear disconnected
**Diagnose:** render the smoke-test string (`quranic-typography.md` §2.3). If it also breaks, the pipeline lacks shaping.
**Cause:** no complex-script shaping (HarfBuzz/CoreText/DirectWrite) in the render path.
**Fix:** switch to a shaping-capable path — a headless browser, Pango, Pillow built with libraqm, or an FFmpeg build with libfribidi and libharfbuzz. Verify with `ffmpeg -version | grep -o 'fribidi\|harfbuzz'`.

#### Words are in reverse order
**Cause:** the bidirectional algorithm was not applied, or the base direction is LTR.
**Fix:** set base direction RTL explicitly (`direction: rtl` + `lang="ar"` in HTML; `-bidi` support in the renderer). Do not reverse the string manually — that breaks shaping.

#### Diacritics are missing entirely
**Diagnose:** check whether the font contains U+064B–U+065F and U+06D6–U+06ED.
**Cause:** the font lacks Quranic marks.
**Fix:** use Amiri Quran, KFGQPC Uthmanic Script HAFS, Scheherazade New, or Noto Naskh Arabic.

#### Diacritics present but sitting in the wrong place
**Cause:** the font's GPOS mark-positioning table is missing — usually stripped by a subsetter or a format converter.
**Fix:** use the original unsubsetted font file. If you must subset, keep GSUB/GPOS and all mark glyphs.

#### Diacritics clipped at the top or bottom
**Diagnose:** render the text on a transparent layer and measure the non-transparent bounding box against the container.
**Cause:** line height or padding computed from Latin metrics; or an `overflow: hidden`; or a safe-area crop applied after layout.
**Fix:** leading ≥ 2.0×, padding ≥ 0.75× font size at the top, remove the clip, and re-check after any crop or resize.

#### Tofu boxes (□)
**Cause:** a codepoint with no glyph in any font in the chain.
**Fix:** identify the codepoint (dump the string's codepoints), then choose a font that covers it. Quranic pause marks and the verse-end mark U+06DD are the usual culprits.

#### lam-alif renders as two separate letters
**Cause:** required ligatures disabled, or the font lacks the ligature.
**Fix:** enable default OpenType features (`liga`, `rlig`, `calt`); never set `font-variant-ligatures: none` or disable ligatures in an NLE.

#### One word in a different typeface
**Cause:** silent font fallback for a character the primary font lacks.
**Fix:** change the primary font rather than extending the fallback. Detect it by rendering with the primary font removed and comparing.

#### Verse number appears reversed (321 instead of 123)
**Cause:** bidi handling of digits inside RTL text.
**Fix:** isolate the number in its own LTR run, or use Unicode isolates (U+2066 LRI … U+2069 PDI).

#### Text looks thin or smeared after upload
**Cause:** text below the size floor, pure white fill, low bitrate, or a busy background.
**Fix:** raise size to ≥ 4.5% of frame height, switch to warm off-white, raise bitrate to 12–16 Mbps for 1080p vertical, and simplify the background behind the text.

#### Text soft or blurry in the export but sharp in the editor
**Cause:** a rasterized text layer scaled up, or text rendered at a proxy resolution.
**Fix:** render the text layer at delivery resolution; disable proxy for the final render; turn on continuous rasterization for vector text.

---

### 2. Contrast and readability problems

#### Contrast passes on one frame and fails on another
**Cause:** the background moves, or the grade changes within the shot.
**Fix:** measure at the first, middle, and last frame; strengthen the local scrim; or lock the background still behind the text.

#### Text disappears over a bright area mid-shot
**Fix:** move the text block to a region with stable luminance, slow or remove the camera move, or add a feathered local darkening of 15–30%.

#### Adding a scrim made the frame look flat
**Fix:** use local rather than global darkening — a feathered mask over the text region only, 200–400 px falloff — or reduce saturation locally instead of luminance.

#### Readable on the monitor, unreadable on a phone
**Fix:** always evaluate at 1/4 scale. Increase size, increase contrast margin to 7:1, remove thin decorative strokes.

---

### 3. Audio problems

#### Recitation sounds thin, watery, or phasey
**Cause:** over-aggressive de-noise.
**Fix:** reduce to ≤ 6 dB of reduction, or find a cleaner source. This is an integrity defect, not a taste issue.

#### Recitation sounds squashed; quiet verses as loud as strong ones
**Cause:** compression or a fast leveller.
**Fix:** remove it; use static per-verse gain to land verses within ±1.5 LU. Confirm loudness range ≥ 4 LU.

#### Level jumps between verses
**Fix:** measure short-term loudness per verse and apply per-verse gain.

#### Video sounds quiet on the platform
**Cause:** delivered far below the platform's normalization target.
**Fix:** normalize to −14 LUFS (−16 for conservative delivery) with true peak ≤ −1.0 dBTP.

#### Click or pop at a verse join
**Fix:** move the cut into true silence and apply a 5–15 ms crossfade.

#### Hiss becomes obvious during pauses
**Fix:** use levelled room tone from the same recording instead of digital silence; soften the fades.

#### The last word is cut off
**Cause:** out-point too tight, or the platform trimmed the end.
**Fix:** extend the tail by 500 ms–2 s, and leave 300–500 ms of non-essential margin at the end of the file.

---

### 4. Synchronization problems

#### Text consistently appears late
**Cause:** timings measured against a different (untrimmed or differently-trimmed) audio file.
**Fix:** re-measure against the final audio; store the audio file's hash with the timings.

#### Highlight drifts later within a verse
**Cause:** an aligner that did not account for a madd elongation.
**Fix:** correct the affected words, or drop the whole video to verse-level sync.

#### Sync is right at the start and wrong at the end
**Cause:** variable frame rate source, 44.1/48 kHz mismatch, or 29.97/30 fps confusion.
**Fix:** conform every source to one frame rate and one sample rate, re-export, and re-verify at three points.

#### Sync correct in the preview, wrong in the exported file
**Cause:** muxing offset or container timestamp issue.
**Fix:** always verify the exported file; re-mux with explicit `-async`/`-vsync` handling only after conforming the sources properly.

#### A verse disappears while still being recited
**Fix:** re-mark the boundary at the correct silence and extend the hold to ≥ 300 ms past the last syllable.

---

### 5. Image and motion problems

#### Banding in a sky or gradient
**Cause:** 8-bit gradient plus low bitrate.
**Fix:** grade in 10-bit, add 0.5–1.5% monochrome grain, raise the export bitrate, and soften the gradient.

#### Blocking in dark areas
**Cause:** crushed blacks plus low bitrate.
**Fix:** lift the shadows in the text region to ≥ 12/255, raise bitrate, reduce noise in the source.

#### Judder on a slow pan
**Cause:** mixed frame rates, or a non-integer speed change.
**Fix:** conform to one frame rate; use whole-number speed factors; never use optical flow behind text.

#### Generated background contains script-like marks
**Fix:** regenerate with an explicit "no text, no calligraphy" exclusion. Do not inpaint over it near the text. This is a critical defect if shipped.

#### Generated architecture looks wrong
**Fix:** regenerate. Structural artifacts cannot be patched convincingly at video resolution.

#### A loop has a visible jump
**Fix:** make the loop seamless, or cross-dissolve the loop point over 800–1200 ms.

#### The video feels like a template
**Fix:** write the governing sentence (`art-direction.md` §1), remove one element, change the light rather than the layout, and vary the footage between verses while keeping the layout fixed.

---

### 6. Rendering and tooling problems

#### `ffmpeg drawtext` produces disconnected Arabic
**Cause:** the build lacks libfribidi and/or libharfbuzz.
**Fix:** render the text to a transparent PNG with a shaping-capable tool and `overlay` it. This is the most reliable cross-platform approach.

#### Pillow produces disconnected Arabic
**Cause:** Pillow built without libraqm.
**Fix:** install a Pillow build with raqm, or render via Pango/cairo, or via a headless browser.

#### A headless browser renders boxes instead of Arabic
**Cause:** the font is not installed in the container and not embedded.
**Fix:** embed the font with `@font-face` pointing at a local file, or install it in the image; then wait for `document.fonts.ready` before capturing.

#### Blender text objects shape Arabic incorrectly
**Fix:** render the text elsewhere as a transparent PNG sequence and composite it onto an image plane.

#### An NLE reverses or breaks the Arabic
**Fix:** enable the Middle-Eastern/Arabic text engine; if unavailable, import a pre-rendered text layer.

#### The render is extremely slow
**Fix:** render the text once per verse as a still rather than per frame; pre-render background drift; use a faster preset for previews and the slow preset only for the final export.

---

### 7. Export and platform problems

#### The platform rejected the file
**Cause:** wrong pixel format, odd dimensions, unsupported profile, or missing moov atom.
**Fix:** yuv420p, even dimensions, H.264 High, `+faststart`.

#### Colours shifted after upload
**Cause:** untagged colour space.
**Fix:** tag bt709 primaries, transfer, matrix, and limited range on export.

#### Text is cropped by the platform UI
**Cause:** safe areas not respected, or the ink measured from the text box rather than the glyphs.
**Fix:** re-layout to the insets in `social-media-standards.md` §2, measuring the ink.

#### The thumbnail cuts the verse
**Fix:** choose a frame where the text sits inside the smallest crop the platform uses, and verify every crop.

#### Diacritics survived locally but smeared after processing
**Fix:** raise text size, raise bitrate, deliver at a higher resolution, simplify the background. Re-check the processed version and record the result.

---

### 8. When nothing works

- Reduce the production to the simplest form that is certainly correct: flat background, static text, verse-level sync, no motion. Confirm that renders correctly. Then add one element at a time.
- If the blocker is Arabic rendering, switch pipelines rather than debugging a non-shaping renderer.
- If the blocker is verification — no reliable text, no identifiable reciter, no timings — stop and report. That is the correct outcome, not a failure.
- If the blocker is your own capability, deliver the brief, the verified content, the assets, and runnable production code, and state clearly what remains for the user. Say explicitly which operations you did not perform.


---

# Part 8 - Examples

## Example Prompts

> Ready-to-use requests for ten common jobs, plus what a conformant AI model should do with each. Written to work with any model: nothing here depends on a provider, a tool name, or a proprietary format.

### How to use this file

Pick the example closest to your job, paste it into your AI model after the Skill, and change the bracketed values. Each example lists what you should expect back at two capability levels:

- **Execution-capable agent** — can run tools, render, and inspect output.
- **Text-only model** — can plan, write code, and verify text only if it can browse.

Every example assumes the Skill itself has been provided first — by paste, by file upload, by URL, or by installation. See the website page for the five methods.

---

### 1. Cinematic Quran Short

```text
Using the Telawa Universal Quran Video Skill, produce a 9:16 Quran Short.

Verse:      Surah Al-Baqarah 2:286 (last verse)
Recitation: [reciter name], source: [URL or file]
Style:      Cinematic Nature — dawn over still water, blue hour
Language:   Arabic only
Format:     1080x1920, 24 fps, under 45 seconds
Platform:   YouTube Shorts

Verify the Quranic text from a reliable source before anything else. Tell me your
capability level first. Do not claim any step you did not perform.
```

**Execution-capable agent should:** state capabilities; retrieve and verify the text; verify the reciter and rights; write the governing sentence and brief; run the Arabic shaping smoke test; source or generate a background with a quiet upper region; mark verse boundaries from the waveform; compose on the grid; render; extract and inspect frames at 100% and 200%; measure contrast and loudness; export; report with the QA block.

**Text-only model should:** verify the text if it can browse, otherwise mark it as a gap; deliver the full brief, type spec, shot description, and runnable production code (FFmpeg or Remotion) with every placeholder named; state plainly that it cannot render or inspect.

---

### 2. Minimalist single-ayah video

```text
Using the Telawa Universal Quran Video Skill, make a minimalist single-ayah video.

Verse:      Surah Ar-Rahman 55:13
Recitation: [reciter], [source]
Style:      Minimalist — warm paper ground, ink text, no imagery at all
Language:   Arabic only
Format:     1080x1350 (4:5) for Instagram feed
Constraint: No background footage. Typography is the entire design.

Hold the verse until the recitation finishes plus 800 ms. Report the measured
text contrast ratio and the font licence you relied on.
```

**Expect:** a flat or lightly textured ground; Arabic at 5–7% of frame height; leading 2.1–2.3×; margins ≥ 10%; contrast ≥ 10:1; fade-only motion; a static credit card; and a report naming the font, its licence, and the measured contrast.

---

### 3. Bilingual Quran Reel

```text
Using the Telawa Universal Quran Video Skill, produce a bilingual Quran Reel.

Verses:      Surah Al-Kahf 18:1-5
Recitation:  [reciter], [source]
Translation: [named published translation], attributed on the closing card
Style:       Modern Editorial
Format:      1080x1920, 25 fps, Instagram Reels
Language:    Arabic with English translation beneath

Keep the Arabic clearly primary. Make sure each translation stays on screen long
enough to read. Tell me the on-screen time you allowed per verse and how you
calculated it.
```

**Expect:** Arabic 1.6–2.2× the translation's optical size; translation ≥ 2.4% of frame height; on-screen time ≥ characters/16 s with a 2 s floor; the translation entering 80–200 ms after the Arabic; no word-level translation sync; attribution on the closing card; safe areas conservative for Reels.

---

### 4. Complete surah video

```text
Using the Telawa Universal Quran Video Skill, produce a complete surah video.

Surah:      Surah Yusuf (12), all 111 verses
Recitation: [reciter], complete surah recording, [source]
Style:      Atmospheric, progressing from night to dawn across the surah
Format:     1920x1080, 25 fps, YouTube long-form
Language:   Arabic only, with a persistent small verse reference line

Change the background at section boundaries, not every verse. Chapter the video.
Inspect every verse's text, not a sample — one bad verse in 111 is still a
critical defect. Report how many frames you inspected.
```

**Expect:** a locked layout with per-verse timing taken from the waveform; background changes every 4–8 verses on pauses; a monotonic night-to-dawn progression; YouTube chapters at section boundaries; text inspection of all 111 verses; contrast sampled every fifth verse and at every background change; loudness levelled per verse to ±1.5 LU across a long recitation.

---

### 5. 4K landscape video

```text
Using the Telawa Universal Quran Video Skill, produce a 4K landscape Quran video.

Verses:     Surah Al-Hashr 59:22-24
Recitation: [reciter], [source]
Style:      Architectural — raking light on plaster, verticals true
Format:     3840x2160, 24 fps, H.264 and an H.265 alternative
Delivery:   A ProRes master plus platform delivery files

Render the text natively at 4K; do not scale a 1080 text layer. Give me the
ffprobe output for each deliverable.
```

**Expect:** text rendered at 3840×2160; 35–50 Mbps H.264 or 20–30 Mbps H.265; ProRes 422 HQ master with PCM audio; bt709 tags; verified ffprobe output; frames extracted from the **encoded** file and inspected.

---

### 6. Nature-based Quran video

```text
Using the Telawa Universal Quran Video Skill, make a nature-based Quran video.

Verse:      Surah Al-An'am 6:59
Recitation: [reciter], [source]
Style:      Cinematic Nature — mist over a forest valley, long lens
Format:     1080x1920, 24 fps
Assets:     Use [stock source or these files]; tell me the licence basis for each

Make sure no high-contrast edge crosses the text block at any point in the shot.
Measure contrast at the first, middle, and last frame and report all three.
```

**Expect:** a quiet region verified across the whole shot; no added camera move if the mist already drifts; contrast reported at three frames; an asset register with a licence basis per line; rejection of any clip with on-screen text, watermarks, or exposure pumping.

---

### 7. Professionally animated Quran video

```text
Using the Telawa Universal Quran Video Skill, produce an animated Quran video with
word-level highlighting.

Verse:      Surah Al-Fatihah 1:1-7
Recitation: [reciter], [source]
Timings:    [verified per-word timing file, or "none available"]
Style:      Dark Cinematic
Format:     1080x1920, 30 fps

If I have not given you verified per-word timings and you cannot produce validated
forced alignment, use verse-level synchronization instead and say so. Do not
estimate timestamps.
```

**Expect:** either verified or validated-aligned word timings with the validation points named, or an explicit fall back to verse level for the whole video; static correctly-rendered text with colour/opacity highlighting only; inactive words still at ≥ 4.5:1 contrast; highlight transitions 80–180 ms; the sync method stated honestly in the report.

---

### 8. Batch of consistent videos

```text
Using the Telawa Universal Quran Video Skill, produce a batch of 10 consistent
Quran Shorts.

Verses:     [list of 10 single ayat]
Recitation: [reciter], [source]
Style:      Abstract Geometry, one locked layout for the whole series
Format:     1080x1920, 24 fps, under 30 s each

Produce one reference video end to end with full QA and stop for my approval
before making the other nine. Keep the layout, type, grade, and motion identical;
vary only the background. Give me a per-item QA record, not one for the batch.
```

**Expect:** a locked brief; one fully-QA'd reference piece; an approval pause; then nine items each re-running content verification, asset inspection, timing, frame inspection, and export; a per-item QA table; a note that repeated major defects across items escalate to critical.

---

### 9. Improve an existing Quran video

```text
Using the Telawa Universal Quran Video Skill, review and improve this Quran video:
[file or URL].

Tell me, in this order:
1. Any Quranic integrity problems (text, verse numbers, recitation, attribution).
2. Any Arabic rendering defects, with the timestamps where you saw them.
3. Synchronization accuracy, with measurements.
4. Contrast, size, and safe-area measurements.
5. Art direction, motion, and audio notes.
6. A prioritized fix list: critical, major, minor.

Then produce a corrected version if you can, or exact instructions if you cannot.
```

**Expect:** findings ordered by the Skill's priority hierarchy, not by ease of fixing; measured values rather than impressions; timestamps for each defect; a defect classification; and a clear statement of which fixes the model performed versus specified.

---

### 10. Text-only production plan

```text
Using the Telawa Universal Quran Video Skill, write a complete production plan I can
execute myself.

Verse:      [surah:ayah]
Style:      [style]
Format:     [resolution, fps, ratio]
Tools:      I have FFmpeg and a text editor. No editing suite.

Give me: the verified Quranic text with its source, the exact font and where to get
it, the layout in pixels, the timing values I need to measure and how to measure
them, and complete FFmpeg commands. Mark every value I have to supply myself.
```

**Expect:** verified text with a named source (or a clearly marked gap); exact pixel layout; a named font with its licence; a measurement procedure for verse boundaries; complete, runnable commands with placeholders marked; and an explicit statement that nothing was rendered or inspected.

---

### Capability-aware prompt additions

Append these to any request to get honest, conformant behaviour:

```text
Before starting, tell me which of these you can do in this session: run commands,
fetch URLs, read my files, generate images, render video, inspect your own output.
Scope what you promise to that list, and say "not visually inspected" if you cannot
look at what you produced.
```

```text
Do not write any Quranic text from memory. Retrieve it from a verifiable source and
tell me which one, or ask me for it.
```

```text
If you cannot do a step, say so at that step and give me an actionable plan for it
instead of skipping it silently.
```

### Prompts for models with limited context

Paste only `SKILL.md`, then add:

```text
Follow this primary Skill. When you reach a step that needs more detail, tell me
which reference document you need and I will paste it:
quran-integrity, art-direction, visual-composition, cinematography,
quranic-typography, motion-design, color-grading, background-selection,
audio-engineering, synchronization, transitions, visual-styles,
translation-design, social-media-standards, accessibility, export-standards,
production-workflow, quality-assurance, prohibited-practices, troubleshooting.
```

### Getting verified content into any model

The Telawa API and MCP server are free and need no key:

```text
Quranic text:   https://telawa.org/api/v1/ayahs/{surah}/{ayah}
Whole surah:    https://telawa.org/api/v1/surahs/{id}
Translations:   https://telawa.org/api/v1/translations
Reciters:       https://telawa.org/api/v1/reciters
MCP endpoint:   https://telawa.org/api/mcp   (tools: get_ayah, get_surah, search_quran, list_reciters)
```

For a model that cannot fetch URLs, retrieve the verse yourself and paste it, then tell the model: "This text is verified; use it exactly, do not alter it."


## Production Briefs

> The brief is the contract for a production. It is written before any asset is made, it is what a batch is reproduced from, and it is what the QA report is checked against. Three worked examples follow the template.

### The template

```text
=================================================================
QURAN VIDEO PRODUCTION BRIEF
Skill version: Telawa Universal Quran Video Skill 1.0.0
Date: <date>                       Producer: <model/agent + environment>
=================================================================

1. CAPABILITY STATEMENT
   Can execute commands:        yes / no
   Can retrieve URLs / APIs:    yes / no
   Can read provided files:     yes / no
   Can generate media:          yes / no
   Can render video:            yes / no
   Can inspect rendered output: yes / no
   Deliverable type:            rendered files / assets + plan / brief + code / plan only

2. CONTENT
   Surah:            <name> (<number>)
   Verses:           <range>
   Orthography:      Uthmani / simplified
   Text source:      <source name + endpoint/edition>   retrieved <date>
   Integrity checks: round-trip / codepoint count / reference re-query / range / boundary
   Reading tradition: <riwayah, if relevant>

3. RECITATION
   Reciter:          <full name>
   Recording source: <source>            Rights basis: <licence/permission>
   Format:           <sample rate, bit depth/bitrate, duration>
   Condition notes:  <noise, hum, edits, level variation>

4. TRANSLATION
   Included:         yes / no
   Edition:          <translator, edition>   Rights basis: <licence>
   Apparatus:        brackets kept / omitted; footnote markers removed
   Credit string:    <exact required wording>

5. CREATIVE DIRECTION
   Governing sentence: <one sentence>
   Style:              <from visual-styles.md or described>
   Palette:            <2-3 hues>
   Text colour:        <hex>        measured contrast: <ratio>
   Light:              <source, direction, time of day, quality>
   Background:         <what it is; where the quiet region sits>
   Excluded:           <effects and elements deliberately not used>

6. FORMAT
   Aspect / resolution: <ratio> <W x H>
   Frame rate:          <fps, CFR>
   Duration target:     <mm:ss> (driven by recitation, not trimmed to fit)
   Platform:            <platform>
   Safe insets:         top <%> bottom <%> sides <%>

7. TYPOGRAPHY
   Arabic font:        <name, version>   Licence: <basis>
   Arabic size:        <% of frame height> = <px>
   Line height:        <x font size>
   Measure:            <characters per line>, <lines per block>
   Alignment:          right / centred
   Padding:            <x font size>
   Translation font:   <name>  size <% / px>  opacity <%>
   Block gaps:         Arabic-to-translation <x>, translation-to-reference <x>
   Shaping smoke test: passed / failed on <pipeline>

8. LAYOUT GRID  (fractions of frame height)
   Reference line:     <y>
   Arabic block:       <y top> to <y bottom>
   Translation block:  <y top> to <y bottom>
   Credit / closing:   <y>

9. SYNCHRONIZATION
   Level:              verse / phrase / word
   Timing source:      verified dataset <name> / manual from waveform / forced alignment (validated at N points)
   Recording hash:     <sha256>
   Verse appears:      <ms> before first syllable
   Verse holds:        <ms> after last syllable
   Tolerance checked:  <points, max error ms>

10. MOTION
   Text in:            <type>, <ms>, <easing>, movement <%>
   Text out:           <type>, <ms>
   Background:         <drift type>, <% over shot>, <direction>
   Verse transition:   <type>, <ms>
   Section transition: <type>, <ms>, every <n> verses
   Prohibited check:   no particles / flares / shake / ramps / glyph animation

11. AUDIO
   Chain:              <high-pass, repair, de-noise dB, levelling, normalization, limiting, fades>
   Target loudness:    <LUFS integrated>     Measured: <LUFS>
   True peak target:   <= -1.0 dBTP          Measured: <dBTP>
   Loudness range:     <LU>
   Lead-in / tail:     <ms> / <ms>

12. ASSET REGISTER
   | File | Type | Source | Licence basis | Inspected |
   |------|------|--------|---------------|-----------|
   |      |      |        |               |           |

13. DELIVERABLES
   Master:             <codec, resolution, audio>
   Delivery:           <codec, bitrate, container, faststart>
   Other ratios:       <list, laid out natively>
   Thumbnail:          <spec, crops verified>
   Captions:           <format, timing source>
   Description text:   <surah, verses, reciter, translation, sources>

14. QA PLAN
   Frames to inspect:  <list of timestamps>
   Contrast samples:   <where>
   Sync checkpoints:   <where>
   Checklist sections: A-I from quality-assurance.md
   Known limitations:  <what cannot be checked in this environment>
=================================================================
```

---

### Worked example 1 — Cinematic Short, 9:16, Arabic only

```text
1. CAPABILITY
   Execute yes · retrieve yes · read files yes · generate media yes · render yes · inspect yes
   Deliverable: rendered files

2. CONTENT
   Surah Ash-Sharh (94), verses 5-6. Uthmani.
   Source: Telawa API https://telawa.org/api/v1/surahs/94, retrieved 2026-12-05.
   Checks: round-trip pass · codepoints 54/61 pass · re-query pass · range pass · boundary pass
   Reading tradition: Hafs 'an 'Asim (matches recording)

3. RECITATION
   <Reciter>, murattal. Source <URL>. Rights: <basis>.
   48 kHz / 256 kbps MP3, 00:14. Clean; slight hiss at -62 dBFS, no treatment needed.

4. TRANSLATION  Not included.

5. CREATIVE DIRECTION
   Governing sentence: "Blue-hour sky over a still sea; the verse sits in the empty upper air."
   Style: Cinematic Nature. Palette: indigo, slate, one warm horizon accent.
   Text colour #F5F0E6, measured contrast 11.4:1 (worst of 3 frames).
   Light: post-sunset, soft, horizon glow low-left — diagonally opposite the text.
   Background: open sea, long lens, natural swell. Quiet region = upper 45%.
   Excluded: particles, flares, camera move, music, ornament, logo.

6. FORMAT  9:16, 1080x1920, 24 fps CFR, 00:19 total, YouTube Shorts.
   Safe insets: top 12% · bottom 20% · sides 6%.

7. TYPOGRAPHY
   Amiri Quran 1.0 (OFL). Size 5.2% of height = 100 px. Leading 2.0x = 200 px.
   Measure ~34 chars/line, 2 lines. Centred. Padding 0.75x top, 0.5x elsewhere.
   Shaping smoke test: passed (headless Chromium + embedded @font-face).

8. GRID  reference 0.20 · Arabic 0.40-0.56 · credit 0.72 (closing only)

9. SYNC
   Verse level. Timing source: manual from waveform. Hash <sha256>.
   Appears 300 ms before first syllable; holds 600 ms after last.
   Checked at 3 points, max error 20 ms.

10. MOTION
   Text in: opacity + 1.5% rise, 600 ms, ease-out. Out: opacity, 450 ms.
   Background: natural swell only, no added move.
   Verse transition: cross-fade 500 ms in the pause at 00:07.9.
   Prohibited check: clear.

11. AUDIO
   High-pass 70 Hz; no de-noise; per-verse gain +0.4 dB on v6; loudnorm I=-14 TP=-1.0.
   Measured -14.1 LUFS, -1.1 dBTP, LRA 8.2 LU. Lead-in 500 ms, tail 1200 ms.

12. ASSETS
   | sea-bluehour.mov | video | <source> | <licence> | yes |
   | AmiriQuran.ttf   | font  | <source> | OFL       | n/a |
   | 94-<reciter>.mp3 | audio | <source> | <basis>   | yes |

13. DELIVERABLES
   Master: ProRes 422 HQ 1080x1920 24p, PCM 48/24.
   Delivery: H.264 High yuv420p CRF 19 maxrate 16M, AAC 256k, +faststart, bt709.
   Thumbnail: frame at 00:04, verified in 1:1 and 9:16 crops.
   Description: surah, verses, reciter, text source, footage credit.

14. QA PLAN
   Frames: 00:00.5, 00:02, 00:04, 00:07.9 (transition), 00:12, 00:17, 00:18.5.
   Contrast at 00:02 / 00:09 / 00:16. Sync at 00:01, 00:08, 00:17.
   Sections A-I. Limitations: single display only; no second-device check.
```

---

### Worked example 2 — Bilingual educational, 4:5, text-only model

```text
1. CAPABILITY
   Execute no · retrieve yes · read files yes · generate media no · render no · inspect no
   Deliverable: brief + runnable production code. NOTHING WAS RENDERED OR INSPECTED.

2. CONTENT
   Surah Al-Asr (103), verses 1-3. Uthmani.
   Source: Telawa API /api/v1/surahs/103, retrieved <date>. Checks: all pass.

3. RECITATION
   USER MUST SUPPLY. Requirements: authentic human recitation, named reciter,
   >= 44.1 kHz, no music, rights established, Hafs to match the text.

4. TRANSLATION
   <named published translation>, rights basis <licence>. Brackets kept.
   Credit: "Translation of the meaning — <translator>".

5. CREATIVE DIRECTION
   Governing sentence: "A study page: paper, ink, and nothing else."
   Style: Bilingual Educational. Palette: warm paper #EFE7D6, ink #231F1C.
   Text colour #231F1C on #EFE7D6 = 13.1:1 (computed, not rendered).
   Background: flat paper with fine grain at 8% contrast.
   Excluded: imagery, motion, ornament, colour accents.

6. FORMAT  4:5, 1080x1350, 25 fps CFR. Duration = recitation + 2.4 s.
   Safe insets: top 8% · bottom 12% · sides 6%.

7. TYPOGRAPHY
   Arabic: Scheherazade New (OFL), 4.6% = 62 px, leading 2.2x = 136 px, centred.
   Translation: Source Serif 4, 2.6% = 35 px, leading 1.45x, opacity 88%.
   Gaps: Arabic-to-translation 1.2x Arabic size; translation-to-reference 1.0x.
   Shaping smoke test: USER MUST RUN before producing (procedure supplied).

8. GRID  reference 0.12 · Arabic 0.26-0.50 · translation 0.58-0.76

9. SYNC
   Verse level. Timing source: USER MUST MEASURE from the waveform.
   Procedure supplied. Appears 300 ms early; holds 600 ms.
   Translation on-screen time: v1 118 chars -> 7.4 s; v2 96 -> 6.0 s; v3 142 -> 8.9 s.
   If a verse's recitation is shorter than its translation reading time, extend the hold.

10. MOTION  Opacity only, 500 ms in / 400 ms out. No background motion.
    Verse transition: cross-fade 400 ms in the pause.

11. AUDIO  Target -14 LUFS, TP -1.0 dBTP. USER MUST MEASURE.

12. ASSETS  Fonts named with licences; paper texture to be generated by the user
    (parameters supplied); audio to be supplied by the user.

13. DELIVERABLES  Commands supplied for: text PNG rendering (headless Chromium),
    paper background generation, overlay and timing, encode, and ffprobe verification.

14. QA PLAN
    Checklist sections A-I supplied for the user to run.
    LIMITATIONS: no render, no frame inspection, no audio review, no contrast
    measurement on real pixels, no sync verification. All contrast figures are
    computed from colour values, not measured on a rendered frame.
```

---

### Worked example 3 — Batch of ten Shorts

```text
Locked for all ten items:
   Format 1080x1920 24 fps · safe insets 12/20/6
   Style Abstract Geometry · palette deep green #15302A + muted gold #B08A4A accent
   Text #F5F0E6 · Amiri Quran · 5.0% height · leading 2.0x · centred
   Grid: reference 0.19 · Arabic 0.40-0.58 · credit 0.74
   Motion: in 600 ms opacity, out 450 ms, pattern drift 2% over shot
   Transition: none required (single verse per item)
   Audio: -14 LUFS, TP -1.0, per-verse gain only
   Open: 0.8 s background, then reference, then verse. Close: 2.5 s credit card.
   Export: H.264 High CRF 19 maxrate 16M, AAC 256k, +faststart, bt709

Per item (re-run for each):
   Content verification (source, 5 checks, re-query)
   Background: new pattern crop; contrast measured at 3 frames
   Verse boundaries from this item's audio; hash recorded
   Frame inspection: 5 frames minimum, Arabic at 100% and 200%
   Export verification: ffprobe + encoded-frame inspection
   Per-item QA record with scores

Reference piece: item 1, produced in full and approved before items 2-10.
Escalation rule: the same major defect appearing in 2+ items is treated as critical
for the batch and the locked spec is corrected before continuing.
```

---

### Using the brief as a QA contract

At delivery, place the brief and the QA report side by side. Every number in section 7, 9, 10, 11, and 13 of the brief must be matched by a measured value in the report. Anything unmatched is either an unverified claim or a silent departure from the brief — both are reportable.


---

# Part 9 - Changelog

## Changelog

All notable changes to the Telawa Universal Quran Video Skill are recorded here.

This Skill follows semantic versioning:

- **MAJOR** — a change that alters a mandatory requirement in a way that could invalidate a production built against the previous version.
- **MINOR** — new reference documents, new styles, new sections, or substantive additions that remain backwards compatible.
- **PATCH** — corrections, clarifications, wording, and updated platform figures.

### 1.0.0 — 2026-12-05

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

### How future versions are published

1. Edit the canonical Markdown sources under `content/skills/quran-video/` in the Telawa repository. These are the single source of truth.
2. Add an entry to this changelog and bump the version in `manifest.json`, together with the `updated` date.
3. Regenerate the published files with `npm run build:skill`. This writes `SKILL.md`, `skill.txt`, `complete-skill.md`, `complete-skill.txt`, `metadata.json`, `CHANGELOG.md`, the reference and example documents, and the ZIP archive into `public/skills/quran-video/`.
4. Deploy. The page at `/skills/quran-video` and every direct file URL update together, so no version mismatch can appear between the page and the downloads.
5. Previous versions are preserved in the repository's git history. Published archive filenames carry the version number so a specific release can be referenced.


---

**Telawa Universal Quran Video Skill** - version 1.0.0, 2026-12-05. Developed and maintained by Telawa.org. Free to use, copy, adapt and redistribute with attribution to Telawa.org.
