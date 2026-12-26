# Animation principles

Source: motion catalogue D of `reference-analysis/protocol-A-K.md`, numbers in `catalog.json`. Durations and eases are [E] (+-30-50 %) except where marked.

1. **Everything decelerates.** Entrances use ease-out power 3-4 (`out3`, `out4`): fast start, slow settle. The only measured ease: V2 first element, width 451 -> 923 -> 1031 -> 1088 -> 1130 -> 1157 -> 1175 -> 1186 px in 8 frames [M]. Linear is for background drift and scramble cycling only.
2. **Durations**: entrances 0.25-0.6 s; pull-outs 0.3-0.6 s; press feedback 3 frames; scramble 2-4 frames per character; typewriter 0.05 s per character; tilt/grow 1.5-2.2 s; end-card blur 1.2-1.8 s.
3. **One hero per beat.** A new motion event about every 0.8 s (refs: 1.13-1.3 events/s). Longest tolerated quiet stretch 3.6 s (CTA / push-in hold).
4. **Builds accelerate.** A sequence of similar elements shortens its stagger from 0.4 s to 0.1 s (V3 cards). Never a constant metronome of equal delays.
5. **Exits are cuts.** Elements leave by cut, not by fade; inside a shot an element may exit up with blur (engine `until`), at most 0.22 s.
6. **Every UI action is visible**: cursor path (bezier, inOut3, 0.5-1.0 s), click = scale 0.9 -> 1 for 3 frames + ripple, then a state change (colour/label). Sound follows (`ui_click`).
7. **Substitution is a motion event**: swapping a word/glyph for an icon counts as one (icon pops 0.5 -> 1 with a spring, 0.25-0.4 s).
8. **Match the cut to the motion**: end the outgoing shot when its last animation settles; start the incoming shot moving within 3 frames.
9. **Determinism**: render(t) is a pure function of t. No timers, no `Math.random` (use a hash of index and frame), no CSS animations; measure text at runtime. This is what makes frame-exact checking possible.
10. **Budget**: at 1080x1920 the HTML engine renders ~12 s of 30 fps in ~11 s with 3 workers; keep blur radii and filter counts low on full-frame layers (one SVG filter per frame).

## Reference table (catalog ids)
| id | one line | dur | ease |
|---|---|---|---|
| pullout | huge blurred -> rest size | 0.3-0.6 s | out4 |
| iconhead | word/glyph -> icon, cursor click | 0.25-0.4 s | out3 |
| scramble | glyph cycling type-on | 0.08-0.12 s/char | linear |
| typecam | typewriter + caret-follow camera | 0.04-0.06 s/char | linear |
| build | cards assemble, stagger 0.4 -> 0.1 | 0.35-0.5 s each | out3 |
| tilt | 3D panel grows, rows reveal | 1.5-2.2 s | inOut3 |
| ncursor | named cursor, bezier, click | 0.5-1.0 s | inOut3 |
| blurwall | tile wall blurs behind logo | 1.2-1.8 s | out3 |
| orb | blurred orb -> dot | 1.2-1.6 s | out3 |
| push | virtual camera push | whole shot | inOut3 |
| captionrise | flow language (V4) only: word rises 18 px at 1080 wide, faint to full | 0.2-0.27 s per word | out4 |
| countfill | flow language (V4) only: counters, bars and rings fill together | 0.7-1.5 s | out3 |

Tuning loop: change one number, re-render the 12 frames around the event (`render.js ... shot`), compare with the reference filmstrip; document the final number in the storyboard `notes` with the tag [E].
