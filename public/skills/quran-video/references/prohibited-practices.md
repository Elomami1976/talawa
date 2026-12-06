# Prohibited Practices

> The final gate. Read this list before delivering anything. A single unresolved item here blocks delivery, regardless of how good the rest of the production is.

Each entry states the prohibition, why it exists, how to detect it, and what to do instead.

## 1. Content integrity

### 1.1 Fabricated or altered Quranic text — PROHIBITED
Writing verses from memory, reconstructing them, paraphrasing, re-typing, or letting a sanitizer alter them.
**Detect:** compare the rendered string byte-for-byte against the retrieved source; re-query by surah:ayah.
**Instead:** retrieve from a verifiable source and carry the exact string through the pipeline. See `quran-integrity.md` §2.

### 1.2 Generated Quranic calligraphy — PROHIBITED
Any Arabic text drawn by an image model: as the verse itself, as "decorative calligraphy", as a watermark, or inside a generated background.
**Detect:** look for letter-like shapes in generated imagery; check whether any text layer came from a diffusion tool rather than a font.
**Instead:** render text with a real font and shaping engine; regenerate or crop backgrounds that contain script-like artifacts.

### 1.3 Silent normalization — PROHIBITED
Unicode normalization, letter folding, tatweel manipulation, diacritic stripping, smart-punctuation substitution, or spell-check applied to Quranic text.
**Detect:** codepoint count and hash at retrieval vs. at render.
**Instead:** disable all text processing on this field; treat it as binary.

### 1.4 Incorrect verse attribution — PROHIBITED
Displaying a surah name, surah number, or ayah number that does not match the text shown; showing a surah's transliterated name where its meaning belongs.
**Detect:** re-query the source using the numbers you print on screen.
**Instead:** derive the on-screen reference from the same record as the text.

### 1.5 Mismatched reading tradition — PROHIBITED
Showing Hafs text over a Warsh recitation, or any other mismatch between the displayed orthography and the recited reading.
**Detect:** listen for the known divergence points; confirm the recording's riwayah.
**Instead:** source the text for the actual reading, or change the recording.

### 1.6 Verse cuts that distort meaning — PROHIBITED
Splitting a verse mid-word, isolating a negation or a conditional from its completion, or ending the video on an unfinished phrase.
**Detect:** read every on-screen block aloud as a standalone sentence.
**Instead:** split only at a waqf or at the reciter's actual pause; otherwise reduce size or lengthen the shot.

### 1.7 Unverified translations presented as authoritative — PROHIBITED
Your own translation, an unlabelled machine translation, or an edited published translation shown as if it were an established edition.
**Detect:** can you name the translator and edition? If not, it fails.
**Instead:** use a named published translation and attribute it; if none exists for the language, say so rather than inventing one.

## 2. Audio

### 2.1 Artificial recitation — PROHIBITED
TTS, voice cloning, singing models, style transfer, or any generated audio presented as recitation — including a few words patched into a real recording.
**Detect:** know the provenance of every second of audio in the mix.
**Instead:** use an authentic recording; if it is damaged, choose another.

### 2.2 Music under recitation — PROHIBITED
Instrumental beds, pads, drones, rhythmic loops, "cinematic" risers, anything with pitch or tempo beneath the verse.
**Detect:** solo the non-recitation tracks; if anything is audible and tonal, it fails.
**Instead:** silence. Natural non-tonal ambience at a very low level only if the user explicitly asks.

### 2.3 Distorting the recitation — PROHIBITED
Pitch shift, time stretch, speed change, auto-tune, added reverb, heavy compression, aggressive EQ, exciters, or any processing that changes the reciter's timbre.
**Detect:** A/B against the source at matched loudness.
**Instead:** gain, transparent levelling, gentle broadband noise reduction, fades. Nothing else.

### 2.4 Truncated recitation — PROHIBITED
Cutting the tail of a word, clipping the final verse, or hard-cutting to silence at the end of the file.
**Detect:** listen to the last two seconds; look at the waveform tail.
**Instead:** let the phrase complete, hold 0.5–2 s, then fade.

## 3. Synchronization

### 3.1 Fabricated timing data — PROHIBITED
Inventing timestamps, interpolating word timings from a verse duration, estimating from syllable counts, or copying timings from a different recording of the same verse.
**Detect:** ask where each timestamp came from. "Calculated" is not a source.
**Instead:** verified timing data, or validated forced alignment, or verse-level sync.

### 3.2 Estimated sync presented as verified — PROHIBITED
Labelling automatic or approximate alignment as "synced" without qualification.
**Instead:** state the method in the report: verified timings / automatic alignment validated at N points / verse-level manual.

### 3.3 Word-level animation on unreliable timings — PROHIBITED
Per-word highlighting or reveals that drift from the audio.
**Detect:** check the first, middle, and last word of several verses against the waveform.
**Instead:** fall back to verse-level. Correct and plain beats clever and wrong.

## 4. Typography

### 4.1 Broken Arabic rendering — PROHIBITED
Disconnected letters, isolated forms in medial positions, reversed word order, missing lam-alif ligature, tofu boxes, dropped glyphs.
**Detect:** zoom to 200% on the final render and read the text.
**Instead:** use a shaping-capable renderer and a font with full Uthmani coverage.

### 4.2 Clipped or missing diacritics — PROHIBITED
Marks cut by a container edge, a frame edge, a safe-area crop, the line above, or a mask; marks absent because the font lacks them.
**Detect:** inspect the tallest and lowest marks in the block at full resolution.
**Instead:** line height 1.8–2.4×, padding ≥ 0.5× font size, a font that carries the marks.

### 4.3 Distorted glyphs — PROHIBITED
Non-uniform scaling, skew, faux bold, faux italic, outline-only text, warping along a path, 3D extrusion, or envelope distortion of Quranic text.
**Instead:** choose the right weight from the font family; resize uniformly.

### 4.4 Artificial fitting — PROHIBITED
Tatweel insertion to justify, negative or positive letter-spacing, horizontal condensation, or forced word-wrap mid-word to make text fit.
**Instead:** smaller size, phrase split at a legitimate pause, or a longer shot.

### 4.5 Readability-destroying decoration — PROHIBITED
Gradient fills, stacked glow and shadow, textured fills, embossing, animated strokes, heavy ornamental frames pressed against the glyphs, or text placed over high-frequency detail.
**Detect:** measure contrast under the glyphs; view at mobile size; squint test.
**Instead:** solid fill, one subtle scrim or soft shadow if needed, quiet background area.

## 5. Image and motion

### 5.1 Distracting effects — PROHIBITED
Particles, bokeh sparkles, light leaks, lens flares, film-burn transitions, glitch, strobe, speed ramps, zoom punches, camera shake, anything that pulls the eye off the verse.
**Instead:** slow drift, long dissolves, nothing else.

### 5.2 Flashing and rapid cuts — PROHIBITED
Luminance changes above ~10% per 100 ms, cuts faster than ~1.5 s, or strobing patterns. These are both disrespectful in this context and an accessibility hazard.

### 5.3 Disrespectful or inappropriate imagery — PROHIBITED
Human or animal figures appearing to enact the verse, text over faces or bodies, religious iconography of other traditions, nudity or immodesty, alcohol, gambling, idols, political or commercial symbols, or anything sensational.
**Detect:** review every frame that holds text, plus all generated imagery, before export.

### 5.4 Unreviewed generated imagery — PROHIBITED
Shipping AI-generated backgrounds without inspecting them for malformed architecture, impossible geometry, extra limbs, warped text, duplicated motifs, or inappropriate symbolism.
**Instead:** inspect at full resolution; regenerate or discard.

### 5.5 Excessive branding — PROHIBITED
Animated logos, large watermarks, channel idents over the verse, subscribe animations, end-screen clutter, or any branding that competes with the text.
**Instead:** one small static mark, low opacity, outside the text area, or none.

## 6. Framing and claims

### 6.1 Misleading religious claims — PROHIBITED
Asserting rewards, rulings, outcomes, or interpretations not present in the source material; "this verse will change your life"; fabricated hadith; invented virtues of a surah; claims about a verse's occasion of revelation without a cited source.
**Instead:** present the verse, the reference, the reciter, and the translation. Nothing more is needed.

### 6.2 Clickbait and engagement bait — PROHIBITED
Shock thumbnails, countdowns, "don't skip", artificial urgency, comment bait, misleading titles, or sensational text overlays.

### 6.3 Copyright infringement — PROHIBITED
Using recitation, translations, fonts, footage, or photographs without an established basis.
**Detect:** the rights table in `quran-integrity.md` §10 must be complete.

### 6.4 False claims of production or verification — PROHIBITED
Saying a video was rendered, inspected, reviewed, or exported when it was not; describing frames you have not seen; reporting a QA checklist you did not run; implying cross-model compatibility you did not test.
**Instead:** report your capability level and name every gap. An honest plan is a good deliverable; a false claim of completion is a failure.

### 6.5 Publishing with unresolved critical defects — PROHIBITED
Delivering while any critical defect in `quality-assurance.md` is open, or while any item in this document is unresolved.
**Instead:** fix it, or hand the production back with the defect named.

## 7. One-screen summary

```text
NEVER: text from memory · altered text · generated calligraphy · wrong verse numbers
NEVER: synthetic recitation · music under recitation · pitch/time/timbre changes
NEVER: invented timestamps · estimated sync called verified
NEVER: broken joins · clipped diacritics · stretched or skewed glyphs · tatweel fitting
NEVER: particles · flares · strobing · fast cuts · motion on glyphs
NEVER: disrespectful imagery · text over faces · loud branding · clickbait
NEVER: unlicensed assets · unverifiable claims · delivery with a critical defect open
```
