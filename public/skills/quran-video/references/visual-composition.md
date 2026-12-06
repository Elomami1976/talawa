# Visual Composition

> Frame geometry, text placement, and layout mechanics. Creative direction is in `art-direction.md`; platform crops in `social-media-standards.md`.

## 1. Build the frame from the safe area outwards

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

## 2. Vertical placement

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

## 3. Horizontal measure and line breaking

- Arabic text block width: 70–86% of frame width in 9:16; 50–70% in 16:9.
- Target 28–45 Arabic characters per line including diacritics for 9:16. Fewer than ~20 produces ragged, choppy lines; more than ~55 shrinks the text below the legibility floor.
- Lines MUST break at word boundaries. Never mid-word, never with a hyphen, never with tatweel justification.
- Prefer 2–4 lines per block in 9:16, 1–3 in 16:9. Five or more lines of Uthmani text with diacritics stops being readable at phone size.
- Ragged-left (for right-aligned Arabic) is normal and correct. Do not force justification.
- Break where the phrase breaks when you can: align line ends with waqf marks or the reciter's pauses. A line that ends mid-phrase is harder to read and harder to sync.

## 4. Alignment

- Arabic: right-aligned for multi-line blocks; centred is acceptable for one or two short lines and for a symmetrical composition. Never left-aligned.
- Translation: match the Arabic's axis — left-aligned for Latin scripts under a right-aligned Arabic block looks wrong unless both are centred. Centring both is the safest bilingual choice.
- Verse reference and reciter credit: aligned to the same axis as the text block, not floated to a random corner.
- Optical alignment beats metric alignment: Arabic blocks often look misaligned when mathematically correct because of the right-hand stroke ends. Nudge by eye, up to ~0.5% of frame width, and keep the nudge constant across verses.

## 5. Vertical rhythm inside the block

- Line height for Uthmani with full diacritics: 1.8–2.4× the font size. Below 1.7× marks begin to collide.
- Space between the Arabic block and the translation: 1.0–1.6× the Arabic font size. Less and they read as one paragraph; more and the pair stops reading as a unit.
- Space between the translation and the reference line: 0.8–1.2× the translation size.
- Keep these ratios identical across every verse in a video and across a batch.

## 6. Grid and consistency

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

## 7. Balance and weight

- Oppose the text block with the background's weight: text low, interest high; text right-aligned, visual mass left.
- Avoid placing the text over the background's strongest line (horizon, wall edge, branch). Either move the text or recrop so the line passes through the quiet part of the frame.
- Horizon placement: keep it out of the exact middle and out of the text block. 1/3 or 2/3 height both work.
- A single off-centre element (a tree, a minaret, a shaft of light) balances a centred text block better than a symmetrical background does.

## 8. Depth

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

## 9. Contrast measurement

Measure, do not eyeball:

1. Export the frame at full resolution.
2. Sample the darkest and lightest pixels within the glyph bounding box region of the background.
3. Compute the WCAG contrast ratio of the text colour against both.
4. The **worse** of the two MUST be ≥ 4.5:1. Aim ≥ 7:1 for Arabic with fine diacritics.

Do this for the first, middle, and last frame of every shot, because moving footage changes what is behind the text.

## 10. Multi-verse and long-form layout

- Fix the layout once; vary only the background.
- A long surah SHOULD be chaptered by background change every 4–8 verses, not every verse.
- Keep a persistent, small reference line (e.g. `Al-Kahf 18:10`) and update only its numerals; this orients viewers who join mid-video.
- For continuous recitation, prefer cross-dissolving backgrounds under a continuously-positioned text block over cutting both at once.

## 11. Common composition failures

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

## 12. Acceptance criteria

- Every legible element inside the safe area, diacritics included.
- One text placement, one alignment system, one leading ratio, across the whole video.
- Lines break at word boundaries, preferably at phrase boundaries.
- Contrast ≥ 4.5:1 measured at three frames per shot.
- Three planes at most; text perfectly sharp.
- Quiet space ≥ 55% of the safe area.
- The same frame, viewed at 1/4 size, still reads clearly.
