# Example Prompts

> Ready-to-use requests for ten common jobs, plus what a conformant AI model should do with each. Written to work with any model: nothing here depends on a provider, a tool name, or a proprietary format.

## How to use this file

Pick the example closest to your job, paste it into your AI model after the Skill, and change the bracketed values. Each example lists what you should expect back at two capability levels:

- **Execution-capable agent** — can run tools, render, and inspect output.
- **Text-only model** — can plan, write code, and verify text only if it can browse.

Every example assumes the Skill itself has been provided first — by paste, by file upload, by URL, or by installation. See the website page for the five methods.

---

## 1. Cinematic Quran Short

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

## 2. Minimalist single-ayah video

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

## 3. Bilingual Quran Reel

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

## 4. Complete surah video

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

## 5. 4K landscape video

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

## 6. Nature-based Quran video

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

## 7. Professionally animated Quran video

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

## 8. Batch of consistent videos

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

## 9. Improve an existing Quran video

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

## 10. Text-only production plan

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

## Capability-aware prompt additions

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

## Prompts for models with limited context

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

## Getting verified content into any model

The Telawa API and MCP server are free and need no key:

```text
Quranic text:   https://telawa.org/api/v1/ayahs/{surah}/{ayah}
Whole surah:    https://telawa.org/api/v1/surahs/{id}
Translations:   https://telawa.org/api/v1/translations
Reciters:       https://telawa.org/api/v1/reciters
MCP endpoint:   https://telawa.org/api/mcp   (tools: get_ayah, get_surah, search_quran, list_reciters)
```

For a model that cannot fetch URLs, retrieve the verse yourself and paste it, then tell the model: "This text is verified; use it exactly, do not alter it."
