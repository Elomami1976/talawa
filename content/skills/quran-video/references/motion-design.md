# Motion Design and Animation

> How things move. Transitions between verses and scenes are in `transitions.md`; timing against the recitation is in `synchronization.md`.

## 1. The governing rule

Motion in a Quran video exists to make an appearance or disappearance feel intentional, and to keep a still image from feeling dead. It is never a feature in itself.

Three statements that resolve most decisions:

1. **Nothing moves while the viewer is reading.** Text is static from the moment it has settled until it begins to leave.
2. **Background motion is continuous and slow** — one direction, one speed, for the whole shot.
3. **Glyph geometry never animates.** Quranic text may fade and may be highlighted; it may not be drawn, warped, bounced, or assembled.

## 2. Text entrance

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

## 3. Text exit

| Property | Value |
| --- | --- |
| Type | Opacity fade out |
| Duration | 300–600 ms |
| Movement | ≤ 2% of frame height, same axis as the entrance, or none |
| Start | after the verse's last syllable plus a hold of ≥ 300 ms (500–800 ms is better) |

- Exit MUST NOT begin before the recitation of that verse has finished.
- Exit and the next verse's entrance MAY overlap by up to 200 ms, or may be sequential with a 100–400 ms gap of empty background.
- Never cut text off instantly at a hard frame boundary; it reads as a glitch.

## 4. Per-word highlighting

Permitted only with verified timings (`synchronization.md` §3). When used:

- The text MUST already be fully rendered and static. Highlighting changes colour or opacity, never position, size, or shape.
- Treatment options: inactive words at 55–75% opacity rising to 100%; or a colour shift from the base text colour to a slightly brighter version of the same hue.
- Transition per word: 80–180 ms, ease-in-out.
- The highlight MUST NOT introduce a stroke, glow, box, underline that touches marks, or any shape that overlaps a diacritic.
- Contrast of the **inactive** state MUST still meet 4.5:1. Dimming inactive words to 30% fails accessibility and readability.
- If a single word's timing is uncertain, do not highlight that verse — fall back to a whole-verse treatment for the whole video, not just that verse.

## 5. Background motion

- One move per shot, continuous, in one direction, for the shot's entire length.
- Scale drift: 2–6% total over the shot (e.g. 1.00 → 1.04 over 12 s). Always from a source with enough resolution that the end state is still native or better.
- Pan: 2–5% of frame width or height total.
- Linear or very gently eased. No stops, no reversals, no accelerations.
- You MUST NOT time a background move to a word, a pause, or a verse boundary. Any coincidence between motion and meaning reads as illustration.
- Natural motion in the footage (water, cloud, leaves, light) is preferable to synthetic movement. If the footage already moves, add none.

## 6. Parallax and depth motion

- At most two moving planes, and only if they genuinely improve depth: background at 100% of the move, mid-ground at 60–80%.
- Parallax amount MUST stay under the §5 limits for each plane.
- The text plane NEVER participates in parallax; it is locked in frame.
- Avoid 2.5D camera rigs, simulated dollies through generated stills, and depth-map-driven pushes — the artifacts appear at edges and often exactly behind the text.

## 7. Easing reference

| Curve | Use |
| --- | --- |
| ease-out `cubic-bezier(0.22, 0.61, 0.36, 1)` | Entrances. Fast start, settled finish. |
| ease-in `cubic-bezier(0.55, 0.06, 0.68, 0.19)` | Exits. |
| ease-in-out `cubic-bezier(0.42, 0, 0.58, 1)` | Highlights, cross-dissolves. |
| linear | Background drift, long pans. |

Prohibited curves: back/overshoot, elastic, bounce, spring with visible oscillation, and any step/stagger function applied to glyphs.

## 8. Timing ranges, and when to change them

| Event | Default | Shorten when | Lengthen when |
| --- | --- | --- | --- |
| Text in | 600 ms | Very short verses (< 3 s) → 400 ms | Slow, murattal recitation → 800 ms |
| Text out | 450 ms | Fast verse succession → 300 ms | Final verse of the video → 800–1200 ms |
| Hold after last syllable | 500 ms | Tight sequence → 300 ms min | End of video → 1–2 s |
| Verse cross-dissolve | 500 ms | Short Shorts format → 300 ms | Long-form, slow recitation → 700 ms |
| Background drift | full shot | — | — |
| Word highlight | 120 ms | — | — |

Never go below: 300 ms for a text fade, 250 ms for a cross-dissolve, 300 ms for a post-recitation hold. Below those thresholds the motion reads as a flicker.

## 9. Temporal consistency

- The same event MUST take the same time everywhere in the video. One entrance duration, one exit duration, one hold, one transition.
- Per-verse pacing follows the recitation, not a fixed beat. The text's *duration* varies; its *motion* does not.
- In a batch, lock the whole motion spec in the brief so every video in the series behaves identically.

## 10. Opening and closing

- **Opening (0.0–2.0 s):** background fades up from black over 300–800 ms; surah name and reference fade in; hold; then the first verse. Do not animate the title beyond a fade.
- A short pre-roll of background with no text (0.5–1.5 s) before the recitation starts is good practice: it lets the viewer settle.
- **Closing:** after the final verse's hold, fade the text out, hold the background 1–2 s, then show reciter attribution and source credits as a static card for 2–3 s, then fade to black over 500–1000 ms.
- No animated logos, no subscribe animations, no end-screen clutter, no music sting.

## 11. Prohibited motion

- Per-letter or per-word reveal of glyph geometry; typewriter effects; "writing on" calligraphy.
- Bouncing, elastic, spring, overshoot, rotation, flipping, skewing, 3D rotation of text.
- Motion blur on text; depth-of-field on text; glow pulsing on text.
- Zoom punches, speed ramps, whip pans, camera shake, handheld simulation.
- Particles, sparkles, dust motes, light leaks, lens flares, bokeh overlays, animated gradients.
- Strobing or flashing: any luminance change greater than ~10% within 100 ms, and any repeated flash between 3 and 60 Hz.
- Cuts faster than ~1.5 s.
- Motion timed to a specific word of the verse.
- Loop seams that visibly jump — if a background loops, it MUST be seamless or cross-dissolved.

## 12. Implementation notes by tool

- **FFmpeg:** entrances via `fade=t=in:st=...:d=...:alpha=1` on an overlaid text image; drifts via `zoompan` (watch for its interpolation softness — generate at higher resolution and downscale) or `crop` with expression-driven offsets. Always render text as a separate transparent PNG rather than animating `drawtext` properties.
- **Remotion / browser-based:** use `interpolate` with explicit easing; keep the text in a fixed-position element; never apply CSS `filter: blur` or `transform: scale` to the Arabic element.
- **After Effects / Resolve:** animate opacity and position only; disable motion blur on text layers; do not use text animators on Arabic; keep continuous rasterization on vector text.
- **Blender:** prefer a pre-rendered transparent PNG sequence for text over Blender's own text objects; animate the image plane's alpha.

Whatever the tool: if the pipeline cannot animate opacity without touching glyph geometry, use a hard cut on a pause instead. A clean cut is always acceptable; a warped glyph never is.

## 13. Acceptance criteria

- Text fully settled and static throughout its recitation.
- One entrance spec, one exit spec, one transition spec, applied uniformly.
- All durations within §8 ranges, none below the hard floors.
- Background motion ≤ 6%, one direction, constant, not timed to content.
- No prohibited item from §11 present.
- No motion blur, blur, or scaling on text.
- No luminance change > 10% per 100 ms anywhere.
- Verified by watching the rendered file, not the timeline preview — or the report says it was not watched.
