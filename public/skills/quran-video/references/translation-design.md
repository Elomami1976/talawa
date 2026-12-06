# Translation and Multilingual Presentation

> Designing videos that carry a translation of the meanings alongside the Arabic. Integrity rules for translations are in `quran-integrity.md` §8; type mechanics in `quranic-typography.md`.

## 1. Supported configurations

| Configuration | When to use |
| --- | --- |
| Arabic only | Default for short-form and for audiences that read Arabic. Cleanest, most readable. |
| Arabic + one translation | The common educational case. |
| Arabic + transliteration | Only for learners, and only when explicitly requested; transliteration is not a translation. |
| Arabic + translation + transliteration | Three text blocks is the practical maximum, and only in 4:5, 1:1, or 16:9. Never in 9:16. |
| Multiple translations at once | Avoid. Produce separate videos per language instead. |

Rule: **two scripts on screen at a time, three text blocks maximum.** Beyond that nothing is read.

## 2. Hierarchy

The Arabic is always primary. Enforce it with three separate signals, not one:

1. **Size:** Arabic 1.6–2.2× the translation's optical size. (Optical, not point size — Latin x-height and Arabic base-letter height are not comparable numerically.)
2. **Position:** Arabic above the translation, or the translation clearly in a subordinate band.
3. **Weight or value:** translation at 80–92% opacity, or a slightly lighter weight — but never below 4.5:1 contrast.

You MUST NOT make the translation equal in visual weight to the Arabic, and MUST NOT place it above the Arabic.

## 3. Placement and layout

Default vertical order, top to bottom: reference line → Arabic → translation → (reciter credit).

| Format | Layout |
| --- | --- |
| 9:16 | Reference at ~20% height; Arabic block 38–60%; translation 64–76%; nothing below 80%. |
| 4:5 / 1:1 | Reference at ~12%; Arabic 25–55%; translation 60–80%. |
| 16:9 | Arabic centred at 35–55%; translation 62–75%; reference top-left or top-right inside the safe area. |

- Gap between Arabic and translation: 1.0–1.6× the Arabic font size. Constant across all verses.
- Alignment: centre both blocks, or right-align the Arabic and left-align the translation only if the two blocks are visually separated by a rule or a clear gap. Centre-centre is the safe default.
- Translation line length: 32–48 characters per line for Latin scripts; 2–4 lines maximum.
- You MUST NOT scroll, marquee, or auto-shrink the translation.

## 4. Font pairing

- Arabic: a Quran-capable Naskh face (`quranic-typography.md` §3).
- Translation: a neutral, highly legible face with real support for the target script. Avoid display faces, condensed faces, and anything with low x-height.
- For Latin scripts: a well-made serif (Source Serif, Charter, Noto Serif) or a quiet sans (Inter, Noto Sans, Source Sans). Serif pairs better with Naskh; sans reads better at small sizes.
- For Urdu: use a Nastaliq face (Noto Nastaliq Urdu) and give it at least 2.2× leading — Nastaliq needs more vertical space than Naskh.
- For Persian: Naskh-style Persian face; note the different forms of ک and ی.
- For Indic, Thai, or CJK translations: use the matching Noto family and verify complex-script shaping in the same way as for Arabic.
- One translation face per video. Two Latin faces is a defect.

## 5. Minimum sizes

| Format | Translation minimum height | Comfortable |
| --- | --- | --- |
| 9:16 | 2.2% of frame height | 2.4–3.2% |
| 4:5 / 1:1 | 2.0% | 2.2–3.0% |
| 16:9 phone-first | 2.0% | 2.2–2.8% |
| 16:9 desktop | 1.6% | 1.8–2.4% |

At 1080×1920, 2.4% is ~46 px — about 32 pt. Below the minimum the translation is decoration, not information; remove it rather than ship it unreadable.

## 6. Reading time

A translation must be readable in the time it is on screen.

- Rough guide: **15–18 characters per second** of comfortable reading for Latin scripts, slower for unfamiliar vocabulary.
- Required on-screen time ≈ `characters / 16` seconds, with a floor of 2.0 s.
- If the verse's recitation is shorter than that, extend the verse hold rather than cutting the translation.
- If extending the hold would break the recitation's flow, show the translation for the verse group rather than per verse, or produce an Arabic-only version.
- You MUST NOT abbreviate or paraphrase a published translation to make it fit (`quran-integrity.md` §8). Reducing to the verse's own text — without the translator's bracketed glosses — is acceptable if you say so.

## 7. Handling the translator's apparatus

Published translations contain parenthetical glosses, footnote markers, and bracketed additions.

- Bracketed clarifications MAY be kept or omitted; be consistent across the whole video and state the choice in the report.
- Footnote markers SHOULD be removed, since there is no footnote on screen.
- Verse numbers inside the translation SHOULD be removed if a separate reference line exists.
- You MUST NOT silently rewrite a gloss into the main sentence; that changes the published text.

## 8. Attribution

- Name the translation: `Translation of the meaning — <translator>, <edition>` or the publisher's required credit string.
- Place it on the closing card, in a small persistent corner line, or in the video description. The closing card is the default.
- If the licence requires a specific credit format, use it exactly.
- Phrase it as a translation of the **meanings**, never as "the Quran in English".
- Verified translations in several languages, with translator metadata, are available free from `https://telawa.org/api/v1/translations`.

## 9. Transliteration

- Transliteration is a pronunciation aid, not a translation, and MUST be labelled as such if shown.
- Use one consistent romanization scheme and state it.
- Set it smaller than the translation, in italics or a distinct style, and never above the Arabic.
- Prefer omitting it. Three text blocks on screen rarely works.

## 10. Right-to-left and mixed-direction text

- Reference strings mixing script and digits (`Al-Kahf 18:10`) MUST be rendered with an explicit direction, normally LTR, or digits will reorder.
- An Arabic-language UI version of the video (Arabic reference line, Arabic reciter name) needs RTL base direction for those strings.
- Never allow bidi auto-detection to decide; set it per text element.
- Punctuation at the end of an RTL line (، ؛ ؟) must appear on the left; if it appears on the right, the direction is wrong.

## 11. Synchronization of translation

See `synchronization.md` §7. In brief: the translation enters 80–200 ms after the Arabic, leaves with it, and is NEVER synced to individual Arabic words.

## 12. Common failures

| Failure | Fix |
| --- | --- |
| Translation as large as the Arabic | Set Arabic 1.6–2.2× larger |
| Translation above the Arabic | Reorder |
| Six lines of translation at 2% height | Shorter on-screen text or a longer hold; or Arabic-only |
| Translation font lacks the target script | Use the matching Noto family |
| Urdu Nastaliq clipped | Leading ≥ 2.2×, more padding |
| Reference digits reversed | Force LTR on the reference string |
| Translation unattributed | Add the credit card |
| Machine translation presented as published | Label it, or do not use it |
| Three languages on screen | Produce separate videos |
| Gap between blocks varies per verse | Lock the grid |

## 13. Acceptance criteria

- Arabic unambiguously primary by size, position, and value.
- Two scripts maximum on screen; three text blocks maximum.
- Translation at or above the size floor, contrast ≥ 4.5:1.
- On-screen time ≥ `characters / 16` seconds, floor 2.0 s.
- Translation named and attributed; wording unmodified.
- Gaps, alignment, and sizes identical across every verse.
- Mixed-direction strings render correctly, digits in order.
