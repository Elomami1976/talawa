# Social Media Production Standards

> Platform-shaped delivery: aspect ratios, safe zones, durations, and compression resilience. Codec detail is in `export-standards.md`.

> **Platform specifications change.** Every number in this document is a professional default as of version 1.0.0 of this Skill. When the target platform matters to the outcome, verify its current published specifications before export, and say in the report whether you verified them or used these defaults.

## 1. Aspect ratios

| Ratio | Resolution (1080-class) | Resolution (4K-class) | Primary use |
| --- | --- | --- | --- |
| 9:16 | 1080×1920 | 2160×3840 | Shorts, Reels, TikTok, Stories |
| 16:9 | 1920×1080 | 3840×2160 | YouTube main, embeds, websites |
| 1:1 | 1080×1080 | 2160×2160 | Feed posts, archival squares |
| 4:5 | 1080×1350 | 2160×2700 | Instagram/Facebook feed — more vertical area than 1:1 |

Rules:

- Design natively per ratio. Cropping a 16:9 master to 9:16 almost always pushes text out of the safe area or shrinks it below the legibility floor.
- If you must produce several ratios, lay out each one separately from the same assets, keeping the same type size **as a fraction of frame height** and re-flowing the line breaks.
- You MUST re-verify safe areas, contrast, and diacritic clipping after every re-layout. A conversion is a new production, not a resize.
- Never pillar-box or letter-box Quranic text to fit a ratio; black bars eat the safe area and look unfinished.

## 2. Safe zones

Defaults as fractions of the frame, measured from the edges:

| Ratio | Top | Bottom | Left/Right | What lives there |
| --- | --- | --- | --- | --- |
| 9:16 | 12% | 20% | 6% | Top: platform header/mute. Bottom: caption, handle, action rail, progress bar. |
| 4:5 | 8% | 12% | 6% | Feed chrome, caption preview. |
| 1:1 | 8% | 10% | 6% | As above. |
| 16:9 | 5% | 8% | 5% | Player controls, title overlay, captions. |

Additional:

- On 9:16, the right-hand action rail can intrude ~15% of width on some platforms. Keep essential text out of the right 15% if the platform is TikTok or Reels and the layout is right-aligned near the edge.
- Progress bars sit in the bottom ~4%. Nothing legible there.
- Platform auto-captions, when enabled by the viewer, appear in the bottom 15–25%. This is the main reason the bottom inset is large.
- Measure the inset against the **ink** of the Arabic, diacritics included, not the text box.

## 3. Duration

| Platform / format | Practical range | Notes |
| --- | --- | --- |
| YouTube Shorts | 15–60 s | Must be ≤ 3 min to qualify as a Short at time of writing; verify. |
| Instagram Reels | 15–90 s | Longer is possible; engagement falls. |
| TikTok | 15–60 s | Longer formats exist; verify current limits. |
| Facebook Reels | 15–60 s | |
| YouTube main | 1 min – full surah | No practical ceiling; chapter long videos. |
| Feed post (1:1, 4:5) | 15–60 s | |

Content-driven rules:

- **Never trim the recitation to hit a platform duration.** Choose a verse range that fits, or publish on a format that allows the length.
- A single ayah with a hold and a credit card is typically 12–30 s. Do not pad it with extra background to reach 60 s.
- For a full surah exceeding the platform limit, either publish on a long-form platform or split at natural section boundaries (never mid-verse), with each part labelled `Part n — verses x–y`.
- Leave 300–500 ms of non-essential margin at both ends; platforms sometimes clip the first and last frames.

## 4. Mobile-first readability

Assume a 5–6 cm wide screen at arm's length, at 50% brightness, outdoors.

- Arabic base-letter height ≥ 4.0% of frame height (4.5–7% comfortable) — see `quranic-typography.md` §4.
- Contrast ≥ 4.5:1 under the glyphs; ≥ 7:1 is a safer target for marks after compression.
- Test by exporting a frame and viewing it at 1/4 scale, or on an actual phone.
- Avoid thin-stroke decorative elements: they vanish.
- Expect the viewer to see the video with no sound at first. The verse must be readable without audio; the reference must be visible early.

## 5. Opening frames

The first 1–2 seconds determine whether the verse is read at all.

- Show the verse, or the surah name plus the verse reference, within the first second. An abstract 3-second intro loses the viewer.
- You MUST NOT use clickbait, countdowns, "wait for it", artificial urgency, or sensational overlays.
- No animated logo stings.
- A 0.5–1.5 s background pre-roll before the recitation is good practice; longer is not.

## 6. Closing frames

- Reciter attribution, surah and verse range, translation credit, and the source — as a static card for 2–3 s.
- Keep it inside the safe area; the bottom of a 9:16 frame is not available.
- No subscribe animations, no end-screen grids over the verse, no "link in bio" over text.
- If the video loops (short-form platforms loop automatically), keep the final frame's luminance close to the first frame's so the loop is not a jolt — but never truncate recitation to improve the loop.

## 7. Thumbnails and covers

- Choose or design a frame where the Arabic is fully visible, correctly rendered, and uncropped.
- The platform crops thumbnails differently from the video (square, 16:9, or 1:1 depending on surface). Verify the verse is not cut in any crop.
- You MUST NOT add text to a thumbnail that makes a claim the video does not support.
- You MUST NOT put a generated calligraphy image on the thumbnail.
- Keep thumbnails typographically consistent across a series.
- A thumbnail showing the surah name and the verse reference, set in the same faces as the video, is sufficient and reads well.

## 8. Compression resilience

Platforms re-encode everything. Arabic diacritics are fine, high-frequency, high-contrast detail — exactly what an encoder discards first.

Protect them:

- Upload at a high bitrate (see `export-standards.md`): 10–16 Mbps for 1080p vertical, 35–50 Mbps for 4K.
- Upload at the highest resolution you legitimately have; platforms give more bits to higher resolutions.
- Keep text size above the floor; small text is destroyed first.
- Use a solid off-white rather than pure white; pure white blooms.
- Avoid high-frequency backgrounds behind text — they steal bits from the glyphs.
- Add 0.5–1.5% grain to gradients to prevent banding.
- Avoid heavy noise in the source; noise consumes the bitrate budget.
- After upload, **watch the platform's processed version** and re-check the diacritics. If they have smeared, raise the text size or the bitrate and re-upload.

## 9. Captions and descriptions

- Include in the description: surah name and number, verse range, reciter's full name, translation and translator, and the source of the text and audio.
- Burned-in captions of the translation are acceptable and often good; they MUST follow `translation-design.md`.
- Sidecar captions (SRT/VTT) SHOULD be provided where the platform supports them; use the translation text, timed to the verse.
- Caption files MUST NOT contain the Arabic verse text as a "caption" of the recitation unless it is correctly timed — a mistimed Arabic caption is a synchronization defect.
- You MUST NOT keyword-stuff the description or use misleading tags.

## 10. Platform notes

**YouTube Shorts.** Vertical, ≤ 3 min at time of writing. Loudness normalized near −14 LUFS. Supports chapters only on long-form. Thumbnail from a frame for Shorts; custom thumbnails for long-form.

**YouTube (long-form).** Best home for full surahs. Use chapters at section boundaries. 16:9 or vertical both accepted; 16:9 for desktop audiences. Supports high bitrates and 4K well.

**Instagram Reels.** 9:16, heavy compression, aggressive loudness normalization. The right-side action rail and bottom caption area are both intrusive — keep text central and high. Cover image is cropped to 4:5 in the grid and 9:16 in Reels; verify both.

**TikTok.** 9:16, strong compression, UI intrudes at the bottom and right. Text safe margins should be the most conservative of all platforms. Avoid very dark gradients — TikTok's encoder bands them.

**Facebook / Facebook Reels.** 9:16 and 4:5 both used. Autoplay is muted by default, so on-screen text matters most here.

**Websites and embeds.** 16:9 with a poster frame; serve H.264 for compatibility, consider a WebM/AV1 alternative for size.

## 11. What not to do for reach

- No clickbait titles, thumbnails, or hooks.
- No fabricated urgency, no "most people don't know this verse".
- No engagement bait ("comment Ameen", "type 1 if…"), no like-gating, no follow-for-part-2 on religious content.
- No misleading titles about a verse's meaning or virtue.
- No fabricated hadith or invented claims about rewards.
- No reposting another creator's video with your branding.
- No automated mass uploading of near-identical videos.

## 12. Acceptance criteria

- Laid out natively for the delivered ratio; safe areas verified against the ink.
- Duration driven by the recitation, not trimmed to fit.
- Arabic at or above the size floor; readable at 1/4 scale.
- First second shows the verse or its reference; no clickbait.
- Closing card present with full attribution, inside the safe area.
- Thumbnail verified in every crop the platform applies.
- Processed upload re-checked for diacritic smear; result recorded.
- Description contains surah, verses, reciter, translation, and sources.
