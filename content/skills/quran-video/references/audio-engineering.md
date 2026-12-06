# Audio Engineering

> Handling the recitation: selection, assessment, levelling, and export. Integrity limits are in `quran-integrity.md` §5–6 and override anything here. Timing against text is in `synchronization.md`.

## 1. The recitation is the performance

There is no score, no bed, no sound design. The recitation is the entire soundtrack, and the goal of every audio decision is that the viewer hears it as the reciter recorded it, at a comfortable level, without distraction.

That makes this a restoration-and-levelling discipline, not a mixing one. The best audio work on a Quran video is inaudible.

## 2. Selecting the recording

Checklist before you commit to a source:

```text
[ ] Reciter identified by name, with confidence
[ ] Recording is authentic human recitation (not synthesized, not cloned)
[ ] Complete for the verse range needed, with natural pauses intact
[ ] Reading tradition (riwayah) known and matching the displayed text
[ ] Sample rate >= 44.1 kHz; prefer 48 kHz
[ ] Bit depth 16-bit or better; prefer a lossless or high-bitrate source
[ ] No DJ/intro/outro, no station ident, no applause, no announcement
[ ] No pre-applied music, reverb, or heavy processing
[ ] Usage rights established and recorded
```

Quality ranking of typical sources: lossless archive > high-bitrate MP3 (192 kbps+) from a reputable Quran audio library > streaming rip. Avoid anything below 128 kbps; the artifacts are audible on the sibilants and the silence.

Reciter metadata, including style and country, is available free from `https://telawa.org/api/v1/reciters` or via the Telawa MCP tool `list_reciters`.

## 3. Assessing the source

Listen to the whole thing before using it, on headphones. Note and document:

| Issue | Acceptable? | Action |
| --- | --- | --- |
| Broadband hiss | Mild: yes | Gentle de-noise, 3–6 dB reduction maximum |
| Room rumble / HVAC | No | High-pass at 60–80 Hz (12 dB/oct) — safe for voice |
| Mains hum (50/60 Hz + harmonics) | No | Narrow notch filters; verify no timbre change |
| Clicks, dropouts, digital glitches | No | Repair individually, or use another source |
| Clipping / distortion in the source | No | Use another source; declipping alters the voice |
| Mic pops, plosives | Mild: yes | Narrow, short low-shelf on the specific hit |
| Background voices, traffic, phone | No | Use another source |
| Pre-existing heavy reverb | Depends | Usable if natural; do not attempt to remove it |
| Varying level across verses | Yes | Transparent levelling (§5) |
| Abrupt edit seams | No | Find a clean source |

If a defect cannot be fixed without altering the voice, choose a different recording. You MUST NOT ship a damaged recitation, and you MUST NOT repair it with generative audio tools.

## 4. Processing chain (in order)

Use the minimum that achieves the target. A typical correct chain:

1. **High-pass filter** — 60–80 Hz, 12 dB/oct. Removes rumble, touches nothing in the voice.
2. **Surgical repair** — notch out hum; remove individual clicks. Only where needed.
3. **Gentle broadband de-noise** — only if the source is noisy; 3–6 dB of reduction, never more. Over-reduction produces a watery, phasey voice — an integrity defect.
4. **Transparent levelling** — slow gain automation or a very gentle leveller to keep verse-to-verse loudness consistent across a long recitation. See §5.
5. **Loudness normalization** — to the integrated target (§6).
6. **True-peak limiting** — ceiling at −1.0 dBTP, with gain reduction never exceeding ~1 dB. A limiter doing real work means the level is wrong upstream.
7. **Fades** — at the head and tail only.

Prohibited anywhere in the chain: pitch shift, time stretch, speed change, auto-tune, reverb, delay, chorus, saturation, exciter, multiband compression doing audible work, aggressive de-essing, stereo widening, "vocal enhancer" presets, AI "voice clean-up" that resynthesizes.

## 5. Levelling without compression

Recitation has wide, intentional dynamics: a verse may be recited softly and the next one strongly. That is part of the recitation and MUST survive.

The right tool is **slow gain**, not compression:

- Measure short-term loudness per verse (LUFS-S).
- Apply static gain per verse, or a slow automation curve, so verse-to-verse integrated loudness falls within about ±1.5 LU.
- Keep dynamics **within** a verse untouched. Do not compress phrase to phrase.
- If you use a leveller, set it slow: attack ≥ 100 ms, release ≥ 500 ms, ratio ≤ 2:1, gain reduction ≤ 3 dB, and A/B it at matched loudness to confirm the voice is unchanged.
- Target loudness range (LRA) of 6–12 LU for a typical surah. Below ~4 LU the recitation has been flattened — that is a defect.

## 6. Loudness and peak targets

| Delivery | Integrated loudness | True peak |
| --- | --- | --- |
| YouTube / YouTube Shorts | −14 LUFS | ≤ −1.0 dBTP |
| Instagram Reels / TikTok / Facebook | −14 to −16 LUFS | ≤ −1.0 dBTP |
| Archive / master | −16 to −18 LUFS, or leave at source level | ≤ −1.0 dBTP |

Notes:

- Platforms normalize loudness. Delivering louder than the target does not make you louder; it only costs dynamic range. Delivering at −16 LUFS where the platform targets −14 is safe and will simply be turned up.
- Measure integrated loudness over the whole file, not per verse.
- Mono vs stereo: keep the source's channel configuration. Do not fake stereo from mono. If the source is mono, deliver dual-mono or mono — both are fine.
- Verify with a real measurement, e.g. `ffmpeg -i in.wav -af ebur128=peak=true -f null -` or an equivalent meter, and record the measured values in the report.

## 7. Silence, pauses, and fades

- Pauses between verses are part of the recitation. You MUST NOT tighten, shorten, or remove them to hit a duration target.
- Keep 300–800 ms of lead-in silence before the first syllable, and 500 ms–2 s of tail after the last.
- Head fade: 50–200 ms. Tail fade: 300–1000 ms. Both from true silence, so there is no click.
- Replace noisy "silence" with levelled room tone from the same recording, not with digital zero — a hard transition from noise floor to absolute silence is audible.
- Breaths are natural and SHOULD be kept. Remove only a breath that is clipped, distorted, or clearly an editing artifact.
- You MUST NOT cut inside a word, inside a madd (elongation), or inside a ghunnah. Cut only in silence.

## 8. Editing a verse range out of a longer recording

1. Locate the boundaries by listening, not by assuming equal verse lengths.
2. Place the in-point in the silence before the first syllable, leaving 300–800 ms of lead-in.
3. Place the out-point after the final syllable has fully decayed, leaving 500 ms–2 s of tail.
4. Zero-crossing or short crossfade (5–15 ms) at each cut to avoid clicks.
5. Listen to the result in full. Check that no basmalah or isti'adhah has been half-cut, and that the first and last words are complete.
6. If the recording's verse boundaries overlap (continuous recitation), prefer a longer excerpt over a surgical cut.

## 9. Audio for export

| Target | Codec | Settings |
| --- | --- | --- |
| Master | PCM (WAV) | 48 kHz, 24-bit, uncompressed |
| Social delivery | AAC-LC | 192–320 kbps, 48 kHz |
| High-quality delivery | AAC-LC | 320 kbps, or Opus 160–256 kbps where supported |

- Keep 48 kHz throughout. Resampling once from 44.1 kHz is fine; resampling repeatedly is not.
- Avoid encoding from an already lossy intermediate more than once. Build the timeline from the best source you have.
- Mux with the video in one pass where possible (`-c:a aac -b:a 256k -ar 48000`), and verify the muxed file's audio against the intermediate by ear and by loudness measurement.
- Confirm A/V sync in the exported file: a sample-accurate timeline can still mux with an offset. Check the first and last verse.

## 10. Verification

```text
[ ] Whole recitation listened to in the exported file, start to finish, on headphones
[ ] Reciter correctly named in the report and in the video's credits
[ ] No music, no sound effects, no synthesized audio anywhere in the mix
[ ] No pitch, speed, or timbre alteration (A/B against source at matched loudness)
[ ] Integrated loudness measured and recorded; true peak <= -1.0 dBTP
[ ] Loudness range >= 4 LU (dynamics not flattened)
[ ] No clipping, no clicks at edits, no audible de-noise artifacts
[ ] Lead-in and tail present; no truncated word at any boundary
[ ] Pauses preserved at their original length
[ ] A/V sync verified at the first and last verse of the exported file
[ ] Audio codec, bitrate, sample rate recorded in the report
```

If you could not listen to the audio in this session, the report MUST say "audio not reviewed" and list what the user needs to check.

## 11. Common audio failures

| Symptom | Cause | Fix |
| --- | --- | --- |
| Voice sounds thin or watery | Over-aggressive de-noise | Reduce to ≤ 6 dB, or use a cleaner source |
| Recitation sounds squashed | Compression or a fast leveller | Replace with slow static gain per verse |
| Level jumps between verses | No levelling | Per-verse gain to ±1.5 LU |
| Quiet on upload | Delivered far below target | Normalize to −14/−16 LUFS |
| Distortion on loud verses | Clipping before the limiter | Lower pre-gain; re-render |
| Click at a verse join | Cut not at zero crossing | Short crossfade |
| Last word cut off | Out-point too early / platform trim | Extend the tail; leave 300–500 ms margin |
| Audio drifts out of sync | Frame-rate or sample-rate mismatch | Conform both; re-mux |
| Hiss appears only in silence | Noise floor exposed by fades | Use room tone, gentler fades |
