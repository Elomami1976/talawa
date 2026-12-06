# Cinematography

> Choosing, shooting, or generating the moving image behind the verse: lens, camera, light, exposure, and movement. Palette and grading are in `color-grading.md`; sourcing and licensing in `background-selection.md`.

## 1. What the image has to do

The image has one job: hold attention without taking it. That makes Quran-video cinematography a discipline of subtraction — long lenses, slow moves, soft light, simple subjects, and a deliberately empty region where the text will sit.

Design the shot around the text block from the start. A beautiful frame with no quiet area is unusable, and cropping into it later costs resolution and recomposes badly.

## 2. Shot selection

Prefer, in rough order of reliability:

1. **Sky, cloud, horizon** — large smooth areas, natural quiet zone, easy contrast control.
2. **Still or slow water** — reflective, low detail, slow natural motion.
3. **Desert, dune, sand texture** — minimal, warm, strong directional light.
4. **Plaster, stone, textile texture** — abstract, controllable, no literal reading.
5. **Architectural detail, shallow depth** — a column, an arch edge, a lattice shadow, defocused.
6. **Foliage in soft wind, long lens** — only when heavily defocused.
7. **Night sky, stars** — excellent for text contrast; beware of compression noise.

Avoid: crowds, roads, vehicles, interiors with signage, recognisable people, anything with on-screen text, time-lapse of fast clouds, drone pushes over cities, and any shot where the frame's interest is exactly where the text goes.

## 3. Lens and perspective

- Longer focal lengths (equivalent 50–200 mm) compress and simplify; they are the default.
- Wide angles (< 24 mm equivalent) add geometry, distortion, and detail at the edges; use only for architecture with a clean sky area, and keep verticals straight.
- Depth of field: background bokeh behind the text is ideal. Target the text region to be out of focus by enough that no edge inside it is sharp.
- You MUST NOT apply a synthetic "cinematic blur" that blurs the text or bleeds over its edges. Separate the planes in compositing instead.
- Avoid heavy anamorphic flares, strong vignettes, and visible lens distortion; they read as effect, not as image.

## 4. Camera movement

- The default is **no movement**, or a drift so slow it is felt rather than seen.
- Acceptable: a 2–6% scale push or pull across the whole shot; a pan of 2–5% of frame width across the whole shot; a near-static locked tripod shot with natural motion in the subject (water, cloud, light).
- Movement MUST be linear or very gently eased, continuous, and in one direction for the whole shot. No reversals, no stops, no accelerations.
- You MUST NOT use: handheld shake, simulated shake, speed ramps, whip pans, orbits, zoom punches, or any move timed to a word.
- Drone footage is acceptable only if it is slow, high, and stable; descent-and-reveal moves are not.
- If the footage moves and the text is static, verify that no high-contrast edge crosses the text block at any point during the shot — check the first, middle, and last frames at minimum.

## 5. Light

| Light condition | Use | Notes |
| --- | --- | --- |
| Golden hour, low sun | Excellent | Warm, directional, long shadows, controlled highlights. |
| Blue hour, dusk | Excellent | Low contrast, deep blues, text reads brightly. |
| Overcast, soft | Good | Flat but clean; add contrast in the grade. |
| Single window / shaft | Excellent | Natural isolation; place text in the shadow side. |
| Night, ambient | Good | Watch noise; prefer clean sources. |
| Midday sun | Poor | Hard shadows, clipped highlights, flat colour. |
| Mixed artificial | Poor | Colour casts fight the grade. |

Rules:

- Keep the brightest region of the frame away from the text block, ideally diagonally opposite.
- No clipped highlights inside or adjacent to the text block. Check with a false-colour or zebra view if your tool has one; otherwise sample pixel values and keep them below ~235/255 in the text region.
- Preserve shadow detail where text sits on a dark area: the text region SHOULD stay above ~12/255 so the text's shadow still separates it.
- Light direction MUST be consistent between shots in the same video. Switching from backlit dawn to flat noon between verses breaks the whole.

## 6. Exposure and dynamic range

- Expose so the text region sits in the middle-to-lower midtones (roughly 25–45% luminance) for light text, or the upper midtones (60–80%) for dark text.
- Protect the highlights; recover shadows. A slightly dark frame with headroom beats a bright frame with clipped sky.
- When mixing sources, match exposure and contrast before grading. Mismatched midtones between verses look like different videos stitched together.
- Avoid dynamic exposure changes within a shot (auto-exposure pumping in source footage is a common defect — check for it and reject the clip).

## 7. Frame rate and motion rendition

- Choose one frame rate for the whole project: 24, 25, or 30 fps for standard delivery; 50/60 fps only if the platform target benefits and the source supports it.
- You MUST NOT mix frame rates in a timeline without proper conversion; it produces judder that is very visible on slow pans.
- Source footage at a higher rate MAY be slowed, but only by a whole-number factor with real frames (60→30 at 50% is clean; 30→24 at 80% is not).
- You MUST NOT apply optical-flow or frame-blending time remapping to footage behind text — the artifacts appear exactly at high-contrast edges.
- Avoid shutter-angle artifacts: footage shot at very high shutter speeds looks stuttery on slow moves; prefer naturally motion-blurred source.

## 8. Resolution and sourcing quality

- Source at or above the delivery resolution. Upscaling beyond ~1.3× shows on text-adjacent edges and in gradients.
- For a 1080×1920 deliverable, source at least 1920×1080 (cropped vertically loses half the width — prefer natively vertical or 4K horizontal to crop from).
- For 2160×3840, source 4K vertical or 6K/8K horizontal.
- Prefer 10-bit or at least high-bitrate 8-bit sources. Skies and gradients band badly in low-bitrate 8-bit, and banding behind text is very visible after platform re-encoding.
- Reject footage with: visible compression blocking, banding in gradients, heavy noise, watermarks, burned-in logos, or on-screen text in any language.

## 9. Generated footage and stills

When the background comes from a generative tool (see `background-selection.md` for the full inspection list):

- Specify the quiet region in the prompt ("large empty sky in the upper half", "plain plaster wall occupying the lower two-thirds").
- Specify light direction, time of day, lens length, and a low level of detail.
- You MUST NOT ask for Arabic text, calligraphy, or Quranic verses in the image.
- Inspect at full resolution for malformed architecture, impossible geometry, repeating motifs, warped horizon lines, text-like artifacts, and inappropriate symbolism. Regenerate rather than patch.
- For stills animated with a slow push, generate at 1.3–1.5× the delivery resolution so the push does not upscale.
- Generated video often has temporal artifacts: morphing textures, drifting detail, flickering edges. Watch the full clip before committing, not a thumbnail.

## 10. Continuity across a video

- One light direction, one time of day band, one grade, one lens character.
- One frame rate, one resolution, one aspect ratio.
- If the video deliberately travels through time (night to dawn across a long surah), make the progression monotonic and slow; never jump back.
- Background changes SHOULD occur on recitation pauses, not mid-verse.

## 11. Common cinematography failures

| Failure | Cause | Fix |
| --- | --- | --- |
| Text unreadable over the sky mid-shot | Camera move brought a cloud edge behind it | Reframe, slow the move, or add a scrim |
| Visible banding behind text | Low-bitrate 8-bit gradient | Higher-quality source, light grain, higher export bitrate |
| Judder on a slow pan | Mixed frame rates or wrong conversion | Conform everything to one rate |
| Frame looks "stock" | Flat light, mid-length lens, centred subject | Longer lens, directional light, asymmetric frame |
| Shot interest competes with text | Composed before placing the text | Design the quiet area first |
| Mismatched verses | Clips from different sources | Match exposure and grade, or use one source |
| Soft text | Text layer scaled or blurred with the background | Render text at native resolution, on its own layer |

## 12. Acceptance criteria

- A deliberate quiet region exists where the text sits, verified at the first, middle, and last frame of each shot.
- No clipped highlights and no crushed blacks in the text region.
- Camera movement ≤ 6%, one direction, constant speed, for the whole shot.
- One frame rate, no conversion artifacts, no optical-flow retiming behind text.
- Source resolution ≥ delivery resolution; no visible compression or banding.
- Light direction and grade consistent across all shots.
- No on-screen text, watermark, logo, or recognisable person in any frame.
