# Quranic Typography

> The most failure-prone part of Quran video production, and the most detailed reference in this Skill. Read it in full before rendering any Arabic text. Integrity rules for the text itself are in `quran-integrity.md`; translation layout in `translation-design.md`.

## 1. Why this is hard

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

## 2. Shaping: the non-negotiable technical requirement

- Quranic text MUST be laid out by a complex-script shaping engine. In practice: HarfBuzz (used by Chromium, Firefox, Pango, Skia, most modern renderers), CoreText on macOS, DirectWrite on Windows, or a professional NLE text engine with Arabic support enabled.
- You MUST NOT render Arabic by drawing codepoints glyph-by-glyph, by mapping characters to images, or through any text API that does not state complex-script support.
- The bidirectional algorithm MUST be applied, with base direction set explicitly to RTL. Do not rely on auto-detection when the string contains digits, Latin characters, or punctuation.

### 2.1 Known-good rendering paths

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

### 2.2 Paths that routinely fail

- Canvas 2D `fillText` in Node without a shaping-capable backend.
- Plain Pillow without raqm.
- `ffmpeg drawtext` from a build lacking fribidi/harfbuzz.
- Any "text to image" through a generative model.
- Spreadsheet or terminal screenshots of Arabic.
- Fonts converted or subsetted with a tool that dropped mark positioning (GPOS) tables.

### 2.3 The shaping smoke test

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

## 3. Font selection

### 3.1 Requirements

A font for Quranic text MUST:

- Cover the full Arabic block plus Quranic marks: U+0600–U+06FF, U+0750–U+077F (if needed), and specifically U+0610–U+061A, U+064B–U+065F, U+0670, U+06D6–U+06ED (small high/low marks, waqf signs, verse-end mark U+06DD).
- Include GSUB/GPOS tables for contextual forms, required ligatures, and mark positioning.
- Position marks correctly over clustered letters (test shadda + vowel stacks).
- Be licensed for your use, including embedding in rendered video.

### 3.2 Recommended faces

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

### 3.3 Fallback policy

- Set an explicit fallback chain, with every font in it Arabic-capable: e.g. `"Amiri Quran", "KFGQPC Uthmanic Script HAFS", "Scheherazade New", "Noto Naskh Arabic", serif`.
- You MUST NOT allow a Latin-only font to be reached by the fallback chain for Quranic text; it yields tofu or wrongly-shaped output.
- Fallback **within a single verse** is a defect even when it renders: two faces in one line is visible. If any character falls back, change the primary font.
- Detect silent fallback by rendering the verse twice — once with the intended font, once with the font deliberately unavailable — and comparing. Identical output means the intended font was never used.
- In headless browsers, fonts MUST be installed or loaded via `@font-face` with the file embedded; a missing web font fails silently to a system face.

## 4. Size and legibility floors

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

## 5. Line spacing, padding, and clipping

- **Line height: 1.8–2.4× font size** for Uthmani text with full marks. 2.0× is a good default. Below 1.7×, superscript marks of one line collide with the descenders and low marks of the line above.
- **Padding: ≥ 0.5× font size** on every side of the text container, and ≥ 0.75× on top if the verse contains superscript alif, small madda, or waqf marks.
- Line boxes in many renderers are computed from Latin metrics. You MUST verify the actual ink extents, not the reported line box. The practical method: render the verse on a transparent layer, find the bounding box of non-transparent pixels, and confirm it sits inside the container with margin.
- Overflow MUST NOT be hidden with `overflow: hidden`, a mask, or a crop. If the ink exceeds the box, change the layout.
- Diacritics are the first thing a safe-area crop destroys. Re-check clipping after any crop, resize, or aspect-ratio conversion.

## 6. Text wrapping and phrase segmentation

- Wrapping MUST occur at word boundaries. Set `word-break: keep-all` / `overflow-wrap: normal`; never `break-all`.
- Target 28–45 Arabic characters per line (marks included) for 9:16.
- Prefer breaking lines at **phrase boundaries**: at a waqf mark (ۖ ۗ ۘ ۙ ۚ ۛ ۜ), at a natural syntactic break, or where the reciter pauses. This improves both readability and synchronization.
- You MUST NOT break a line mid-word, insert a hyphen, or insert ZWJ/ZWNJ to force a break.
- You MUST NOT use tatweel (ـ U+0640) to justify or to lengthen a line. This alters the text.
- Where a verse is too long for one block, split it into sequential blocks at a legitimate pause — see `quran-integrity.md` §4 — and keep the same size and position for every block.

## 7. Verse markers and numerals

- The verse-end mark is U+06DD (۝), which encloses the following digits. Correct rendering requires font support; verify it, and fall back to a designed ornament or plain parenthesized numeral if the font cannot do it.
- Arabic-Indic digits (٠١٢٣٤٥٦٧٨٩, U+0660–U+0669) are used inside the verse marker. Latin digits are acceptable in a separate reference line.
- Digit direction: numbers are read left-to-right even inside RTL text. Multi-digit verse numbers routinely come out reversed when the bidi base direction is wrong — check `١٢٣` renders as 123 and not 321.
- Keep marker style consistent: either every verse has one or none does.
- Markers MUST NOT be drawn by a generative tool.

## 8. Positioning and the text layer

- Render the text on its own layer at native delivery resolution. You MUST NOT scale a rasterized text layer up, and SHOULD NOT scale it down by more than ~10%.
- The text layer MUST stay perfectly sharp: no blur, no motion blur, no depth-of-field, no sharpening.
- Position using the ink bounding box, not the container box, so optical centring is correct.
- Right-aligned Arabic often looks misaligned when metrically correct; an optical nudge of up to ~0.5% of frame width is acceptable if applied consistently.
- Vertical placement and grid: see `visual-composition.md` §2 and §6.

## 9. Contrast and mobile readability

- Contrast under the glyphs MUST be ≥ 4.5:1 against both the darkest and lightest background pixels in the text region; ≥ 7:1 is the target for diacritic-heavy text. Measurement procedure: `color-grading.md` §6.
- Use a solid fill. Gradients, textures, and image fills on Quranic glyphs are PROHIBITED.
- Avoid pure white (#FFFFFF) on dark backgrounds: it blooms after compression and the marks smear. Warm off-white (≈ #F5F0E6) holds better.
- One soft shadow (0 offset, 8–24 px blur, 25–45% opacity) is permitted for separation. Strokes, outer glows, and stacked shadows are not — they thicken and merge the marks.
- Marks are thin, high-frequency detail: they are the first thing a platform's encoder throws away. Guard against it with size, contrast, a clean background, and a high export bitrate.

## 10. Prohibited typographic treatments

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

## 11. Bilingual and multiline composition

Full detail in `translation-design.md`. Typographic essentials:

- Arabic set 1.6–2.2× the translation's optical size.
- Different font family for the translation, visibly subordinate: lighter weight, lower opacity (80–90%), or slightly reduced contrast — but never below 4.5:1.
- Never interleave Arabic and Latin on the same line except in a short reference string.
- Mixed-direction strings (`Al-Kahf 18:10`) need explicit direction control; render reference lines as LTR to avoid digit reordering.
- Keep the gap between the two blocks constant: 1.0–1.6× the Arabic size.

## 12. Inspection procedure (mandatory)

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

## 13. Troubleshooting quick table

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

## 14. Acceptance criteria

- Shaping smoke test passed with the production pipeline.
- Font named, Quran-capable, licensed, recorded; no mid-verse fallback.
- Base letter height ≥ the floor in §4, constant across all verses.
- Line height 1.8–2.4×, padding ≥ 0.5×, ink box inside the container on all sides.
- Word order, joins, ligatures, and marks verified against the source on the rendered pixels.
- No prohibited treatment from §10 anywhere.
- Contrast ≥ 4.5:1 under the glyphs at three frames per shot.
- Readable at 1/4 scale.
- The §12 procedure actually executed, and its result stated in the report.
