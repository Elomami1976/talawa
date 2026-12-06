# Background and Asset Selection

> Choosing, generating, licensing, and inspecting everything that sits behind the verse. Camera and light criteria are in `cinematography.md`; styles in `visual-styles.md`.

## 1. The selection test

Before accepting any background, answer all six. A "no" anywhere means reject or rework.

1. **Quiet area:** is there a region large enough for the text block where detail and contrast are low?
2. **Contrast:** does the text colour reach ≥ 4.5:1 against both the brightest and darkest pixels in that region, at the first, middle, and last frame?
3. **Resolution:** is the source at or above the delivery resolution, with no visible compression or banding?
4. **Appropriateness:** is there anything in frame — people, animals, symbols, signage, products — that must not appear next to Quranic text?
5. **Rights:** can you state what the licence is and that it covers this use?
6. **Consistency:** does it match the other shots in light direction, grade, and lens character?

## 2. Photographs

- Minimum resolution: 1.3× the delivery frame in the dimension you will crop to, so a slow push does not upscale. For 1080×1920 that means at least ~2500 px on the short side of the crop region.
- Prefer RAW, TIFF, or high-quality JPEG. Avoid heavily sharpened or heavily denoised stock files — both show at text edges.
- Avoid: recognisable faces, identifiable private property, signage in any language, logos, watermarks, visible stock-agency marks, and HDR-processed images with halos.
- A still animated with a 2–4% push is often better than mediocre video footage. Generate or source at the higher resolution the push needs.

## 3. Video footage

- Source at or above delivery resolution and at a frame rate that conforms cleanly (see `cinematography.md` §7).
- Prefer clips of 10–30 s so you are not forced to loop. If you must loop, make the loop seamless or cross-dissolve over 800–1200 ms.
- Reject: auto-exposure pumping, autofocus hunting, visible compression blocking, rolling-shutter wobble, drone propeller shadows, lens dirt, and any clip with on-screen text or a timecode burn-in.
- Check the whole clip, not a thumbnail. Many stock clips contain a cut, a person entering frame, or a focus change in the last seconds.
- Mute everything. Source audio MUST NOT reach the mix.

## 4. AI-generated backgrounds

Permitted for backgrounds, with mandatory inspection. **PROHIBITED for any Quranic text, calligraphy, or verse marker** (`quran-integrity.md` §7).

### 4.1 Prompting for usable backgrounds

Specify, every time:

- The quiet region: "large plain sky filling the upper half", "flat plastered wall across the lower two-thirds".
- Light: time of day, direction, quality ("low sun from the left, soft, long shadows").
- Lens: "85 mm, shallow depth of field", "wide, straight verticals".
- Detail level: "minimal detail", "no ornament", "no pattern".
- Exclusions: no text, no calligraphy, no people, no animals, no logos, no religious iconography of other traditions, no symmetrical arch clichés.
- Aspect ratio and resolution matching your delivery, generated 1.3–1.5× larger if you will push.

### 4.2 Mandatory inspection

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

### 4.3 Rights for generated imagery

- Record the tool, the model, and the date.
- Check the tool's terms for commercial use and for publication.
- Do not generate in the style of a living artist or a named photographer.
- Do not regenerate or "re-imagine" a copyrighted photograph.

## 5. Abstract graphics and gradients

- Build gradients at 10-bit or higher if the tool allows, and add 0.5–1.5% monochrome grain; otherwise they band after platform encoding.
- Keep gradients broad and slow — a two-stop gradient across the frame, not a tight radial.
- Noise, grain, and paper textures SHOULD be fine enough that their detail is smaller than a diacritic's stroke width at delivery size; coarse texture destroys mark legibility.
- Vector shapes MUST be rendered at delivery resolution, never scaled up from a raster.

## 6. Islamic geometric patterns

- Use constructible geometry: real girih tilings, tessellations with correct symmetry, muqarnas forms. Generated "Islamic pattern" is frequently geometrically impossible and reads as fake to anyone familiar with it.
- Scale the pattern large and reduce its contrast to ≤ 15% of its full range in the text region.
- Avoid pattern directly behind diacritics; prefer pattern at the frame edges with a plain central field.
- Do not animate a pattern in a way that traces its lines or rotates it noticeably (≤ 2° total, ≤ 3% scale).
- Patterns from published sources may be copyrighted as artwork even when the underlying geometry is historic — check the specific file's licence.

## 7. Architectural imagery

- Prefer anonymous detail (an arch edge, plaster, a lattice shadow) over famous landmarks. Landmarks read as travel content and carry identification and sometimes licensing complications.
- Keep verticals straight; correct lens distortion before placing text.
- Avoid interiors with people, carpets with strong patterning in the text region, or chandeliers and specular highlights near the block.
- Never place Quranic text over an image of the Kaaba, a mihrab, or a mushaf in a way that overlays or obscures them.

## 8. Natural landscapes

- Sky, water, sand, haze, and snow give the best quiet regions.
- Avoid: breaking surf, dense foliage, branch structures, rock detail, and wildlife in the text region.
- Watch the horizon: it must not cross the text block.
- Seasonal and geographic consistency within a video matters; do not cut from alpine snow to tropical sea between verses.

## 9. Textures

- Paper, plaster, linen, stone, sand, and concrete all work as grounds.
- Keep the texture's contrast low (≤ 20% of the luminance range) in the text region.
- Tile seams MUST NOT be visible. Check at full resolution.
- Scanned textures often carry scanner banding and dust — clean them, or choose another.

## 10. Decorative elements

- At most **one** decorative element per video: a thin rule, a small corner ornament, or a single verse-marker ornament.
- Decoration MUST sit at least one text-height away from the glyphs and MUST NOT animate.
- Decoration MUST NOT be generated by an image model if it resembles script.
- When in doubt, remove it. No Quran video has ever been improved by a second ornament.

## 11. What must never appear in frame

- Human or animal figures positioned as if illustrating the verse; any figure under or behind the text.
- Faces, recognisable individuals, crowds.
- Nudity, immodest clothing, intimate imagery.
- Alcohol, gambling, tobacco, pork, idols, statues, religious iconography of other traditions.
- Political symbols, flags used as a statement, campaign imagery.
- Commercial products, logos, brand marks, packaging.
- On-screen text in any language other than the production's own captions and credits.
- Anything comedic, sensational, or shocking.
- AI-generated script-like marks.

## 12. Asset register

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

## 13. Acceptance criteria

- Every asset passes the six-point test in §1.
- Every generated image passed the §4.2 inspection, documented.
- No prohibited content from §11 anywhere in any frame.
- No visible compression, banding, tiling seam, watermark, or on-screen text.
- Source resolution ≥ delivery resolution for every asset.
- Asset register complete, with a licence basis for every line.
