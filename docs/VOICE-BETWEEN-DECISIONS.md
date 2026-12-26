# Tallowwick voice acoustics · decisions after the paper review

26 December 2026 · Handover for whoever resumes work on Tallowwick

**The paper review is complete. Wait for Giles to ask for implementation
when he is home and can listen with two browsers.** The site still pins
core `39b4d7e`. Speech currently travels through walls and floors unchanged.
No site implementation, automated trial, listening trial or deployment
of this feature has taken place.

## Where to resume

Giles approved the [first listening plan](VOICE-BETWEEN-PLAN.md),
including the **four open rooms, guild footbridge, clock gallery, three
rays and 21 test pairs**. The plan holds the geometry, pseudocode, material
table, coordinates and listening checks. Keep it alongside the answers
below. The earlier [requirements](VOICE-ACOUSTICS.md) and
[proposal review](VOICE-BETWEEN-REVIEW.md) explain the intended experience.

When Giles asks, use this exact **wwwad-core** revision in the dependency
and lockfile. It supersedes both review revisions.

```text
a740d6930dbdbbee8608a98ab16f47b9f8a2045a358dfc06757cf2524938333e
```

Reread [“What lies between two people” and “Not done”](https://github.com/gpjt/wwwad-core/blob/a740d69/docs/VOICE.md#what-lies-between-two-people)
at that revision, the [site test header](https://github.com/gpjt/wwwad-core/blob/a740d69/test/tools/voice.cjs#L23)
and [the Plain example](https://github.com/gpjt/wwwad-core/blob/a740d69/test/page/plain.js#L63).
The currently installed dependency predates the feature.

### What we agreed to try

- Supply `between` in `src/85-sound.js`. Keep the existing foot positions,
  camera-relative stereo, 12 m radius including height, four speaker
  slots, controls, consent and town mix. Core owns playback. No server,
  protocol or place file change is needed for this option.
- Start with a clear path returning `null`. For one timber crossing try
  gain 0.35 and 1,500 Hz, for stone 0.20 and 900 Hz, and for several
  crossings 0.06 and 500 Hz. Return only `gain` and `lowpassHz`. Both
  affect the voice and its echo send. Leave the distance curve intact.
  Start without caching or extra smoothing.
- **Giles will judge the wall settings and edge behaviour by ear.** The
  numbers and opening approximations are untested. Keep the lutes, wind,
  gulls and clock independent. Leave other buildings and stair flights
  for later. Core has deferred sound appearing to come through a doorway
  and a distinct echo for each room. Neither blocks the trial.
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
They have yet to be exercised here.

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
12. **Level and mix.** Advanced distinguishes a replacement `level`
    from distance. A constant replacement removes the fade. Gain still
    multiplies the result. The upper bound applies per voice. Several
    loud voices together can distort. The JSON export still covers the
    shared mix and tuning. Record site-specific wall settings separately.

## What remains

No further reply to core is pending. After the go-ahead, verify the
actual positions before accepting the cases. Only the original pub
and bridge triples had been checked in the built scene. Follow the
[site checks](../AGENTS.md#voice-and-town-sounds) and the plan's
two-person listening trial, including phone, desktop, headphones,
Places jumps and mic restarts. Check lute behaviour on iPhone too.
The earlier Safari concern remains unconfirmed. Update the descriptions
of current speech in the README, design notes and agent instructions
once the behaviour changes.
