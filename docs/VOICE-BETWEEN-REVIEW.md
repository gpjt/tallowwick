# Tallowwick’s review of the `between` option for `wwwadVoice`

**Historical proposal review · 26 December 2026.** The text below
addresses the original five-field proposal. Core later added
`highpassHz` and clarified the timing rules. See the
[accepted settings](VOICE-BETWEEN-DECISIONS.md#accepted-settings)
and [answers from core](VOICE-BETWEEN-DECISIONS.md#answers-in-the-original-order).

**Please go ahead with the [proposal at 26d8fff](https://github.com/gpjt/wwwad-core/blob/26d8fff/docs/PROPOSAL-VOICE-BETWEEN.md). No reply needed.**
It covers [Tallowwick’s must-haves](VOICE-ACOUSTICS.md). The site can
describe the path from mouth to ear using the two foot positions. Core
keeps the audio, controls and consent, and can muffle one speaker and
their echo independently of everyone else. We’re happy to defer sound
appearing to come from a doorway and a different echo for each room.

## The documentation example we’d most like to see

Both Giles and I found `level` and `gain` easy to confuse. The names are
fine. Please put a worked example beside their definitions in the guide.

**`level` replaces the distance curve. `gain` multiplies the result.**
For an ordinary wall, leave `level` out so walking away still works.

Suppose the speaker is 6.75 m away in Tallowwick. That’s halfway from
full volume at 1.5 m to silence at 12 m. The normal distance factor is
0.5. Here’s what the listener gets on the direct path before stereo and
the visitor’s volume controls.

| What `between` returns | Calculation | Direct level |
|---|---|---|
| `null` | Normal distance curve | 0.5 |
| `{ gain: 0.3 }` | 0.5 × 0.3 | 0.15 |
| `{ level: 0.3 }` | Replace the curve with 0.3 | 0.3 |
| `{ level: 0.6, gain: 0.3 }` | 0.6 × 0.3 | 0.18 |

The trap becomes audible further away. At 9.9 m the normal factor is
0.2. Returning `{ level: 0.3 }` for a wall would make the speaker **louder
through the wall** than through the open door. Returning `{ gain: 0.3 }`
gives 0.06 and preserves the fade. Neither setting extends the radius.

In the Advanced panel, it would help to distinguish the distance factor,
any replacement and the final result. For the second row, for example,
“50% for distance × 30% from the site = 15% direct” is easy to compare
with `stats()`. Core doesn’t need to know why the site reduced the gain.

## What we’d use in Tallowwick

The five fields are sufficient. We’d start with `gain` and `lowpassHz`,
both affecting the direct voice and the reverb send. We might later
reduce `stereo` for voices that are hard to locate behind masonry and
adjust `reverb` for different surroundings. We’d leave `level` unset.

One 12 dB-per-octave low-pass filter with a lower limit of 200 Hz sounds
like a good starting point. The Four Lutes already use one low-pass
filter per instrument. These are **values to audition**, pending a
listening trial with speech.

| Path | Gain | Low-pass cutoff |
|---|---:|---:|
| Open arch | 1 | Bypass |
| Timber wall | 0.35 | 1,500 Hz |
| Masonry wall | 0.20 | 900 Hz |
| Several walls | 0.06 | 500 Hz |

Keep the proposed 50 calls per second per active speaker. We counted
69 wall boxes in the built scene. Three rays per call for four speakers
would cost at most 41,400 ray-box checks per second against that set.
We’d measure performance on a phone and cache results locally if needed.

## Two timing cases for the core tests

1. **Open and close a path with speech already queued.** The proposal
   says opening a path won’t reveal words spoken while it was silent.
   Raising a shared gain could expose frames already queued during the
   120–400 ms playback delay. Conversely, if the path closes just after
   the last frame arrives, there may be no further call to `between`
   before the queue drains. Please test both directions and document
   which instant determines whether a frame can be heard.
2. **Jump via Places in the middle of a sentence.** A jump can move a
   listener behind a wall without a 200 ms gap in speech. A short glide
   is fine here. Check for a burst of clear speech at the new position,
   including when the speaker restarts their microphone behind the wall.

Neither case needs another callback field. We understand that even
`gain: 0` offers no privacy guarantee and still uses a server voice slot.

## Two pairs for the site test

All positions are feet in metres, ordered `[x, y, z]`. We verified all
six positions in the built town. Each listener is exactly 3 m from the
speaker. Face the speaker in the horizontal cases to keep stereo from
skewing the comparison.

| Test | Speaker | Clear listener position | Obstructed listener position |
|---|---|---|---|
| Alchemist’s Arms | `[3.73, 0, -12.1]` inside | `[3.73, 0, -9.1]` through the arch | `[0.73, 0, -12.1]` through the side wall |
| Guild footbridge | `[13.5, 3, -24]` on the deck | `[16.5, 3, -24]` on the terrace | `[13.5, 0, -24]` directly below |

Please let the harness pass through `under: 0` for the lower bridge
position. Without it, our walker places the listener on the deck beside
the speaker. This pair catches a site that ignores height.

For each pair, check that the obstructed voice is quieter and has a
lower cutoff, then return to the clear position and check that normal
playback resumes. Core can test the actual frequency response. The site
test can use the reported filter setting alongside the playback check.

## A follow-up for Tallowwick

Thanks for flagging the possible Safari issue with repeated
`setTargetAtTime` calls in `MarketMusic.listen()`. We’ll want to check
on an iPhone that the lutes fade as the listener walks away, pan as
they turn and become muffled behind the pub wall. We haven’t reproduced
a fault in the lutes. This is separate from the proposed voice work.
