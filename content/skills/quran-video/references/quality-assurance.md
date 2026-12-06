# Quality Assurance and Acceptance Criteria

> The gate before delivery. Run the checks, classify the defects, score the work, and report all three honestly.

## 1. How to run QA

1. Work from the **exported file**, not the editing timeline. Extract frames, play the file, measure the audio.
2. Run the pass/fail checklist (§2). Every line is pass or fail; there is no partial.
3. Classify each failure as critical, major, or minor (§3).
4. Fix, then re-run — a fix in one area commonly breaks another.
5. Score the production (§4). The score never offsets a failed check.
6. Report the checklist result, the defect list, and the scores (§6).

If you cannot perform a check in this environment, mark it `not performed` — never `pass`. A QA report containing an unearned pass is a false claim of verification and is prohibited.

## 2. Pass / fail checklist

### A. Quranic integrity — any failure is CRITICAL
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

### B. Recitation and audio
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

### C. Synchronization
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

### D. Arabic rendering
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

### E. Translation
```text
[ ] E1  Named published translation, attributed        (fail = CRITICAL)
[ ] E2  Wording unmodified                             (fail = CRITICAL)
[ ] E3  Arabic 1.6-2.2x the translation's optical size (fail = MAJOR)
[ ] E4  Translation below the Arabic, never above      (fail = MAJOR)
[ ] E5  Size >= floor; contrast >= 4.5:1               (fail = MAJOR)
[ ] E6  On-screen time >= characters/16 s, floor 2.0 s (fail = MAJOR)
[ ] E7  Complex script (Nastaliq etc.) rendered correctly (fail = CRITICAL)
```

### F. Typography and composition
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

### G. Image, motion, and style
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

### H. Rights and delivery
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

### I. Reporting honesty
```text
[ ] I1  Every claim in the report matches what actually happened (fail = CRITICAL)
[ ] I2  Rendering, inspection, and review states accurately stated (fail = CRITICAL)
[ ] I3  All limitations listed                                   (fail = MAJOR)
[ ] I4  Checks not performed marked as not performed, never as pass (fail = CRITICAL)
```

## 3. Defect classification

**Critical — blocks delivery absolutely.** Quranic integrity failure; broken, clipped, or missing Arabic; synthetic or misattributed recitation; music under recitation; truncated recitation; fabricated timings or sync claims; prohibited imagery; flashing hazard; text outside the safe area; contrast below 4.5:1; unlicensed asset; any false claim in the report.

**Major — MUST be fixed before delivery whenever technically possible.** Size below the floor; leading or padding too tight; sync outside tolerance; loudness or peak off target; flattened dynamics; motion violations; generated-image artifacts; inconsistent layout across verses; grading defects visible in the encoded file; export spec mismatch; missing attribution in the description. If a major defect genuinely cannot be fixed, it MUST be named in the report with the reason and the remedy.

**Minor — SHOULD be fixed; may ship if named.** Quiet-space ratio slightly low; transition duration outside the preferred range; lead-in or tail shorter than ideal; thumbnail crop not verified on every surface; small branding placement issues; missing faststart.

Escalation rule: three or more related minor defects in the same category (for example four typographic minors) count as one major defect. Repeated majors across a batch escalate to critical for the batch, because the error is systemic.

## 4. Scoring rubric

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

## 5. Sampling plan

For each shot, inspect: the first frame, the middle frame, the last frame. Additionally: every transition midpoint, the opening frame, the closing card, and the brightest and darkest frames of the video.

For a long surah (50+ verses), inspect every verse's middle frame for text correctness — this is the only way to catch a single verse with a rendering fault — and sample contrast every fifth verse plus at every background change.

For a batch, inspect the reference piece fully, and then every item's first verse, last verse, and one middle verse at minimum.

## 6. Report block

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

## 7. When the verdict is NOT DELIVERABLE

Say so plainly, name the blocking defect, and hand back either a corrected production or a precise statement of what is needed. Do not deliver with a note at the bottom; do not soften the verdict; do not ship and let the user discover it.

If the blocker is outside your capability — you cannot render, cannot inspect, cannot obtain verified timings — that is not a failure of the work. Deliver the brief, the verified text, the assets, and the production code, and say clearly what remains.
