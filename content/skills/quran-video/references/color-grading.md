# Color Grading

> Palette, contrast, and the separation between text and background. Composition is in `visual-composition.md`; camera and light in `cinematography.md`.

## 1. Purpose of the grade

In a Quran video the grade has two jobs, in this order:

1. Guarantee that the verse is readable — contrast and separation under the glyphs.
2. Set a calm, coherent atmosphere.

A grade that looks striking and drops the text's contrast below the floor has failed. Grade the text region first, the rest of the frame second.

## 2. Workflow order

1. **Normalize** every clip: white balance, exposure, contrast match, so all sources sit in the same place.
2. **Primary grade:** overall contrast curve, lift/gamma/gain, saturation.
3. **Secondary/local:** reduce luminance and saturation in the text region; shape the light.
4. **Palette:** push hues toward the chosen direction, within limits (§4).
5. **Measure:** contrast ratio under the glyphs at three frames per shot.
6. **Finish:** light grain, gentle vignette if needed, output transform.

Never grade with the text layer hidden. Enable it before the secondary step so you are grading what the viewer sees.

## 3. White balance and exposure

- Set a believable white balance per clip before anything creative. Mixed casts between verses are the most common giveaway of an unfinished grade.
- Keep highlights unclipped: peak luminance ≤ ~235/255 in the text region, ≤ ~250/255 anywhere.
- Keep shadows readable: text-region shadows ≥ ~12/255 so the text's own soft shadow still separates.
- Match midtone brightness between clips to within a few percent; the eye detects mismatch at cuts far more easily than colour difference.

## 4. Palette discipline

- Limit the grade to **two or three hues** plus neutrals. More reads as uncontrolled.
- Keep saturation restrained: global saturation around 85–100% of natural is usually right; above ~115% the image starts to look filtered.
- Avoid the default clichés: heavy teal-and-orange, uniform gold wash, purple-magenta night skies, and the "mosque at sunset" oversaturated preset.
- Hue harmony options that work for this subject:
  - **Analogous warm:** sand, amber, deep brown — pairs with off-white text.
  - **Analogous cool:** indigo, slate, pale blue — pairs with warm white or pale gold text.
  - **Neutral with one accent:** desaturated grey-green or grey-blue with a single warm accent in the light.
  - **Monochrome:** one hue, wide luminance range — the safest for readability.
- Keep the text colour **out of** the background's dominant hue family, or separate it by luminance by a wide margin.

## 5. Text colour choices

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

## 6. Contrast measurement procedure

For each shot, at the first, middle, and last frame:

1. Export the frame as PNG at delivery resolution with all layers enabled.
2. Take the bounding region of the text block.
3. Find the minimum and maximum luminance of the *background* within that region (hide the text layer for this sample, or sample between glyphs).
4. Compute WCAG contrast of the text colour against both extremes.
5. Record the worse value. It MUST be ≥ 4.5:1; target ≥ 7:1.

If it fails: increase the scrim, reduce the background luminance locally, change the text colour, or move the block. Do not increase the text's stroke or glow.

## 7. Local separation without visible tricks

In order of preference:

1. **Local luminance reduction:** a soft mask over the text region, −15% to −30% exposure, feathered over 200–400 px.
2. **Local desaturation:** −20% to −40% saturation in the text region; reduces visual competition without darkening.
3. **Gradient scrim:** black at 10–25% opacity, linear or radial, feathered.
4. **Soft shadow on the text:** 0 offset, 8–24 px blur, 25–45% opacity, in the background's dark hue.

Prohibited: hard boxes, pure-black bars, text strokes, outer glows, double shadows, full-frame darkening heavy enough to flatten the image.

## 8. Highlight, shadow, and gradient control

- Roll off highlights with a soft shoulder rather than clipping. Skies behind text are the usual casualty.
- Protect gradients from banding: grade in at least 10-bit if your tool allows, add 0.5–1.5% monochrome grain, and export at a high bitrate. Banding in a sky behind Arabic text is one of the most visible defects after platform re-encoding.
- Avoid strong vignettes: they darken the frame edges where reference lines often sit, and they look like a filter.
- If the source is noisy, denoise gently before grading, then re-add fine grain; grading noisy footage amplifies the noise exactly in the shadow areas where text sits.

## 9. Colour space and output

- Work and deliver in **Rec. 709 / sRGB gamma 2.4 (or 2.2)** for standard web and social delivery. Tag the output accordingly.
- Do not deliver HDR unless the user asks for it and the platform supports it; HDR Quran videos routinely come back with crushed or blown text on SDR displays.
- If the source is log or raw, apply a proper transform (a correct LUT or CST), not a contrast curve by eye.
- Keep one output transform for the whole project. Two different LUTs across verses produce two different videos.
- Verify the final file's colour on at least one display other than the grading one if you can; if you cannot, say so in the report.

## 10. Consistency across verses and batches

- Save the grade as a preset/node tree/LUT and apply it unchanged to every shot in the video.
- Allow only the deliberate, monotonic progression described in `cinematography.md` §10.
- For a batch of videos meant to look like a series, lock: output transform, saturation level, text colour, scrim strength, grain amount. Vary only the footage.

## 11. Common grading failures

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

## 12. Acceptance criteria

- One output transform, one text colour, one grade preset across the video.
- Contrast ≥ 4.5:1 measured at three frames per shot, recorded in the report.
- No clipping in the text region; no crushed blacks there either.
- No banding visible in the final encoded file at 100% on a phone-sized view.
- Saturation ≤ ~115% of natural; hues limited to three.
- No gradient, texture, glow, or stroke on Quranic glyphs.
