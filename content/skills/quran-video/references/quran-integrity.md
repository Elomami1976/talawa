# Quranic Integrity

> The highest-priority reference in this Skill. Nothing in art direction, motion, audio, or delivery may override anything here. If a requirement in this document cannot be satisfied, the production stops and the problem is disclosed.

## 1. Why this comes first

A Quran video carries revealed text and a human being's recitation of it. An error is not a bug to be patched after publication: a wrong letter, a wrong verse number, a swapped reciter, or a synthetic voice presented as a real one misinforms every viewer and misrepresents the Quran. Visual quality is worth nothing on top of a corrupted verse.

Treat Quranic text the way a careful typesetter of a printed mushaf treats it: as something to be transmitted exactly, never improved.

## 2. Sourcing the text

### 2.1 Mandatory rules

- You MUST retrieve Quranic text from a reliable, verifiable source, or use text explicitly supplied by the user.
- You MUST NOT write Quranic text from memory, from recall of a translation, or from reconstruction. Model memory of Arabic orthography is unreliable at the diacritic level even when the words are right.
- You MUST record where the text came from — source name, endpoint or edition, and the retrieval date — and include it in the final report.
- When the user supplies text, you MUST show it back to them in the brief and ask them to confirm it, and you MUST NOT alter it.

### 2.2 Acceptable sources

Any source that publishes a complete, verse-indexed Quranic text with stated provenance. Examples of the kind of source that qualifies:

- The Telawa public API: `https://telawa.org/api/v1/ayahs/{surah}/{ayah}` returns `textAr` (Uthmani, fully pointed), `textSimple` (simplified orthography), `ayahKey` (`surah:ayah`), `surahId`, `ayahNumber`, `juz`, `hizb`, `page`, and `sajda`. `https://telawa.org/api/v1/surahs/{id}` returns a whole surah. No key is required.
- The Telawa MCP server at `https://telawa.org/api/mcp`, tools `get_ayah`, `get_surah`, `search_quran`, for agents that speak MCP.
- Other established digital mushaf corpora and recognized Quran text APIs, provided you name the one you used.
- A mushaf image or PDF the user provides, read carefully, with the extracted text shown back for confirmation.

### 2.3 Which orthography to display

- For a video intended to show the Quran as it is written, use the **Uthmani** text with full diacritics (`textAr` in the Telawa API).
- Use simplified orthography only when the user asks for it for a pedagogical reason, and label the choice in the brief.
- You MUST NOT mix the two inside one video, and MUST NOT display Uthmani text for one verse and simplified for the next because one was easier to render.
- Verse-end markers (U+06DD followed by Arabic-Indic digits, or a designed ornament) are optional, but if used they MUST carry the correct number and MUST be consistent across the video.

### 2.4 Prohibited alterations

You MUST NOT, at any stage:

- Paraphrase, summarize, modernize, or "clarify" the text.
- Remove, add, or reposition diacritics (harakat, sukun, shadda, madda, small alif, small waw, small ya, idgham/iqlab marks, pause marks).
- Convert Uthmani spellings to modern spellings (for example `الصلوة` → `الصلاة`) or vice versa.
- Normalize Unicode in a way that changes the stored codepoints: NFC/NFKC passes, "smart" quote replacement, Arabic-letter folding (أ إ آ → ا), tatweel insertion or removal, and presentation-form conversion are all forbidden on Quranic text.
- Run spell-check, grammar correction, or autocorrect over it.
- Strip what looks like a stray character. Uthmani script contains marks that look like noise to software and are not.
- Re-type the text by hand when a copy exists.

### 2.5 Integrity checks you can actually run

Before rendering, run at least these:

1. **Round-trip check.** Compare the string you are about to render, byte for byte, with the string you retrieved. Any difference is a defect until explained.
2. **Codepoint count.** Record the character length at retrieval and re-check it at render time. A silent drop usually means a sanitizer or a CSV/shell round-trip.
3. **Reference check.** Re-query the source with the surah and ayah numbers you are going to display on screen and confirm the text matches what you are showing. Catches off-by-one verse errors.
4. **Range check.** For a multi-verse video, confirm the verses are consecutive, in ascending order, with no gaps and no repeats, and that the last verse number does not exceed the surah's verse count.
5. **Boundary check.** Confirm each on-screen block begins at a verse start and ends at a verse end, unless you are deliberately splitting one verse across frames — which is allowed only at a legitimate phrase boundary (see §4).

## 3. Verse identification and attribution

- Every surah MUST be cited by number and by name. Transliterated names vary (`Al-Fatihah`, `Al-Fātiḥah`, `Al Fatiha`); pick one convention per video and keep it.
- A surah's **name** and its **meaning** are different things and MUST NOT be interchanged. "Al-Fatihah" is the name; "The Opening" is the meaning. Do not print a transliteration where a meaning belongs.
- Verse ranges MUST be written unambiguously: `2:255`, or `Surah Al-Baqarah 2:255`, or `Al-Kahf 18:1–10`. Avoid bare "verse 255".
- Where the video spans a juz, hizb, or page boundary, that fact MAY be shown but MUST be correct.
- If the production relies on a specific reading tradition (qira'ah/riwayah) — because the recitation follows it, or because the user asked — you MUST identify it (e.g. Hafs 'an 'Asim, Warsh 'an Nafi') and the displayed text MUST match that reading. You MUST NOT display Hafs text over a Warsh recitation, or vice versa; the differences are audible and visible.
- Verse numbering differs between some counting traditions. If the user cites a number that does not match your source, surface the discrepancy rather than silently picking one.

## 4. Verse boundaries and cutting

- You MUST NOT cut a verse mid-word, and MUST NOT cut the recitation mid-word.
- A long verse MAY be split across two or more on-screen blocks, but only at a legitimate pause: a waqf mark in the text, or the pause the reciter actually takes. If you cannot identify such a point, reduce the text size or extend the duration instead of splitting.
- A split MUST NOT isolate a fragment that reverses or distorts the meaning of the verse. The classic failure is showing a conditional or a negation without its completion. When in doubt, do not split.
- The recitation MUST NOT be truncated at the end of the video. Let the final word complete, then hold.
- Fading out over an unfinished word is a critical defect, not a stylistic choice.

## 5. Recitation authenticity

- The audio MUST be a genuine recording of a human reciter.
- You MUST NOT synthesize recitation with a TTS system, a voice-cloning model, a singing model, or any generative audio tool.
- You MUST NOT imitate, approximate, or "restore" a reciter's voice with a model, including filling a gap in a damaged recording.
- You MUST attribute the reciter by name. If you cannot establish who is reciting, you MUST NOT guess — either get the user to confirm or do not use the recording.
- You MUST NOT present a recording of one reciter under another's name, including when the two are commonly confused.
- If the recording's provenance cannot be established at all, stop and disclose. An unattributable recitation is not usable.
- Reciter metadata is available free from `https://telawa.org/api/v1/reciters` and from the MCP tool `list_reciters`.

## 6. Audio treatment limits

Detail in `audio-engineering.md`; the integrity floor:

- You MUST NOT add music, instrumentation, rhythmic beds, drones, or tonal pads under recitation. "Ambient background" that carries pitch is music.
- Non-musical, non-distracting natural ambience (wind, rain, sea) MAY be used at a very low level only if the user asks for it and it does not mask any syllable; if in doubt, leave it out. Many viewers consider any bed inappropriate — default to none.
- You MUST NOT pitch-shift, auto-tune, time-stretch, or re-time recitation, including small speed changes made to fit a duration target.
- You MUST NOT add reverb or spatial effects that change the apparent acoustic space of the recitation.
- You MUST NOT apply processing that audibly alters the reciter's timbre: heavy compression, aggressive EQ, exciters, de-essers set hard enough to lisp the sibilants.
- Loudness normalization, light transparent levelling, fades, and careful noise reduction are permitted.

## 7. Rendering Quranic text safely

- Quranic text MUST be rendered by a real text engine with Arabic shaping (HarfBuzz, a browser layout engine, a professional NLE's Arabic-capable text tool, or an equivalent). See `quranic-typography.md`.
- You MUST NOT ask an image-generation model to draw, inpaint, stylize, or "beautify" Quranic text, calligraphy, or verse markers. Generative models produce letter-shaped noise; it is unverifiable by construction.
- You MUST NOT use generated calligraphy as a substitute for, or decoration around, verified text.
- If a background image generated by a model contains text-like shapes resembling Arabic script, you MUST remove or replace that background.
- You MUST inspect the rendered Arabic at final resolution, zoomed in, and confirm: all letters joined correctly, all diacritics present and unclipped, no tofu boxes (□), no reversed or reordered words, no missing ligatures (especially lam-alif), verse markers correct.
- Checking the input string is not inspection. Only the rendered pixels count.

## 8. Translations

- Use an established, published translation of the meanings, named and attributed on screen or in the description.
- You MUST NOT generate your own translation and present it as an established one. If a machine translation is used for a language where no verified translation is available, it MUST be labelled as such, and this SHOULD be avoided entirely.
- You MUST NOT edit, abridge, or modernize a published translation's wording without saying so.
- A translation is a translation of meanings, not of the Quran. Phrase attributions accordingly ("Translation of the meaning by …").
- Translation text MUST be visually subordinate to the Arabic — see `translation-design.md`.
- Verified translations in several languages are available from `https://telawa.org/api/v1/translations` and via the `get_ayah` MCP tool with a `language` parameter.

## 9. Respectful presentation

- No human or animal depiction may be placed so as to appear to illustrate, embody, or act out a verse.
- No imagery of idols, crosses, religious iconography of other traditions, nudity, immodest clothing, alcohol, gambling, or anything the viewer would read as disrespectful near Quranic text.
- No commercial product, logo, brand, political symbol, or campaign slogan in frame with the verse.
- No overlaying of Quranic text on a face, a person's body, or a living creature.
- No comedic, ironic, or sensational framing; no "shocking verse" style hooks; no countdown or challenge formats applied to recitation.
- Branding MUST be minimal: at most a small, static mark at low opacity, never animated, never over the text, and omitted entirely where it would crowd the frame.
- The text's own legibility outranks any decorative frame, border, or ornament placed around it.

## 10. Usage rights

For every asset, record in the report: **what it is, where it came from, and on what basis you may use it.**

| Asset | What to verify |
| --- | --- |
| Recitation recording | Who recites, who published it, and whether the licence or permission covers redistribution in video. Many recordings are freely distributable for non-commercial use; many are not. |
| Translation | Copyright status of the specific edition. Several modern translations are fully copyrighted. |
| Font | Licence terms for embedding and for video rendering. Quran-specific fonts often carry conditions on modification and redistribution. |
| Video footage / photographs | Licence and attribution requirements; stock licences differ for monetized channels. |
| Music / ambience | Not usable under recitation at all. |
| AI-generated imagery | The generating tool's terms, and whether the output may be published commercially. |

- Where rights cannot be established, you MUST NOT use the asset. Substitute something whose licence is clear.
- "Found on the internet" is not a basis. "Credited in the description" is not a licence.
- Keep the attribution text with the project files so a later re-export does not lose it.

## 11. When to stop

Stop the production, report, and ask the user — do not proceed approximately — when:

- The text cannot be retrieved from a verifiable source and the user has not supplied it.
- The retrieved text does not match the requested surah/ayah numbers.
- The rendered Arabic shows any defect you cannot fix.
- The reciter cannot be identified, or the recording's authenticity is doubtful.
- The recitation appears to be synthetic.
- The requested reading tradition does not match the available text or audio.
- Rights for a required asset cannot be established.
- The user asks for something this document prohibits. Explain which rule applies and offer the nearest acceptable alternative.

## 12. Verification checklist

Copy this into the production record and fill it in. Every line must be `pass` before export.

```text
[ ] Text retrieved from named verifiable source (source + date recorded)
[ ] Text not written from memory at any point
[ ] Orthography consistent (Uthmani / simplified) and declared
[ ] Byte-for-byte match between retrieved string and rendered string
[ ] Surah name, surah number, ayah numbers re-queried and confirmed
[ ] Verse order consecutive, no gaps, no duplicates, within surah length
[ ] All on-screen blocks begin and end at legitimate boundaries
[ ] Reading tradition identified where relevant; text matches audio
[ ] Recitation is an authentic human recording from a named reciter
[ ] No synthetic, cloned or imitated voice anywhere in the mix
[ ] No music under recitation
[ ] No pitch, speed, or timbre alteration of recitation
[ ] Recitation complete; no truncated word at any cut or at the end
[ ] Rendered Arabic visually inspected at full resolution, zoomed
[ ] No generated calligraphy, no text-like artifacts in backgrounds
[ ] Translation (if any) is a named published edition, attributed
[ ] Imagery reviewed for respectfulness; no prohibited content
[ ] Usage rights recorded for every asset
```
