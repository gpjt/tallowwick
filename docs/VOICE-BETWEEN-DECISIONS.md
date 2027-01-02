# Tallowwick voice acoustics

**Complete on 28 December 2026.** Giles accepted the settings in
`ad9b5e8` after a two-browser listening trial on `tallowwick.gpjt.dev`.
That release used core `a740d69`. For current behaviour see the
[wall and deck calculations](../src/84-voice-path.js),
[sound settings](../src/85-sound.js) and [test pairs](../test/site.cjs).
For changes, repeat the [listening trial](#listening-trial).

## Live listening results

- **Pub.** Speech through the arch and through the side wall sounded
  convincing. The voice stays at the speaker's position, which fits
  the impression of hearing someone through the wall. Making it seem
  to come from the doorway remains deferred.
- **Guild footbridge.** The boards muffled speech as intended. Giles
  found the change a little abrupt when walking out from underneath.
  Keep it as it stands. If this becomes distracting, try spreading the
  paths vertically too. The current horizontal offsets can all clear
  the edge together. This is a possible refinement, with no plans to
  simulate sound reflecting off the surrounding buildings.
- **Clock gallery.** The voice readout showed 10% from distance alone at the
  spots tried. Speech was too faint to judge the deck transition by
  ear. The automated checks below distinguish the two paths. Giles
  accepted the existing twelve-metre fade and gallery settings.

## Implementation

Giles approved the [first listening plan](VOICE-BETWEEN-PLAN.md),
including the **four open rooms, guild footbridge, clock gallery, three
rays and 21 test pairs**. The plan holds the geometry, pseudocode, material
table, coordinates and listening checks. Keep it alongside the answers
below. The earlier [requirements](VOICE-ACOUSTICS.md) and
[proposal review](VOICE-BETWEEN-REVIEW.md) explain the intended experience.

Use [package.json](../package.json) for the current core pin and
`node_modules/wwwad-core/docs/VOICE.md` for its contract. The original
voice acoustics release used the revision below.

```text
a740d6930dbdbbee8608a98ab16f47b9f8a2045a358dfc06757cf2524938333e
```

Sources for the historical exchange include
[the guide at that revision](https://github.com/gpjt/wwwad-core/blob/a740d69/docs/VOICE.md#what-lies-between-two-people),
the [site test header](https://github.com/gpjt/wwwad-core/blob/a740d69/test/tools/voice.cjs#L23)
and [the Plain example](https://github.com/gpjt/wwwad-core/blob/a740d69/test/page/plain.js#L63).

### Accepted settings

- Supply `between` in `src/85-sound.js`. Keep the existing foot positions,
  camera-relative stereo, 12 m radius including height, four speaker
  slots, controls, consent and town mix. Core owns playback. No server,
  protocol or place file change is needed for this option.
- Return `null` for a clear path. For one timber crossing use
  gain 0.35 and 1,500 Hz, for stone 0.20 and 900 Hz, and for several
  crossings 0.06 and 500 Hz. Return only `gain` and `lowpassHz`. Both
  affect the voice and its echo send. Leave the distance curve intact.
  Core handles smoothing. The site does no caching.
- Trace at the agreed 1.68 m above both sets of feet, independently
  of the character's camera height. Keep the paths reciprocal. The
  centre ray has double weight, with the others offset 20 cm to each side.
- Keep the lutes, wind, gulls and clock independent.
  Leave other buildings and stair flights for later. Core has deferred
  sound appearing to come through a doorway and a distinct echo for
  each room.
- **Muffling and even silence give no privacy.** Nearby speech still
  reaches the listener's page and uses a server slot. Four speakers
  behind a wall could displace a fifth in view. Keep this explicit in
  future documentation and never imply privacy in the UI or story.

## The exchange with core

Giles gathered site requirements for a shared option, including Vaporum
Base's needs. We reviewed the proposal at `26d8fff` and asked for a
worked gain example and tests of queued speech, jumps and mic restarts.
The [paper plan](VOICE-BETWEEN-PLAN.md) records the twelve questions
raised against core `ee5e0f0`. Core's maintainer replied through Giles
with clarifications and changes at `9dee63a`, including a playback fix
at zero gain and position checks in the site tool. We reread the guide
and accepted the answers. The only remaining comment concerned the
arithmetic in answer 8. The maintainer corrected it at `a740d69`.
The diff from `9dee63a` changes only that number in the guide.

### Answers in the original order

These are the maintainer's explanations and the revised guide's contract.

1. **Speaker limit.** The server uses the place's `voices`, four by
   default. The guide's conflicting fixed maximum was corrected.
2. **Call rate.** Budget for 50–100 calls per second per active speaker.
   Each decoded 20 ms piece prompts a call when queued locally. Packets
   can bunch up. A 20 ms clock skips a voice queried in the last 18 ms.
   Calls continue while the last word waits, even at zero gain. Silence
   here means nothing left to play. Don't infer time or which phase a
   call belongs to from its frequency.
3. **Two moments.** Core copies the numbers at local decode and queue
   time and leaves returned objects alone. At playback, typically
   0.12–0.4 s later, it takes independent minima for gain and low-pass.
   A queued 0.20 at 1,500 Hz and a current 0.35 at 900 Hz give 0.20 at
   900 Hz. Any cutoff wins over bypass. A closure wholly between those
   instants leaves no trace. Distance, `level`, `highpassHz`, `stereo`
   and `reverb` follow the current answer.
4. **Glides and restarts.** A fall begins on detection, including a
   jump mid-sentence. A fall to zero leaves about a tenth after 0.11 s
   and a hundredth after 0.23 s. With a 0.30 s queue and continuous
   speech, a door closing at 1.00 s starts the fade then. Reopening at
   2.00 s lets the voice begin rising at 2.30 s, reaching about 90% at
   2.41 s. Words queued while shut stay suppressed. Existing echo dies
   away. Background tabs can detect changes late.

   If no piece is playing, including before the first starts, core sets
   everything immediately. Restarting a mic while the old speech still
   plays keeps the glide. The fix at `9dee63a` sets all other values
   immediately while gain stays zero, so the correct band and level
   are ready when gain rises.
5. **Caching.** If phone profiling warrants it, reuse a result only
   while both positions and relevant door state agree. A time limit
   alone can miss a jump or the first word behind a wall.
6. **Diagnostics.** `voice.hearing()` includes known voices with sound
   to play in the last half second, including voices at zero gain.
   `voice.stats().speakers` is a list with IDs, settings, seconds queued
   and the last `me` and `them`. `between` is the latest answer from
   either kind of call. Top-level gain and both cutoffs are instantaneous,
   including during glides. Distance, level and side describe the latest
   target. Side includes the site's stereo factor. The tool takes stereo
   and reverb from the latest answer, defaulting to 1. In case 3 at
   6.75 m, the latest gain is 0.35 but the settled effective gain is
   0.20, cutoff 900 Hz and direct level 0.5 × 0.20 = 0.10.
7. **Equal-distance moves.** Give `speakerAt` and `listenerAt` on
   “Swap sides”, every floor-dependent pair and anywhere else distance
   can't distinguish the intended spots. These are expected **feet**
   `[x,y,z]` from the listener's `where` and `me`, within 0.25 m.
   Keep the separate `walk: [x,z]` shots and `under: 0` below the
   bridge. `metres` allows 0.5 m error. Use `distance` among the numbers
   for a tighter check. The tool waits 1.5 s after both stop moving
   and reads through the following 4.5 s.
8. **Assertions.** `'as usual'` requires no answer. An identity object
   fails. It and `'less'` require audible playback. `'nothing'` checks
   site-imposed silence while the voice is still sent. A numeric object
   checks only reported numbers, with ±0.05 absolute tolerance, ±2% for
   filter frequencies and `null` for bypass. An expected `direct: 0.04`
   can therefore pass at zero. We flagged the earlier example of 0.07.
   Check gain and cutoff for faint voices and keep audible comparisons.
   The test disables listener reverb. Core handles timing and filter
   response tests.
9. **Test layout.** The guide's cases illustrate two different places.
   Start from the existing `voice.speaker` and `voice.listener` shots.
   Give an explicit first speaker. Omission thereafter keeps the previous
   speaker position. After six seconds stationary the allowance per
   person is nine times `max_speed` plus 2 m, here 52.4 m. Use the
   server's movement convention, horizontal unless height is counted.
   The town sound check runs before these cases.
10. **Radius.** At exactly 12 m core asks with `distanceLevel: 0`.
    Beyond that it stops asking. The server may briefly keep sending
    a previously heard voice. Check `direct: 0` with distance there
    if needed.
11. **Return values.** `null` and `undefined` are clear answers. A key
    with either value takes its default. NaN is a fault. A high-pass
    above a low-pass is allowed and leaves little audible. Faults can
    restore clear playback and give a console warning.
12. **Level and mix.** The voice readout distinguishes a replacement `level`
    from distance. A constant replacement removes the fade. Gain still
    multiplies the result. The upper bound applies per voice. Several
    loud voices together can distort. The JSON export still covers the
    shared mix and tuning. Record site-specific wall settings separately.

## Automated checks on 28 December

The full suite passed in Chromium. The [geometry check](../test/voice-path.cjs)
verified standing space and height at the 21 pairs in the built scene,
checked both directions and exercised the ceiling and foundation separately.
The [two-browser cases](../test/site.cjs) passed with simulated speech,
including nine returns to a clear path. The gallery cases distinguished
the open path, the boards alone and the workshop lintel plus boards at
the same distance. The separate town sound and audition checks passed.
The two-browser checks use simulated sign-in and audio. The live
observations above cover the comparisons Giles made by ear.

## Listening trial

To repeat the checks after future changes, use the following route.

Sign in and join in on two browsers over localhost or HTTPS. Then open
[Tuning with positions](https://tallowwick.gpjt.dev/?sound=tune#position=on)
on the listener's browser, or use the same suffix locally. Use
headphones to avoid feedback. Turn on both loudspeakers and one mic.
The [mix controls](../README.md#tuning-the-sites-mix) include the
nearest voice's distance, gain and cutoff under Tuning. Add
`#position=on` on the speaker's side too. Approximate positions are fine.

1. Put the speaker just inside the pub at `[3.73, 0, -12.1]`, facing
   the arch. Listen outside at `[3.73, 0, -9.1]`, then round the corner
   at `[0.73, 0, -12.1]`. Both spots are three metres away. Aim for
   clear words through the opening and a quieter, harder-to-follow
   voice through the wall. Walk back slowly past the jamb. Turn on the
   spot to check stereo without changing the amount of muffling.
2. Compare the stone workshop wall with its doorway. Try the guild
   bridge with the speaker in the middle and the listener first on
   the upper walk and then directly below. At the gallery, compare
   the rail and a step back while someone talks from Clock Wynd.
   The [21 pairs](VOICE-BETWEEN-PLAN.md#proposed-cases-for-voicebetween-in-testsitecjs)
   include the exact spots and expected results.
3. Swap roles. Try a mic restart behind a wall and a Places jump during
   a sentence. Listen for bursts of clear speech, a sharp echo or a
   filter that stays on. Compare with Town sounds down, then bring them
   back. Check the balance beside the lutes on desktop and phone. The
   earlier Safari concern about lute fades remains unconfirmed.

Record wall feedback separately from the mix JSON. Note the two
positions, whether the words were too easy or too hard to follow, and
whether the change felt natural. No further reply to core is pending.
