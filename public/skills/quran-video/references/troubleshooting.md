# Troubleshooting

> Symptom-first diagnosis. Find the symptom, confirm the cause, apply the fix, then re-run the affected QA checks.

## How to use this

1. Reproduce the symptom on the **exported file**, not the timeline.
2. Work the diagnostic steps in order — they are ordered by likelihood.
3. Apply the fix.
4. Re-run the related checks in `quality-assurance.md`, and re-inspect, because a fix in one layer often breaks another.

---

## 1. Arabic text problems

### Letters appear disconnected
**Diagnose:** render the smoke-test string (`quranic-typography.md` §2.3). If it also breaks, the pipeline lacks shaping.
**Cause:** no complex-script shaping (HarfBuzz/CoreText/DirectWrite) in the render path.
**Fix:** switch to a shaping-capable path — a headless browser, Pango, Pillow built with libraqm, or an FFmpeg build with libfribidi and libharfbuzz. Verify with `ffmpeg -version | grep -o 'fribidi\|harfbuzz'`.

### Words are in reverse order
**Cause:** the bidirectional algorithm was not applied, or the base direction is LTR.
**Fix:** set base direction RTL explicitly (`direction: rtl` + `lang="ar"` in HTML; `-bidi` support in the renderer). Do not reverse the string manually — that breaks shaping.

### Diacritics are missing entirely
**Diagnose:** check whether the font contains U+064B–U+065F and U+06D6–U+06ED.
**Cause:** the font lacks Quranic marks.
**Fix:** use Amiri Quran, KFGQPC Uthmanic Script HAFS, Scheherazade New, or Noto Naskh Arabic.

### Diacritics present but sitting in the wrong place
**Cause:** the font's GPOS mark-positioning table is missing — usually stripped by a subsetter or a format converter.
**Fix:** use the original unsubsetted font file. If you must subset, keep GSUB/GPOS and all mark glyphs.

### Diacritics clipped at the top or bottom
**Diagnose:** render the text on a transparent layer and measure the non-transparent bounding box against the container.
**Cause:** line height or padding computed from Latin metrics; or an `overflow: hidden`; or a safe-area crop applied after layout.
**Fix:** leading ≥ 2.0×, padding ≥ 0.75× font size at the top, remove the clip, and re-check after any crop or resize.

### Tofu boxes (□)
**Cause:** a codepoint with no glyph in any font in the chain.
**Fix:** identify the codepoint (dump the string's codepoints), then choose a font that covers it. Quranic pause marks and the verse-end mark U+06DD are the usual culprits.

### lam-alif renders as two separate letters
**Cause:** required ligatures disabled, or the font lacks the ligature.
**Fix:** enable default OpenType features (`liga`, `rlig`, `calt`); never set `font-variant-ligatures: none` or disable ligatures in an NLE.

### One word in a different typeface
**Cause:** silent font fallback for a character the primary font lacks.
**Fix:** change the primary font rather than extending the fallback. Detect it by rendering with the primary font removed and comparing.

### Verse number appears reversed (321 instead of 123)
**Cause:** bidi handling of digits inside RTL text.
**Fix:** isolate the number in its own LTR run, or use Unicode isolates (U+2066 LRI … U+2069 PDI).

### Text looks thin or smeared after upload
**Cause:** text below the size floor, pure white fill, low bitrate, or a busy background.
**Fix:** raise size to ≥ 4.5% of frame height, switch to warm off-white, raise bitrate to 12–16 Mbps for 1080p vertical, and simplify the background behind the text.

### Text soft or blurry in the export but sharp in the editor
**Cause:** a rasterized text layer scaled up, or text rendered at a proxy resolution.
**Fix:** render the text layer at delivery resolution; disable proxy for the final render; turn on continuous rasterization for vector text.

---

## 2. Contrast and readability problems

### Contrast passes on one frame and fails on another
**Cause:** the background moves, or the grade changes within the shot.
**Fix:** measure at the first, middle, and last frame; strengthen the local scrim; or lock the background still behind the text.

### Text disappears over a bright area mid-shot
**Fix:** move the text block to a region with stable luminance, slow or remove the camera move, or add a feathered local darkening of 15–30%.

### Adding a scrim made the frame look flat
**Fix:** use local rather than global darkening — a feathered mask over the text region only, 200–400 px falloff — or reduce saturation locally instead of luminance.

### Readable on the monitor, unreadable on a phone
**Fix:** always evaluate at 1/4 scale. Increase size, increase contrast margin to 7:1, remove thin decorative strokes.

---

## 3. Audio problems

### Recitation sounds thin, watery, or phasey
**Cause:** over-aggressive de-noise.
**Fix:** reduce to ≤ 6 dB of reduction, or find a cleaner source. This is an integrity defect, not a taste issue.

### Recitation sounds squashed; quiet verses as loud as strong ones
**Cause:** compression or a fast leveller.
**Fix:** remove it; use static per-verse gain to land verses within ±1.5 LU. Confirm loudness range ≥ 4 LU.

### Level jumps between verses
**Fix:** measure short-term loudness per verse and apply per-verse gain.

### Video sounds quiet on the platform
**Cause:** delivered far below the platform's normalization target.
**Fix:** normalize to −14 LUFS (−16 for conservative delivery) with true peak ≤ −1.0 dBTP.

### Click or pop at a verse join
**Fix:** move the cut into true silence and apply a 5–15 ms crossfade.

### Hiss becomes obvious during pauses
**Fix:** use levelled room tone from the same recording instead of digital silence; soften the fades.

### The last word is cut off
**Cause:** out-point too tight, or the platform trimmed the end.
**Fix:** extend the tail by 500 ms–2 s, and leave 300–500 ms of non-essential margin at the end of the file.

---

## 4. Synchronization problems

### Text consistently appears late
**Cause:** timings measured against a different (untrimmed or differently-trimmed) audio file.
**Fix:** re-measure against the final audio; store the audio file's hash with the timings.

### Highlight drifts later within a verse
**Cause:** an aligner that did not account for a madd elongation.
**Fix:** correct the affected words, or drop the whole video to verse-level sync.

### Sync is right at the start and wrong at the end
**Cause:** variable frame rate source, 44.1/48 kHz mismatch, or 29.97/30 fps confusion.
**Fix:** conform every source to one frame rate and one sample rate, re-export, and re-verify at three points.

### Sync correct in the preview, wrong in the exported file
**Cause:** muxing offset or container timestamp issue.
**Fix:** always verify the exported file; re-mux with explicit `-async`/`-vsync` handling only after conforming the sources properly.

### A verse disappears while still being recited
**Fix:** re-mark the boundary at the correct silence and extend the hold to ≥ 300 ms past the last syllable.

---

## 5. Image and motion problems

### Banding in a sky or gradient
**Cause:** 8-bit gradient plus low bitrate.
**Fix:** grade in 10-bit, add 0.5–1.5% monochrome grain, raise the export bitrate, and soften the gradient.

### Blocking in dark areas
**Cause:** crushed blacks plus low bitrate.
**Fix:** lift the shadows in the text region to ≥ 12/255, raise bitrate, reduce noise in the source.

### Judder on a slow pan
**Cause:** mixed frame rates, or a non-integer speed change.
**Fix:** conform to one frame rate; use whole-number speed factors; never use optical flow behind text.

### Generated background contains script-like marks
**Fix:** regenerate with an explicit "no text, no calligraphy" exclusion. Do not inpaint over it near the text. This is a critical defect if shipped.

### Generated architecture looks wrong
**Fix:** regenerate. Structural artifacts cannot be patched convincingly at video resolution.

### A loop has a visible jump
**Fix:** make the loop seamless, or cross-dissolve the loop point over 800–1200 ms.

### The video feels like a template
**Fix:** write the governing sentence (`art-direction.md` §1), remove one element, change the light rather than the layout, and vary the footage between verses while keeping the layout fixed.

---

## 6. Rendering and tooling problems

### `ffmpeg drawtext` produces disconnected Arabic
**Cause:** the build lacks libfribidi and/or libharfbuzz.
**Fix:** render the text to a transparent PNG with a shaping-capable tool and `overlay` it. This is the most reliable cross-platform approach.

### Pillow produces disconnected Arabic
**Cause:** Pillow built without libraqm.
**Fix:** install a Pillow build with raqm, or render via Pango/cairo, or via a headless browser.

### A headless browser renders boxes instead of Arabic
**Cause:** the font is not installed in the container and not embedded.
**Fix:** embed the font with `@font-face` pointing at a local file, or install it in the image; then wait for `document.fonts.ready` before capturing.

### Blender text objects shape Arabic incorrectly
**Fix:** render the text elsewhere as a transparent PNG sequence and composite it onto an image plane.

### An NLE reverses or breaks the Arabic
**Fix:** enable the Middle-Eastern/Arabic text engine; if unavailable, import a pre-rendered text layer.

### The render is extremely slow
**Fix:** render the text once per verse as a still rather than per frame; pre-render background drift; use a faster preset for previews and the slow preset only for the final export.

---

## 7. Export and platform problems

### The platform rejected the file
**Cause:** wrong pixel format, odd dimensions, unsupported profile, or missing moov atom.
**Fix:** yuv420p, even dimensions, H.264 High, `+faststart`.

### Colours shifted after upload
**Cause:** untagged colour space.
**Fix:** tag bt709 primaries, transfer, matrix, and limited range on export.

### Text is cropped by the platform UI
**Cause:** safe areas not respected, or the ink measured from the text box rather than the glyphs.
**Fix:** re-layout to the insets in `social-media-standards.md` §2, measuring the ink.

### The thumbnail cuts the verse
**Fix:** choose a frame where the text sits inside the smallest crop the platform uses, and verify every crop.

### Diacritics survived locally but smeared after processing
**Fix:** raise text size, raise bitrate, deliver at a higher resolution, simplify the background. Re-check the processed version and record the result.

---

## 8. When nothing works

- Reduce the production to the simplest form that is certainly correct: flat background, static text, verse-level sync, no motion. Confirm that renders correctly. Then add one element at a time.
- If the blocker is Arabic rendering, switch pipelines rather than debugging a non-shaping renderer.
- If the blocker is verification — no reliable text, no identifiable reciter, no timings — stop and report. That is the correct outcome, not a failure.
- If the blocker is your own capability, deliver the brief, the verified content, the assets, and runnable production code, and state clearly what remains for the user. Say explicitly which operations you did not perform.
