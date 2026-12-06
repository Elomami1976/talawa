# Accessibility

> Making the video usable by viewers with low vision, colour vision deficiency, hearing loss, vestibular sensitivity, or photosensitive epilepsy — and, in practice, by everyone watching on a phone in daylight.

Accessibility ranks fourth in the Skill's priority hierarchy, above visual quality and creative preference. A beautiful frame that cannot be read is a failed frame.

## 1. Contrast

- Quranic text against the background immediately under the glyphs: **≥ 4.5:1 required, ≥ 7:1 target.**
- Translation text: ≥ 4.5:1 required.
- Reference lines, credits, and any other legible element: ≥ 4.5:1. Small or thin text: ≥ 7:1.
- Measure against the **darkest and lightest** pixels in the text region, at the first, middle, and last frame of each shot. Procedure in `color-grading.md` §6.
- Arabic diacritics are thin strokes. Treat them as "small text" and aim for the 7:1 target, not the 4.5:1 floor.

## 2. Size and legibility

- Arabic base-letter height ≥ 4.0% of frame height for phone-first delivery; see `quranic-typography.md` §4 for the full table.
- Translation ≥ 2.2% of frame height for 9:16.
- Line height ≥ 1.8× for Arabic; ≥ 1.4× for Latin translation.
- Verify by viewing the frame at 1/4 scale, which approximates a phone held at arm's length.
- Never rely on the viewer zooming; video cannot be zoomed.

## 3. Colour independence

- Never use colour alone to convey anything. Specifically: a word-level highlight MUST differ in luminance or opacity, not only in hue.
- Check the frame in greyscale. If the highlight disappears, it fails.
- Avoid red/green and blue/purple pairings for any functional distinction.
- The translation's subordination to the Arabic MUST be carried by size and position as well as value (`translation-design.md` §2).

## 4. Motion sensitivity

- Background motion ≤ 6% total over a shot, one direction, constant speed (`motion-design.md` §5).
- No parallax beyond two gentle planes, no simulated camera moves through generated stills, no rotation.
- No zoom punches, speed ramps, whip pans, or shake. These are both stylistically prohibited here and a vestibular trigger.
- Transitions ≥ 250 ms; no rapid cutting (minimum shot length ~1.5 s, and in practice much longer for this subject).

## 5. Photosensitivity

Mandatory:

- No luminance change greater than ~10% of full range within 100 ms.
- No repeated flashing between 3 Hz and 60 Hz.
- No strobing, no flicker, no rapid alternation of bright and dark frames.
- No twinkling star overlays, no flickering candle or fire effects behind text.
- No saturated red flashes of any kind.

These align with the WCAG general flash and red flash thresholds. If a background clip flickers naturally (lightning, fire, a faulty light), reject the clip.

## 6. Captions and text alternatives

- Provide the translation on screen, as a sidecar caption file (SRT/VTT), or both, wherever a non-Arabic audience is intended.
- Caption files MUST be timed to the verse, from real timings (`synchronization.md`). An untimed or guessed caption file is worse than none.
- Include the verse reference in the caption or on screen so a viewer can find the passage.
- Burned-in captions MUST meet the same size and contrast floors as any other text.
- Do not auto-generate captions of Arabic recitation with a speech-recognition tool; ASR output on recitation is unreliable and would place unverified text on screen.

## 7. Audio accessibility

- Deliver at the platform's loudness target so the viewer does not have to raise the volume (`audio-engineering.md` §6).
- Keep the loudness range intact (≥ 4 LU) — flattened dynamics are fatiguing.
- No music, no sound effects, so there is nothing competing with the recitation for a hard-of-hearing viewer.
- Do not place essential information in audio only: the surah and verse reference MUST appear on screen.

## 8. Reading time

- Translation on screen for ≥ `characters / 16` seconds, floor 2.0 s (`translation-design.md` §6).
- Extend the hold rather than shrinking the text or cutting the translation.
- Allow extra time for the first verse of a video, when the viewer is still orienting.

## 9. Language and structure metadata

- Mark the video's language correctly in the platform's metadata.
- Title and description SHOULD include the surah name in both Arabic and transliteration, and the verse range in digits.
- For the web page or post that hosts the video, provide a text transcript containing the verse reference, the translation, and the attribution, so screen-reader users and search engines can read it.
- Where the hosting page supports it, mark up the video with structured data including name, description, and thumbnail.

## 10. Verification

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

## 11. Acceptance criteria

All items in §10 pass. Any failure of §1, §2, or §5 is a **critical** defect and blocks delivery. Failures elsewhere are major defects to be fixed before delivery where technically possible.
