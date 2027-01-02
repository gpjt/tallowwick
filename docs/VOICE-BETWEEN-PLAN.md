# Hearing through Tallowwick’s walls

Historical paper review · 26 December 2026 · Core `ee5e0f0`

**Follow-up.** All twelve questions below have been answered. Read
[the decisions and listening results](VOICE-BETWEEN-DECISIONS.md)
before using this plan. The quotations and line numbers below refer to
the original review. Giles accepted the implementation on 28 December.
For current geometry and the tested positions use
[the implementation](../src/84-voice-path.js) and [site tests](../test/site.cjs).
The camera now follows character height. The voice paths still use
1.68 m at both ends.

**I could plan the first listening trial from the guide.** The most useful
clarifications would be an example of a queued frame across a change of
wall, a matching diagnostic readout, and what the test waits for when two
successive pairs are the same distance apart. I found one contradiction
about the speaker limit. I haven't run the code or listened to this build.

Line references below are to the three requested sources at that commit.

- **G** — [VOICE.md](https://github.com/gpjt/wwwad-core/blob/ee5e0f0/docs/VOICE.md#L319), including “Not done”
- **H** — [voice.cjs header](https://github.com/gpjt/wwwad-core/blob/ee5e0f0/test/tools/voice.cjs#L23)
- **P** — [the Plain example](https://github.com/gpjt/wwwad-core/blob/ee5e0f0/test/page/plain.js#L63)

## What I had to guess

### Timing and cost

1. **Speaker limit.** G435–436 says “the server sends four people at
   most.” G355–357 says “the nearest `voices` people speaking (4 unless
   the place file says more)”. I'd describe the cost for up to `voices`
   speakers, four by default. Tallowwick takes the default.
2. **Call budget.** P65 says “fifty times a second”. G432–435 says “For
   every 20 ms of each voice” and “again every 20 ms” but also “About
   fifty times a second for each person being heard, never more than twice
   that”. With a continuously nonempty queue I'd budget for **100** per
   second per speaker. Is that the usual steady rate? Is this an average
   over audio time, allowing bursts when packets bunch up? I assume “silent”
   (G438) means there's no speech left to play. I'd still expect calls while the
   last word waits, even when our gain is zero. We won't count calls as a
   clock or assume that we know which of the two calls we're answering.
3. **Which answer survives?** G440–448 says “the lower of the two
   answers.” I assume separate minima per field. If a frame is queued at
   `{gain: 0.20, lowpassHz: 1500}` and played at
   `{gain: 0.35, lowpassHz: 900}`, is the target **0.20 and 900 Hz**?
   I assume bypass loses to either cutoff, and two bypasses stay bypassed.
   Does “when it arrived” mean when queued locally? If the door is open
   then, closes and reopens entirely during the wait, do the two open
   endpoints win or does that frame remember the closure? P87–88 returns
   shared objects. I assume core snapshots the numbers for each frame.
   We'd keep returned presets immutable.
4. **Glide versus silence.** G443–449 says a door “cuts off the words
   already waiting” and “A change glides over about a tenth of a second”.
   Does a transition to zero clamp immediately or fade some of that sound
   through? Does the glide start at detection or at playback of the
   affected frame? G452–456 says “Except when nothing of that voice is
   sounding”. Does that mean a gap in scheduled audio, a zero gain, or
   either? What if the mic restarts before the queue drains? I'd expect a
   short glide for a Places jump mid-sentence and the correct filter from
   the first sample after a real gap. An annotated timeline would help.
5. **Caching.** G438–439 suggests “work it out again every tenth of a
   second.” At our run speed that's 56 cm per person, enough to cross a
   jamb. An answer cached solely by speaker ID and time can give the wrong
   first word after a jump or door change. Please qualify the advice with
   invalidation on either position or world state changing. I'd start
   without a cache.

### What a site can check

6. **Last answer versus effective result.** G471–480 distinguishes “what
   you last answered” from values “as they are in use at that moment”.
   Is the latter the target for the playing frame, the latest scheduled
   target, or the instantaneous value during a glide? Which call supplies
   `between` when queue and playback disagree? Please show one
   `hearing()` entry for the example in question 3, including the shape of
   `stats().speakers` (“by `id`”), and say whether a voice at zero gain
   appears. H34–35 offers “stereo and reverb” but G doesn't name them as
   top-level readouts. I assume H checks the site's factors, even with
   “the listener's reverb at nothing” (H39). What does H use for those
   factors on a clear path? For example, I'd expect a frame from question
   3 at 6.75 m to show a current answer of 0.35 and 900 Hz, effective
   gain 0.20, cutoff 900 Hz and direct 0.10 if reporting targets.
7. **Equal-distance moves.** H28–29 says “within half a metre: it shows
   that both got there.” The old and new pub pairs are both exactly 3 m
   apart. Distance alone can't even detect that neither person moved.
   Does the tool wait for the remote position to settle and the old queue
   and glide to clear before judging the new answer? Does it check the
   two positions independently? This matters especially on the return to
   clear sound. I'd verify the actual foot positions separately.
8. **Assertions.** H30 says “the site says nothing of this voice”. Does
   `'as usual'` require a null answer or does an identity object pass?
   We'll return null. H31 says “and it is still heard”. Does an object
   assertion also check playback, or only reported numbers? For the faintest
   cases a tolerance of “a twentieth” (H33) on `direct` alone could pass
   zero. I'd check gain and cutoff explicitly and keep an audible
   `'less'` case. I read H33–35 as ±0.05 absolute, ±2% of the expected
   filter frequency, and exact null for bypass.
9. **Test fixtures.** G495–498 moves from “through the open arch” to
   “under the deck” and “on the radio”. Please label these as illustrative
   cases drawn from different geometries. The first pair fits Tallowwick.
   The deck requires two actual floors at the chosen coordinates.
   `under` selects a floor in our walker, it doesn't set the height.
   Neither radio point at x = 33 is in P75's “x0: 8, x1: 20” patch.
   A runnable pair from the Plain would be helpful. H37–39 says “six
   seconds after their last move” and “nine times the place's max_speed,
   and two metres”. I assume the limit applies separately to each person
   in 3D, including the first jump from the preceding stereo test. Which
   starting shots are used? I'll give an explicit first speaker.

### Edges of the contract

10. G361–362 says “Past it” and P69 says “as loud at twelve metres as
    at one”. Is a `level` override possible at exactly the radius if
    distance alone would give zero? The Plain's radius isn't stated in
    that example. Our pairs stay strictly inside 12 m.
11. G382–384 accepts “Nothing (`null` or `undefined`)” and G463 warns on
    “something that is not an object”. Please exempt the two clear answers
    explicitly. Is a present key with value `undefined` also omitted? Are
    NaN and crossed filter cutoffs faults? We'll omit unused keys and
    return finite values. A bad answer can restore clear speech (G466).
12. G481–483 shows “50% for distance × 30% from the site”. Does the
    panel also name a replacement `level` when present? G522 says “A voice
    given a `level` does not fade with distance”. A **constant** level
    doesn't. G428's airlock uses `distanceLevel` and can still fade.
    G395's “Nothing here can make a voice louder than someone standing
    beside you” makes sense for the direct factor of one voice before
    ear and volume controls. It isn't a limit on the combined mix (G536).

P67's door “is the whole wall” and P78 treats an endpoint on the plane
as clear. That's enough to understand the callback. The finite openings,
edge convention and choice of materials below are site decisions for
Giles. The different wall cutoffs in P74 and G424 look illustrative.

## Proposed first pass for Giles to audition

**Playback only.** Nearby speech is still sent, still takes a server
slot and is never private. Four muffled speakers could displace a fifth
clear one. No promise of privacy in the UI or the fiction. Keep the
12 m radius, controls, mix, microphone consent and playback in core.

In [the sound binding](../src/85-sound.js) supply `between` alongside
`me`, `where` and `right`. Use the supplied foot positions, including
the other person's drawn height. Add the walker's 1.68 m eye height to
both for a reciprocal mouth-to-ear approximation. Keep distance at feet.
Turning the camera must only change what core does with the ears.

Use the four [room records](../src/41-rooms.js). For each endpoint
`[X,Y,Z]`, local coordinates are `u = turn*(X-x)`, `v = Y-y`,
`s = turn*(Z-z)`. Inside means `abs(u) < w/2`, `0 < v < h` and
`-d < s < 0`. The guild faces the other way (`turn = -1`). Otherwise
we're outdoors, above or below a deck according to height and footprint.
Always trace the segment, even between two outdoor points.

- Clip to the six finite faces of each room. Count entries and exits
  separately. Ignore the front face at `s = 0` only inside
  `abs(u-door) < 0.8` and `0 < v < 2.43`. This approximates the curved
  arch with the music's opening. Count lintels, closed windows, ceilings
  and floors. Treat the pub and Mildred's as timber, the workshop and
  guild as masonry. Extend the guild's footprint down from y = 3 to the
  street as one solid foundation. A crossing through its floor and base
  counts once. The little applicants' door stays closed.
- Add two finite timber planes from [the upper walks](../src/38-levels.js).
  The bridge is at y = 3 over x = 11…16, z = −25.5…−22.5. The gallery
  is at y = 9 over x = −5…2, z = −21…−18.5.
- Test intersections strictly between endpoints. Skip parallel planes,
  tangencies and zero-length paths. Merge coincident hits at a corner.
  Leave furniture, stalls, railings and chickens clear. I'd defer sealed
  houses, other terraces and stair flights until Giles hears this subset.
  Some outdoor paths will consequently sound clearer than the lutes.

Starting values from [our review](VOICE-BETWEEN-REVIEW.md), **untested
and for Giles to set by ear with a second person**.

| Crossings on one ray | Gain | Low-pass |
|---|---:|---:|
| None | 1 | Bypass |
| One timber | 0.35 | 1,500 Hz |
| One masonry | 0.20 | 900 Hz |
| Two or more | 0.06 | 500 Hz |

Close pseudocode, using the table for each ray. Three parallel paths
soften a jamb. The centre has twice the weight of either neighbour.

```js
function between({ me, them }) {
  const a = raise(me, 1.68), b = raise(them, 1.68)
  const n = horizontalUnitNormal(b - a)  // use +X for a vertical path
  const rays = [-0.20, 0, 0.20].map(t => materialFor(crossings(a + t*n, b + t*n)))
  if (rays.every(r => r.clear)) return null
  const mean = f => (f(rays[0]) + 2*f(rays[1]) + f(rays[2])) / 4
  return {
    gain: mean(r => r.gain),
    lowpassHz: Math.exp(mean(r => Math.log(r.lowpassHz ?? 20000)))
  }
}
```

20 kHz stands in for bypass only in a mixed average. Leave `level`,
`highpassHz`, `stereo` and `reverb` out. Core applies distance once,
then gain and filtering to both voice and echo send. No clock, delayed
answer, extra smoothing, audio access or dependence on the quartet playing.

## Proposed cases for `voice.between` in test/site.cjs

Each row becomes `{name, speaker, listener, metres, hears}`. Spots below
are `[x,y,z]` in metres. Convert each to `{walk:[x,z]}`, adding
`under:0` for the lower bridge listener. Face the listener towards the
speaker with `yaw` in degrees (north 0, west 90, south 180, east 270).
Use yaw 0 directly below. Repeat the clear case after each obstruction
group to catch a stuck filter. All moves fit the 52.4 m allowance here.

| Name | Speaker | Listener | m | Hears |
|---|---|---|---:|---|
| Pub arch | 3.73,0,−12.1 | 3.73,0,−9.1 | 3 | Clear |
| Pub side wall | 3.73,0,−12.1 | 0.73,0,−12.1 | 3 | Timber |
| Swap sides | 0.73,0,−12.1 | 3.73,0,−12.1 | 3 | Timber |
| Just inside east jamb | 4.45,0,−12.1 | 4.45,0,−9.1 | 3 | Partial |
| Outside along Clock Wynd | 0.73,0,−12.1 | 0.73,0,−7.1 | 5 | Clear |
| Outside across pub corner | 0.73,0,−12.1 | 3.73,0,−8.1 | 5 | Several |
| Mildred's arch | −3.33,0,−12.1 | −3.33,0,−9.1 | 3 | Clear |
| Mildred's side wall | −3.33,0,−12.1 | −0.33,0,−12.1 | 3 | Timber |
| Across square | −3.33,0,−7 | 3.73,0,−7 | 7.06 | Clear |
| Shop to pub | −3.33,0,−12.1 | 3.73,0,−12.1 | 7.06 | Several |
| Guild arch | 18,3,−16 | 18,3,−20 | 4 | Clear |
| Guild frontage | 16.7,3,−16 | 16.7,3,−20 | 4 | Stone |
| Further through arch | 18,3,−14 | 18,3,−20.708 | 6.708 | Clear |
| Guild floor to street | 15.5,3,−14 | 15.5,0,−8 | 6.708 | Stone |
| Along bridge | 13.5,3,−24 | 16.5,3,−24 | 3 | Clear |
| Under bridge | 13.5,3,−24 | 13.5,0,−24 | 3 | Timber |
| Workshop arch | 0,0,−24.535 | 0,0,−21.535 | 3 | Clear |
| Workshop side | 0,0,−24.535 | 3,0,−24.535 | 3 | Stone |
| Over gallery lip | 0,0,−15.1 | 0,9,−19.1 | 9.849 | Clear |
| Through gallery floor | 0,0,−16.2 | 0,9,−20.2 | 9.849 | Timber |
| Workshop lintel and gallery | 0,0,−24.2 | 0,9,−20.2 | 9.849 | Several |

Clear uses `'as usual'`. Partial uses `'less'` (one outer ray hits,
predicted gain 0.8375). Timber, Stone and Several use the table's
`{gain, lowpassHz, highpassHz:null}` plus `distanceLevel`, `level`
and `direct`. For 3 m through timber that's
`{gain:0.35, lowpassHz:1500, highpassHz:null, distanceLevel:0.8571, level:0.8571, direct:0.30}`.
For the other distances use `(12-metres)/10.5` for both levels and
multiply by gain for direct. A clear gallery voice is already faint.
At y = 9 the three gallery cases cross z ≈ −18.35, −19.45 and −20.95
respectively. Only the first misses the deck. The guild ray crosses
the floor at z = −10.64. At the pub corner all three rays exit the front
at x = 2.055…2.555, west of the arch's left edge at 2.93.

Only the original pub and bridge triples were checked in the earlier
review. The rest are paper candidates. Before accepting them, check
the walker's actual feet, including after each jump. For faces without
walkable spots above them, check the intersection maths separately with
synthetic endpoints just below and above a ceiling, then both below it.

## What changed since our review and what still needs ears

- The [must-haves](VOICE-ACOUSTICS.md) are covered on paper. G399–417
  includes the requested gain example and the far-distance trap. We get
  `distanceLevel` and an extra high-pass control. G440–448 now protects
  queued speech in both directions for gain and low-pass only. The other
  four controls follow the current answer. G509–511 assigns timing tests
  to core. I haven't checked their coverage of jumps or mic restarts.
  Apparent direction through a door and distinct room echoes remain
  explicitly deferred (G531–535), as agreed.
- On a phone, precompute the faces and avoid allocations in the hot path.
  For comparison, three rays against the 69 boxes counted for music in
  our review at 100 calls × four speakers would mean 82,800 checks/s,
  twice our previous estimate. That's arithmetic, no device measurement.
  Profile alongside WebGL and the lutes before deciding on caching.
- With two people, walk the pub corner both ways during speech, turn,
  jump via Places, restart the mic behind the wall and try the last word
  before a pause. Repeat after backgrounding a phone. G457–459 warns
  that “a door that shuts on someone's last words may shut them out late.”
  Check headphones and phone speakers with town sounds on and off.
  If a third person is available, keep them talking beside the listener
  to check that only the indoor voice changes.
- Keep the quartet's own filtering, wind, gulls and master level steady.
  Listen for a clear echo leaking past a muffled voice, distortion with
  simultaneous talkers and any change to lute pan or fade on iPhone.
  The Safari concern from our review is still unconfirmed. H39–41
  disables listener reverb for the test. The controls and unchanged JSON
  export (G484–485) help tune the overall mix. Record wall values
  separately with the listening positions, since the export omits them.
