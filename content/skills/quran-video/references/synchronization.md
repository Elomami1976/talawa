# Audio and Text Synchronization

> Making what is on screen match what is heard. Never fabricate a timestamp. Audio handling is in `audio-engineering.md`; motion in `motion-design.md`.

## 1. Levels of synchronization

| Level | What it means | Requirement |
| --- | --- | --- |
| **Verse level** | Each verse appears before its recitation starts and leaves after it ends | The baseline. Always acceptable. |
| **Phrase level** | A long verse is shown in blocks, each timed to the reciter's pauses | Requires pause timings, obtainable by listening |
| **Word level** | Individual words are highlighted as they are recited | Requires verified per-word timings |

Choose the highest level you can support **with real data**. A correct verse-level video is professional. A word-level video built on estimates is a defect, and a serious one, because it teaches the viewer wrong word boundaries.

## 2. Verse-level synchronization

Rules:

- The verse MUST be fully visible and settled no later than 150 ms after its first syllable, and SHOULD appear 150–400 ms before it.
- The verse MUST remain fully visible until its last syllable has finished, plus a hold of ≥ 300 ms (500–800 ms preferred).
- No verse may be on screen while a different verse is being recited. Overlap of adjacent verses during a cross-fade MUST NOT exceed 200 ms.
- Verse boundaries come from the actual audio, not from dividing the duration by the verse count.

How to obtain the boundaries:

1. Open the waveform. Verse boundaries in recitation are almost always clear silences.
2. Mark each boundary at the start of the silence and at the end of it.
3. Verify by playing 1 second across each boundary and confirming the verse change happens in the gap.
4. Record the timings in a machine-readable list (see §6) and keep it with the project.

## 3. Word-level synchronization

Permitted only when **all** of these hold:

- You have per-word timing data from a verified source, **or** you produced forced alignment and validated it (§4).
- The timings correspond to **this exact recording**, not to another recording of the same verse by the same or another reciter.
- The rendered text is static and correct, and highlighting changes only colour/opacity (`motion-design.md` §4).

Prohibited:

- Inventing timestamps.
- Interpolating word timings from the verse duration and word count.
- Estimating from syllable or character counts.
- Reusing timings across recordings, reciters, or recitation styles.
- Presenting any of the above as verified.

If per-word data is unavailable or doubtful, use verse level for the entire video. Do not mix levels between verses.

## 4. Automatic alignment

Forced alignment (an aligner matching the known text to the audio) is acceptable as a source of timings, under conditions:

- The output MUST be validated against the actual recording at a minimum of: the first word, the last word, and three evenly-spaced words per verse — or every word for a short single-verse video.
- Validation means watching/listening to the rendered highlight against the audio, not inspecting the alignment file.
- Tolerance: a word highlight MUST be within ±120 ms of the word's onset. Beyond ±200 ms viewers perceive it as wrong.
- Any verse that fails validation drops the whole video to verse level.
- The method MUST be labelled in the report: `automatic alignment (validated at N points)`.
- Aligners trained on conversational speech handle recitation poorly: long madd elongations, ghunnah, qalqalah, and extended pauses all break them. Expect to validate heavily.

## 5. Recitation features that break naive timing

| Feature | What happens | Handling |
| --- | --- | --- |
| **Madd (elongation)** | One vowel held for 2–6× its normal length | The word's duration is long; do not split the highlight across the held vowel |
| **Waqf (pause)** | Silence mid-verse, sometimes long | Use it as a phrase-block boundary; do not treat it as a verse boundary |
| **Ghunnah / idgham** | Letters merge; word boundary is not audible | Do not attempt word-level highlighting across a merged boundary |
| **Qalqalah** | Percussive echo at the end of a word | Onset detectors mis-fire; validate manually |
| **Sakt** | Brief intentional break without breath | Do not fill it or cut it |
| **Repeated phrase** | The same words recited twice (common in teaching recitations) | Timings MUST account for both occurrences; naive alignment collapses them. Verify, or use verse level |
| **Istiʿādhah / basmalah** | Recited before the verses, not part of the verse range | Show it as its own block or show nothing; never label it with a verse number it does not belong to |
| **Tarteel vs hadr speed** | Durations vary by 2–3× between styles | Never reuse timings between recordings |

## 6. Timing data format

Keep timings explicit, in milliseconds, with the source recorded:

```json
{
  "recording": "surah-18-alafasy.mp3",
  "recordingSha256": "<hash>",
  "reciter": "Mishary Rashid Alafasy",
  "timingSource": "forced alignment (validated at 12 points)",
  "unit": "ms",
  "verses": [
    { "ref": "18:1", "start": 820,   "end": 9450,  "textStart": 450, "textEnd": 10100 },
    { "ref": "18:2", "start": 10180, "end": 20310, "textStart": 9880, "textEnd": 20900 }
  ]
}
```

- `start`/`end` are the recitation boundaries; `textStart`/`textEnd` are when the text layer appears and disappears.
- Include the recording hash so a later re-render cannot silently use a different file with the same timings.
- `timingSource` MUST be one of: `verified dataset (<name>)`, `manual from waveform`, `forced alignment (validated at N points)`. Never leave it blank or write `estimated`.

## 7. Translation synchronization

- The translation SHOULD appear and disappear with its verse, entering 80–200 ms after the Arabic.
- You MUST NOT sync translation to individual Arabic words. Word order differs between languages; word-level translation highlighting is misleading by construction.
- For a long translation under a short verse, extend the verse's hold rather than scrolling or shrinking the translation.
- If the translation cannot be read in the time the verse is on screen (rough guide: 15–18 characters per second of reading time for Latin scripts), lengthen the hold or shorten the on-screen translation to the verse's own text only — never both verse and extended commentary.

## 8. Drift and technical sync

- Verify sync in the **exported file**, not the editing timeline. Muxing offsets, variable-frame-rate sources, and sample-rate mismatches all introduce drift that the timeline does not show.
- Check at the first verse, the middle, and the last verse. Drift accumulates.
- Causes of drift: variable frame rate source, 44.1 vs 48 kHz mismatch, 29.97 vs 30 fps confusion, container timestamp issues. Conform everything to one frame rate and one sample rate before assembling.
- Tolerance in the final file: ≤ 50 ms at any point. Beyond ~100 ms the mismatch is perceptible on a verse entrance.

## 9. Verification

```text
[ ] Verse boundaries taken from the actual waveform of THIS recording
[ ] Every verse appears before its first syllable and holds >= 300 ms past its last
[ ] No verse on screen during another verse's recitation (overlap <= 200 ms)
[ ] Sync method recorded honestly in the report
[ ] If word level: timings verified, validated at >= 5 points per verse, within +-120 ms
[ ] No interpolated, estimated, or borrowed timestamps anywhere
[ ] Repeated phrases, madd, and pauses handled correctly
[ ] Translation timed to the verse, not to words
[ ] Exported file checked for drift at start, middle, and end (<= 50 ms)
[ ] Recording hash stored with the timing data
```

## 10. Common synchronization failures

| Symptom | Cause | Fix |
| --- | --- | --- |
| Text appears a beat late everywhere | Timings measured from a trimmed file | Re-measure against the final audio |
| Highlight drifts later through a verse | Alignment ignored a madd | Validate and correct, or drop to verse level |
| Verse leaves while still being recited | Hold too short, or boundary at the wrong silence | Extend hold; re-mark the boundary |
| Sync fine at the start, wrong at the end | Frame-rate or sample-rate drift | Conform sources; re-export; re-check |
| Highlight jumps two words at once | Merged boundary (idgham) | Do not highlight across it |
| Translation changes mid-verse | Translation keyed to words | Key it to the verse |
| Timings right in preview, wrong in export | Timeline vs muxed offset | Always verify the exported file |
