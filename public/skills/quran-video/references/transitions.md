# Transitions

> Moving between verses, between background shots, and in and out of the video. Motion within a shot is in `motion-design.md`.

## 1. Principles

- A transition marks a boundary. In a Quran video the only boundaries worth marking are: verse to verse, section to section, and start/end of the piece.
- Transitions SHOULD be invisible in character: the viewer notices the new verse, not the technique.
- Transitions MUST fall on a **pause in the recitation**, never over a recited syllable.
- One transition vocabulary per video. Two kinds at most: a verse transition and a section transition.

## 2. The vocabulary

| Transition | Duration | Use |
| --- | --- | --- |
| **Text cross-fade, background continuous** | 300–700 ms | Default verse-to-verse. The background keeps running; only the text changes. |
| **Text out → gap → text in** | 200–400 ms out, 100–400 ms gap, 400–600 ms in | When verses are far apart in the recitation, or for a slower, more spacious feel. |
| **Background cross-dissolve** | 600–1200 ms | Section changes, every 4–8 verses. Text fades out first, background dissolves, new text fades in. |
| **Cut on a pause** | instant | Acceptable and clean when the recitation has a clear silence ≥ 500 ms. Both text and background may cut together. |
| **Fade from / to black** | 500–1000 ms | Only at the very start and the very end. |
| **Dip to black mid-video** | 300–600 ms | Only for a major section break in a long-form video; use sparingly. |

Anything not in this table SHOULD NOT be used.

## 3. Timing against the recitation

- Find the pause. The transition's midpoint SHOULD sit inside the silence between verses.
- Minimum silence to work with: ~250 ms. If the recitation runs continuously between verses (common in fast hadr recitation), use a text cross-fade of 300 ms centred on the verse boundary and keep the background untouched.
- Never start a transition before the final syllable of the outgoing verse has decayed, and never finish it after the first syllable of the incoming verse.
- Hold the outgoing text at least 300 ms past its last syllable before starting the fade.
- Where a verse spans multiple on-screen blocks, the block-to-block change uses the same cross-fade, timed to the reciter's internal pause.

## 4. Background changes

- Change the background on section boundaries, not on every verse. Per-verse background changes make the video feel like a slideshow and force the viewer to re-acquire the text every few seconds.
- During a background dissolve, the text SHOULD be absent or at reduced opacity; two images plus text at once is visual noise and a contrast hazard.
- After a background change, re-verify contrast under the text region — the new shot has different pixels there.
- If two consecutive backgrounds have very different luminance, dissolve longer (900–1200 ms) or dip through a neutral frame.

## 5. Prohibited transitions

- Wipes, slides, pushes, cube/flip/3D transitions.
- Zoom, spin, whip-pan, glitch, RGB split, light leaks, film burn, lens distortion, ink bleed, page turn, shatter, particle dissolve.
- Luma wipes using decorative mattes or ornament shapes.
- Any transition that cuts through glyph shapes.
- Transitions shorter than 250 ms (except a true cut) or longer than 1200 ms mid-video.
- Transitions driven by a sound effect (whoosh, riser, impact). Sound effects are PROHIBITED in Quran videos.
- Transitions timed to a word rather than a pause.
- Different transitions for different verses in the same video.

## 6. Open and close

**Opening:**
```text
0.0 s   black
0.3 s   background fades up (300-800 ms)
0.8 s   surah name + reference fade in (500 ms)
1.8 s   title fades out (400 ms) OR stays as a small persistent reference line
2.0 s   recitation begins; first verse fades in 150-400 ms before its first syllable
```

**Closing:**
```text
t       last syllable ends
t+0.5   final verse holds (0.5-2.0 s)
t+2.0   text fades out (600-1000 ms)
t+3.0   background holds (1-2 s)
t+4.0   credit card fades in: reciter, surah, verse range, translation attribution, source
t+7.0   fade to black (500-1000 ms)
```

Adapt the numbers to the format — a 20-second Short compresses this to ~0.5 s in and ~1.5 s out, and may put the credit as a static corner line rather than a card — but keep the order.

## 7. Platform considerations

- Short-form platforms loop automatically. If the video is intended to loop, the last frame and the first frame SHOULD be close in luminance and composition, so the loop point is not a jolt. Do not force a seamless loop at the cost of truncating recitation.
- Platforms often cut the first and last fraction of a second during processing. Keep a 300–500 ms margin of nothing-essential at both ends.
- Avoid a fade from black longer than ~500 ms on short-form: viewers scroll away from black.

## 8. Acceptance criteria

- One verse transition type and at most one section transition type in the whole video.
- Every transition sits in a recitation pause; none overlaps a recited syllable.
- All durations inside §2 ranges.
- Outgoing text held ≥ 300 ms after its last syllable.
- Contrast re-verified after every background change.
- No prohibited transition, and no transition sound effect, anywhere.
- Open and close follow §6's order.
