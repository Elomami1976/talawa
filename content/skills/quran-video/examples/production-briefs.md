# Production Briefs

> The brief is the contract for a production. It is written before any asset is made, it is what a batch is reproduced from, and it is what the QA report is checked against. Three worked examples follow the template.

## The template

```text
=================================================================
QURAN VIDEO PRODUCTION BRIEF
Skill version: Telawa Universal Quran Video Skill 1.0.0
Date: <date>                       Producer: <model/agent + environment>
=================================================================

1. CAPABILITY STATEMENT
   Can execute commands:        yes / no
   Can retrieve URLs / APIs:    yes / no
   Can read provided files:     yes / no
   Can generate media:          yes / no
   Can render video:            yes / no
   Can inspect rendered output: yes / no
   Deliverable type:            rendered files / assets + plan / brief + code / plan only

2. CONTENT
   Surah:            <name> (<number>)
   Verses:           <range>
   Orthography:      Uthmani / simplified
   Text source:      <source name + endpoint/edition>   retrieved <date>
   Integrity checks: round-trip / codepoint count / reference re-query / range / boundary
   Reading tradition: <riwayah, if relevant>

3. RECITATION
   Reciter:          <full name>
   Recording source: <source>            Rights basis: <licence/permission>
   Format:           <sample rate, bit depth/bitrate, duration>
   Condition notes:  <noise, hum, edits, level variation>

4. TRANSLATION
   Included:         yes / no
   Edition:          <translator, edition>   Rights basis: <licence>
   Apparatus:        brackets kept / omitted; footnote markers removed
   Credit string:    <exact required wording>

5. CREATIVE DIRECTION
   Governing sentence: <one sentence>
   Style:              <from visual-styles.md or described>
   Palette:            <2-3 hues>
   Text colour:        <hex>        measured contrast: <ratio>
   Light:              <source, direction, time of day, quality>
   Background:         <what it is; where the quiet region sits>
   Excluded:           <effects and elements deliberately not used>

6. FORMAT
   Aspect / resolution: <ratio> <W x H>
   Frame rate:          <fps, CFR>
   Duration target:     <mm:ss> (driven by recitation, not trimmed to fit)
   Platform:            <platform>
   Safe insets:         top <%> bottom <%> sides <%>

7. TYPOGRAPHY
   Arabic font:        <name, version>   Licence: <basis>
   Arabic size:        <% of frame height> = <px>
   Line height:        <x font size>
   Measure:            <characters per line>, <lines per block>
   Alignment:          right / centred
   Padding:            <x font size>
   Translation font:   <name>  size <% / px>  opacity <%>
   Block gaps:         Arabic-to-translation <x>, translation-to-reference <x>
   Shaping smoke test: passed / failed on <pipeline>

8. LAYOUT GRID  (fractions of frame height)
   Reference line:     <y>
   Arabic block:       <y top> to <y bottom>
   Translation block:  <y top> to <y bottom>
   Credit / closing:   <y>

9. SYNCHRONIZATION
   Level:              verse / phrase / word
   Timing source:      verified dataset <name> / manual from waveform / forced alignment (validated at N points)
   Recording hash:     <sha256>
   Verse appears:      <ms> before first syllable
   Verse holds:        <ms> after last syllable
   Tolerance checked:  <points, max error ms>

10. MOTION
   Text in:            <type>, <ms>, <easing>, movement <%>
   Text out:           <type>, <ms>
   Background:         <drift type>, <% over shot>, <direction>
   Verse transition:   <type>, <ms>
   Section transition: <type>, <ms>, every <n> verses
   Prohibited check:   no particles / flares / shake / ramps / glyph animation

11. AUDIO
   Chain:              <high-pass, repair, de-noise dB, levelling, normalization, limiting, fades>
   Target loudness:    <LUFS integrated>     Measured: <LUFS>
   True peak target:   <= -1.0 dBTP          Measured: <dBTP>
   Loudness range:     <LU>
   Lead-in / tail:     <ms> / <ms>

12. ASSET REGISTER
   | File | Type | Source | Licence basis | Inspected |
   |------|------|--------|---------------|-----------|
   |      |      |        |               |           |

13. DELIVERABLES
   Master:             <codec, resolution, audio>
   Delivery:           <codec, bitrate, container, faststart>
   Other ratios:       <list, laid out natively>
   Thumbnail:          <spec, crops verified>
   Captions:           <format, timing source>
   Description text:   <surah, verses, reciter, translation, sources>

14. QA PLAN
   Frames to inspect:  <list of timestamps>
   Contrast samples:   <where>
   Sync checkpoints:   <where>
   Checklist sections: A-I from quality-assurance.md
   Known limitations:  <what cannot be checked in this environment>
=================================================================
```

---

## Worked example 1 — Cinematic Short, 9:16, Arabic only

```text
1. CAPABILITY
   Execute yes · retrieve yes · read files yes · generate media yes · render yes · inspect yes
   Deliverable: rendered files

2. CONTENT
   Surah Ash-Sharh (94), verses 5-6. Uthmani.
   Source: Telawa API https://telawa.org/api/v1/surahs/94, retrieved 2026-12-05.
   Checks: round-trip pass · codepoints 54/61 pass · re-query pass · range pass · boundary pass
   Reading tradition: Hafs 'an 'Asim (matches recording)

3. RECITATION
   <Reciter>, murattal. Source <URL>. Rights: <basis>.
   48 kHz / 256 kbps MP3, 00:14. Clean; slight hiss at -62 dBFS, no treatment needed.

4. TRANSLATION  Not included.

5. CREATIVE DIRECTION
   Governing sentence: "Blue-hour sky over a still sea; the verse sits in the empty upper air."
   Style: Cinematic Nature. Palette: indigo, slate, one warm horizon accent.
   Text colour #F5F0E6, measured contrast 11.4:1 (worst of 3 frames).
   Light: post-sunset, soft, horizon glow low-left — diagonally opposite the text.
   Background: open sea, long lens, natural swell. Quiet region = upper 45%.
   Excluded: particles, flares, camera move, music, ornament, logo.

6. FORMAT  9:16, 1080x1920, 24 fps CFR, 00:19 total, YouTube Shorts.
   Safe insets: top 12% · bottom 20% · sides 6%.

7. TYPOGRAPHY
   Amiri Quran 1.0 (OFL). Size 5.2% of height = 100 px. Leading 2.0x = 200 px.
   Measure ~34 chars/line, 2 lines. Centred. Padding 0.75x top, 0.5x elsewhere.
   Shaping smoke test: passed (headless Chromium + embedded @font-face).

8. GRID  reference 0.20 · Arabic 0.40-0.56 · credit 0.72 (closing only)

9. SYNC
   Verse level. Timing source: manual from waveform. Hash <sha256>.
   Appears 300 ms before first syllable; holds 600 ms after last.
   Checked at 3 points, max error 20 ms.

10. MOTION
   Text in: opacity + 1.5% rise, 600 ms, ease-out. Out: opacity, 450 ms.
   Background: natural swell only, no added move.
   Verse transition: cross-fade 500 ms in the pause at 00:07.9.
   Prohibited check: clear.

11. AUDIO
   High-pass 70 Hz; no de-noise; per-verse gain +0.4 dB on v6; loudnorm I=-14 TP=-1.0.
   Measured -14.1 LUFS, -1.1 dBTP, LRA 8.2 LU. Lead-in 500 ms, tail 1200 ms.

12. ASSETS
   | sea-bluehour.mov | video | <source> | <licence> | yes |
   | AmiriQuran.ttf   | font  | <source> | OFL       | n/a |
   | 94-<reciter>.mp3 | audio | <source> | <basis>   | yes |

13. DELIVERABLES
   Master: ProRes 422 HQ 1080x1920 24p, PCM 48/24.
   Delivery: H.264 High yuv420p CRF 19 maxrate 16M, AAC 256k, +faststart, bt709.
   Thumbnail: frame at 00:04, verified in 1:1 and 9:16 crops.
   Description: surah, verses, reciter, text source, footage credit.

14. QA PLAN
   Frames: 00:00.5, 00:02, 00:04, 00:07.9 (transition), 00:12, 00:17, 00:18.5.
   Contrast at 00:02 / 00:09 / 00:16. Sync at 00:01, 00:08, 00:17.
   Sections A-I. Limitations: single display only; no second-device check.
```

---

## Worked example 2 — Bilingual educational, 4:5, text-only model

```text
1. CAPABILITY
   Execute no · retrieve yes · read files yes · generate media no · render no · inspect no
   Deliverable: brief + runnable production code. NOTHING WAS RENDERED OR INSPECTED.

2. CONTENT
   Surah Al-Asr (103), verses 1-3. Uthmani.
   Source: Telawa API /api/v1/surahs/103, retrieved <date>. Checks: all pass.

3. RECITATION
   USER MUST SUPPLY. Requirements: authentic human recitation, named reciter,
   >= 44.1 kHz, no music, rights established, Hafs to match the text.

4. TRANSLATION
   <named published translation>, rights basis <licence>. Brackets kept.
   Credit: "Translation of the meaning — <translator>".

5. CREATIVE DIRECTION
   Governing sentence: "A study page: paper, ink, and nothing else."
   Style: Bilingual Educational. Palette: warm paper #EFE7D6, ink #231F1C.
   Text colour #231F1C on #EFE7D6 = 13.1:1 (computed, not rendered).
   Background: flat paper with fine grain at 8% contrast.
   Excluded: imagery, motion, ornament, colour accents.

6. FORMAT  4:5, 1080x1350, 25 fps CFR. Duration = recitation + 2.4 s.
   Safe insets: top 8% · bottom 12% · sides 6%.

7. TYPOGRAPHY
   Arabic: Scheherazade New (OFL), 4.6% = 62 px, leading 2.2x = 136 px, centred.
   Translation: Source Serif 4, 2.6% = 35 px, leading 1.45x, opacity 88%.
   Gaps: Arabic-to-translation 1.2x Arabic size; translation-to-reference 1.0x.
   Shaping smoke test: USER MUST RUN before producing (procedure supplied).

8. GRID  reference 0.12 · Arabic 0.26-0.50 · translation 0.58-0.76

9. SYNC
   Verse level. Timing source: USER MUST MEASURE from the waveform.
   Procedure supplied. Appears 300 ms early; holds 600 ms.
   Translation on-screen time: v1 118 chars -> 7.4 s; v2 96 -> 6.0 s; v3 142 -> 8.9 s.
   If a verse's recitation is shorter than its translation reading time, extend the hold.

10. MOTION  Opacity only, 500 ms in / 400 ms out. No background motion.
    Verse transition: cross-fade 400 ms in the pause.

11. AUDIO  Target -14 LUFS, TP -1.0 dBTP. USER MUST MEASURE.

12. ASSETS  Fonts named with licences; paper texture to be generated by the user
    (parameters supplied); audio to be supplied by the user.

13. DELIVERABLES  Commands supplied for: text PNG rendering (headless Chromium),
    paper background generation, overlay and timing, encode, and ffprobe verification.

14. QA PLAN
    Checklist sections A-I supplied for the user to run.
    LIMITATIONS: no render, no frame inspection, no audio review, no contrast
    measurement on real pixels, no sync verification. All contrast figures are
    computed from colour values, not measured on a rendered frame.
```

---

## Worked example 3 — Batch of ten Shorts

```text
Locked for all ten items:
   Format 1080x1920 24 fps · safe insets 12/20/6
   Style Abstract Geometry · palette deep green #15302A + muted gold #B08A4A accent
   Text #F5F0E6 · Amiri Quran · 5.0% height · leading 2.0x · centred
   Grid: reference 0.19 · Arabic 0.40-0.58 · credit 0.74
   Motion: in 600 ms opacity, out 450 ms, pattern drift 2% over shot
   Transition: none required (single verse per item)
   Audio: -14 LUFS, TP -1.0, per-verse gain only
   Open: 0.8 s background, then reference, then verse. Close: 2.5 s credit card.
   Export: H.264 High CRF 19 maxrate 16M, AAC 256k, +faststart, bt709

Per item (re-run for each):
   Content verification (source, 5 checks, re-query)
   Background: new pattern crop; contrast measured at 3 frames
   Verse boundaries from this item's audio; hash recorded
   Frame inspection: 5 frames minimum, Arabic at 100% and 200%
   Export verification: ffprobe + encoded-frame inspection
   Per-item QA record with scores

Reference piece: item 1, produced in full and approved before items 2-10.
Escalation rule: the same major defect appearing in 2+ items is treated as critical
for the batch and the locked spec is corrected before continuing.
```

---

## Using the brief as a QA contract

At delivery, place the brief and the QA report side by side. Every number in section 7, 9, 10, 11, and 13 of the brief must be matched by a measured value in the report. Anything unmatched is either an unverified claim or a silent departure from the brief — both are reportable.
