# Technical Export Standards

> Resolution, frame rate, codecs, bitrate, colour, and deliverables. Tool-independent: any renderer may be used. Platform-shaped choices are in `social-media-standards.md`.

## 1. Deliverable set

A complete production normally delivers:

| File | Purpose | Spec |
| --- | --- | --- |
| **Master** | Archive and future re-export | Highest quality: ProRes 422 HQ / DNxHR HQX, or H.264/H.265 at CRF 14–16; PCM 48 kHz 24-bit audio |
| **Platform delivery** | Upload | H.264 High, yuv420p, `+faststart`, AAC 192–320 kbps |
| **Secondary ratios** | Other surfaces | Laid out natively, not cropped |
| **Thumbnail / cover** | Platform surface | PNG or high-quality JPEG at ≥ delivery resolution |
| **Sidecar captions** | Accessibility | SRT or VTT, timed from real data |
| **Production record** | Provenance | Text or JSON: sources, licences, timings, QA results |

Keep the master. Re-exporting from a platform-compressed file for a second platform compounds compression and destroys diacritics.

## 2. Resolution

| Target | Vertical | Horizontal | Square / 4:5 |
| --- | --- | --- | --- |
| Full HD class | 1080×1920 | 1920×1080 | 1080×1080 / 1080×1350 |
| 4K class | 2160×3840 | 3840×2160 | 2160×2160 / 2160×2700 |

- Choose 4K when the source material genuinely supports it. Upscaled 4K wastes bitrate and does not improve text.
- 4K does help diacritic survival on platforms that allocate more bits to higher resolutions — a legitimate reason to deliver 4K even for phone viewing, **if** the text is rendered at 4K natively (not a 1080 layer scaled up).
- Render text at the delivery resolution. A rasterized text layer scaled up is the most common cause of soft Arabic.
- Keep dimensions even (required by yuv420p) and avoid odd crops.

## 3. Frame rate

- Pick one rate for the whole project: **24, 25, or 30 fps** for standard delivery.
- 50/60 fps only when the source is natively that rate and the platform benefits; it costs bitrate that diacritics would use better.
- Constant frame rate (CFR) required for delivery. Variable frame rate (VFR) sources MUST be conformed first — VFR is a leading cause of audio drift.
- Do not mix rates in a timeline. Conform with proper conversion, and never with optical flow behind text.
- Match the source where possible: 25 fps footage in a 30 fps timeline judders on slow pans.

## 4. Video codecs

| Codec | Use | Notes |
| --- | --- | --- |
| **H.264 (AVC), High profile** | Universal delivery | The safe default. Level 4.0–5.2 depending on resolution. |
| **H.265 (HEVC)** | 4K delivery, smaller files | Better efficiency; check platform and device support. |
| **ProRes 422 HQ / DNxHR HQX** | Masters | Large, fast, lossless enough. |
| **AV1 / VP9** | Web self-hosting | Good efficiency; slow to encode; limited editor support. |

Rules:

- Pixel format **yuv420p** for delivery (yuv420p10le for H.265 10-bit masters). Do not deliver yuv444 or RGB — many platforms reject or re-encode badly.
- `-movflags +faststart` on all MP4 delivery files so they stream without a full download.
- B-frames and a 2-second GOP are fine; avoid intra-only for delivery (huge files, no benefit).
- Single-pass CRF is appropriate for masters; two-pass or capped-CRF VBR for delivery at a target bitrate.

## 5. Bitrate guidance

Targets for delivery files. Higher is better for Arabic text; these are floors, not ceilings.

| Resolution / fps | H.264 target | H.265 target |
| --- | --- | --- |
| 1080×1920 @ 24–30 | 10–16 Mbps | 6–10 Mbps |
| 1080×1920 @ 50–60 | 16–24 Mbps | 10–15 Mbps |
| 1920×1080 @ 24–30 | 10–16 Mbps | 6–10 Mbps |
| 2160×3840 @ 24–30 | 35–50 Mbps | 20–30 Mbps |
| 3840×2160 @ 24–30 | 35–50 Mbps | 20–30 Mbps |

- Equivalent CRF: 16–18 for masters, 18–21 for delivery (H.264); 20–24 (H.265).
- Raise the bitrate when the background has grain, water, foliage, or a gradient. Those consume bits that the glyph edges need.
- Do not go below 8 Mbps for 1080p vertical with Arabic text; diacritics visibly degrade.

## 6. Audio codecs

| Use | Codec | Settings |
| --- | --- | --- |
| Master | PCM (WAV in MOV/MXF) | 48 kHz, 24-bit |
| Delivery | AAC-LC | 192–320 kbps, 48 kHz |
| Web self-hosting | Opus | 128–256 kbps |

- 48 kHz throughout. One resample at most.
- Loudness and peak targets: `audio-engineering.md` §6.
- Channel layout matches the source; do not synthesize stereo from mono.
- Verify the muxed file's audio by measurement and by ear.

## 7. Colour

- Work and deliver **Rec. 709**, transfer gamma 2.4 (or 2.2 for web), matrix bt709, full-range off (limited/TV range).
- Tag the output explicitly: `-colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv`. Untagged files get guessed, and the guess is often wrong, which shifts the text's contrast.
- Do not deliver HDR unless the user asks and the platform supports it. HDR Quran videos frequently tone-map badly to SDR, blowing out or crushing the text.
- If the source is log/raw, use a proper colour transform, not a contrast curve.
- Add 0.5–1.5% grain to protect gradients from banding before encoding.

## 8. Container and metadata

- **MP4** for delivery (H.264/H.265 + AAC). **MOV** for ProRes masters. **MKV** only for internal use.
- Set a sensible filename: `surah-18_ayah-1-10_alafasy_9x16_1080p.mp4`.
- Embed title and description metadata where the container supports it; do not embed personal data.
- Strip location metadata from any source stills or clips.
- Keep the production record as a sibling file, not only in metadata.

## 9. Reference commands

These are illustrative, not mandatory; any tool may be used.

**Delivery encode from a master:**
```bash
ffmpeg -i master.mov \
  -c:v libx264 -profile:v high -level 4.2 -pix_fmt yuv420p \
  -crf 19 -maxrate 16M -bufsize 32M -g 60 -movflags +faststart \
  -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv \
  -c:a aac -b:a 256k -ar 48000 \
  out_1080x1920.mp4
```

**Loudness normalization to −14 LUFS with a −1 dBTP ceiling:**
```bash
ffmpeg -i in.wav -af loudnorm=I=-14:TP=-1.0:LRA=11:print_format=summary -ar 48000 out.wav
```
(Run it twice: once to measure, once with the measured values, for accurate single-pass results.)

**Measure what you shipped:**
```bash
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,bit_rate,pix_fmt,sample_rate,channels -of default=noprint_wrappers=1 out.mp4
ffmpeg -i out.mp4 -af ebur128=peak=true -f null -
```

**Extract frames for inspection:**
```bash
ffmpeg -i out.mp4 -vf "select='eq(n\,0)+eq(n\,150)+eq(n\,300)'" -vsync 0 frame_%03d.png
```

## 10. Verification of the exported file

Never trust the timeline. Check the file you will upload:

```text
[ ] ffprobe output matches the intended spec (resolution, fps, codec, pix_fmt, bitrate)
[ ] Colour tags present and correct
[ ] faststart present on MP4
[ ] Duration matches the timeline (no truncation)
[ ] First and last frames correct; nothing essential in the first/last 300 ms
[ ] A/V sync verified at start, middle, end (<= 50 ms)
[ ] Loudness and true peak measured and recorded
[ ] Frames extracted and Arabic inspected at 100% and 200%
[ ] Text region contrast measured on the ENCODED file, not the master
[ ] No banding, blocking, or diacritic smear in the encoded file
[ ] File plays on at least one other player/device, if possible
```

If you cannot play back or inspect the exported file in this session, the report MUST say so and list exactly what the user must check.

## 11. Common export failures

| Symptom | Cause | Fix |
| --- | --- | --- |
| Arabic soft in the export, sharp in the editor | Text layer scaled, or rendered at the wrong resolution | Re-render text at delivery resolution |
| Diacritics smeared after upload | Bitrate too low, text too small, busy background | Raise bitrate and size; simplify behind text |
| Banding in the sky | 8-bit gradient, low bitrate | 10-bit grade, grain, higher bitrate |
| Colours shift after upload | Untagged colour space | Add explicit colour tags |
| Audio out of sync in the file but not the timeline | VFR source or sample-rate mismatch | Conform, re-export, re-verify |
| Video does not stream until fully loaded | Missing faststart | Add `-movflags +faststart` |
| Platform rejects the file | Wrong pix_fmt, odd dimensions, unsupported profile | yuv420p, even dimensions, H.264 High |
| Last word cut off | Timeline out-point too tight, or platform trim | Extend tail by 300–500 ms |
| Huge file, no quality gain | 60 fps or 4K upscale with no source support | Match the source |
