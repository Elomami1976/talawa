# Professional Art Direction

> How to decide what a Quran video looks like, and how to keep that decision coherent from the first frame to the last. Composition mechanics live in `visual-composition.md`; camera and light in `cinematography.md`; palette in `color-grading.md`.

## 1. The governing idea

A Quran video has one subject: the verse and its recitation. Art direction exists to make that subject legible, dignified, and uncrowded. Every element in the frame must earn its place by serving that, and anything that merely decorates is a liability.

Before choosing a palette or a background, write one sentence that the whole video obeys. Examples:

- "Dawn light over still water; the verse floats in the sky's empty half."
- "A single column of light on a plastered wall; text in the shadow side."
- "Paper and ink; nothing moves but the grain."

If you cannot write that sentence, you do not yet have a direction — you have a template. Produce the sentence first; it resolves nine out of ten later decisions and keeps a batch of videos consistent.

## 2. Visual hierarchy

Rank every element and design to that ranking:

1. Quranic text.
2. Translation, if present.
3. Verse reference and reciter credit.
4. Background image or footage.
5. Any ornament, rule, or frame.
6. Branding.

Enforcement rules:

- Rank 1 MUST have the highest local contrast in the frame. If something else does — a bright sky, a specular highlight, a logo — fix the background, not the text.
- Rank 1 SHOULD be the largest text in the frame by a clear margin: Arabic set 1.6–2.2× the translation's optical size.
- No element of rank 4–6 may touch, overlap, or sit within half a text-height of rank 1.
- Nothing of rank 5–6 may move while rank 1 is on screen.
- If an element cannot be assigned a rank, remove it.

## 3. Composition principles at direction level

(Measurements and layout grids: `visual-composition.md`.)

**Negative space** is the main tool. Quranic text needs air around it, both for readability and for register: crowding reads as cheap. Target 55–75% of the safe area as quiet space in a vertical format.

**Balance** — prefer a calm, stable arrangement: text block centred horizontally, placed in the lower-middle or upper-middle third, with the visual weight of the background opposing it. Avoid diagonal tension, dutch angles, and off-kilter framing; they add drama this subject does not want.

**Alignment** — one alignment system per video. Arabic is right-aligned or centred; translation follows the same axis. Mixed alignment between verses is a defect, not variety.

**Contrast** — build separation by luminance first, colour second. Two colours at the same lightness never separate well, especially after platform compression.

**Depth** — one soft layer of depth is enough: a defocused background, a gentle atmospheric gradient, or a texture that falls off. Avoid stacked parallax planes, fake 3D, and heavy vignettes.

**Visual rhythm** — in a multi-verse video, vary the background subtly between verses (a different part of the same scene, a slightly different light) while keeping the text position, size, and treatment identical. The eye should not have to re-find the text at every verse.

**Subject isolation** — the text is the subject, so isolate it: lower the local detail, lower the local contrast, or lower the local saturation behind it. A 10–25% darkening scrim with a soft 200–400 px falloff is the standard, invisible solution.

## 4. Background complexity budget

Judge the area that sits behind the text, not the whole frame:

| Behind-text detail | Verdict |
| --- | --- |
| Flat colour, gradient, or heavy bokeh | Ideal |
| Smooth sky, still water, plaster, sand, fog | Good |
| Soft foliage, distant architecture, slow clouds | Acceptable with a scrim |
| Branch structure, ripples, crowd, tilework, strong patterning | Reject or reframe |
| Moving high-contrast edges crossing the text | Reject |

A practical test: blur a copy of the frame by ~2% of frame height and look at the text area. If the blurred version still shows strong light/dark variation there, the text will fight it.

## 5. Lighting direction

- Soft, directional light reads as considered; flat frontal light reads as stock footage.
- Golden hour, blue hour, overcast, and single-source interior light all work. Midday sun rarely does.
- Keep the brightest part of the frame away from the text block, ideally diagonally opposite.
- Highlights MUST be controlled: no clipped white areas inside or adjacent to the text block.
- Atmospheric perspective (haze, dust, mist separating foreground from distance) is the cheapest way to add depth without adding detail — use it where the footage allows.

## 6. Emotional restraint

The register is dignified, calm, spacious. Concretely:

- No swelling drama: no fast pushes, no rising intensity curve across the video, no "reveal".
- No sentimentality: no soft-focus romantic grading, no warm-glow filters pushed past plausibility.
- No urgency: no fast cutting, no kinetic typography, no countdowns.
- No spectacle: no volumetric god-rays, no particle storms, no hyper-real 8K clichés.
- Silence and stillness are allowed and often correct. A static frame held for twelve seconds under a verse is a legitimate, professional choice.

## 7. Cinematic storytelling without illustration

A Quran video does not dramatize the verse. It does not cast, stage, or illustrate it. What it can do is hold an environment that supports attention — a landscape, a light, a texture — while the recitation is heard.

- You MUST NOT create imagery that depicts the events, people, or figures of a verse.
- You MUST NOT cut imagery to "match" words literally (a storm on the word storm). It reads as illustration and distorts reading.
- You MAY shape the video's arc through light and time: night into dawn across a long surah, interior into open sky, close texture into wide landscape. Keep it slow and let it serve pacing rather than meaning.
- Opening and closing frames SHOULD be quiet: surah name and reference at the start, reciter credit and source at the end, no animation beyond a fade.

## 8. Avoiding generic AI aesthetics

Named failure modes, all common and all recognisable to viewers:

- **Over-rendered glow.** Everything lit from everywhere, halos on every edge, unnaturally even exposure.
- **Plastic surfaces.** Impossibly smooth marble, wet-look everything, uniform micro-contrast.
- **Symmetry addiction.** Perfectly symmetrical arches, mosques, corridors, repeated every verse.
- **Detail noise.** Ornament filling every pixel, meaningless geometric filigree, tilework without structure.
- **Saturated teal-and-gold.** The default "Islamic video" grade; instantly dates the work.
- **Template repetition.** Identical composition, identical motion, identical transition, verse after verse, batch after batch.

Remedies: fewer elements, lower saturation, real reference imagery, an actual light direction, asymmetry with purpose, and one deliberate variation per verse within a fixed layout.

## 9. Typography as art direction

Choose the Arabic font for the register, then design around what it needs (full rules in `quranic-typography.md`):

- A traditional Naskh or Uthmani face suits manuscript, architectural, and classical directions.
- Keep one Arabic face per video. Mixing Quranic faces looks like a mistake, because it is one.
- Line length drives everything: decide the maximum characters per line before choosing the size, then choose the background crop to leave room for that block.
- If the typography has to shrink below the legibility floor to fit your composition, the composition is wrong, not the typography.

## 10. Measurable direction targets

Defaults for a vertical (9:16) single-verse video; adapt with a stated reason.

| Property | Target |
| --- | --- |
| Arabic cap-equivalent height | 4.5–7% of frame height |
| Text block width | 70–86% of frame width |
| Text block area (Arabic + translation) | 25–45% of the safe area |
| Quiet space | ≥ 55% of the safe area |
| Text/background contrast under glyphs | ≥ 4.5:1, aim 7:1 |
| Background movement | ≤ 6% scale or pan over the whole shot |
| Per-verse hold | ≥ 2.5 s, or recitation length + 0.3 s, whichever is longer |
| Elements in frame beyond text, reference, background | ≤ 1 |
| Distinct fonts | ≤ 2 (one Arabic, one Latin) |
| Distinct hues in the grade | ≤ 3 |

## 11. Direction brief template

```text
ONE SENTENCE:       <the governing idea>
STYLE:              <from visual-styles.md, or described>
PALETTE:            <2-3 hues, with the text colour and its contrast ratio>
LIGHT:              <source, direction, time of day, quality>
BACKGROUND:         <what it is, where the quiet area sits>
TEXT PLACEMENT:     <position, alignment, size as % of frame height>
MOTION:             <background drift, text entrance, transition type and duration>
PACING:             <per-verse hold, total duration>
OPEN / CLOSE:       <what the first and last 2 seconds show>
WHAT IS NOT IN IT:  <the effects and elements deliberately excluded>
```

## 12. Acceptance criteria

- The governing sentence is written and the video visibly obeys it.
- The verse is unambiguously the brightest, largest, most contrasted element.
- Nothing of rank 4–6 intrudes on the text block.
- Behind-text detail passes the blur test.
- No item from §8 is present.
- All §10 targets met, or each departure explained.
- A viewer at arm's length on a phone can read the verse without effort.
