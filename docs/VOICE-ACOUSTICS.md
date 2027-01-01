# Geometry-aware voice chat in Tallowwick

**Historical requirements · 25 December 2026.** This was the request
to the WWWAD infrastructure maintainer before the site could muffle
speech. The implemented callback is `between`. For the live behaviour
and test route, see [voice decisions](VOICE-BETWEEN-DECISIONS.md).

Someone in the Alchemist’s Arms is telling a story. From the open arch
I can follow every word. Round the corner in Clock Wynd I can still
hear someone talking, but I have to walk back to the door to catch the
punchline. The friend walking beside me sounds clear throughout.

The Four Lutes already sound different through the pub door and
through its wall. Voices at the same distance sound equally clear through
both. We'd like an **optional way for each site to tell the listening
browser what lies between two people**. The site knows the buildings.
Core already plays each voice separately.

## Must-haves

- **Treat each speaker independently.** Let the site make a voice quieter
  and dull its high frequencies separately. A wall should soften consonants
  as well as reduce volume. Apply the obstruction to both the direct voice
  and its contribution to the reverb, so a clear echo can't give away every
  word. Leave other speakers, the lutes and the town's sound mix alone.
- **Use the full three-dimensional path.** Give the site both positions in
  world coordinates, with their height convention documented. Tallowwick
  supplies foot positions for distance. We would trace from mouth to ear
  above those points. An open arch, its lintel and the floor of the guild
  office three metres above street level must be distinguishable. At the
  clock gallery rail, a clear path down to the street should still carry
  a faint voice. The distance calculation already includes the nine
  metres of height.
- **Respond as either person moves.** Walking past the jamb should bring
  a voice smoothly into focus. Turning on the spot should change which
  ear hears it without changing what the wall blocks. Start a newly heard
  voice at the correct level, including after a jump via Places or a
  microphone restart. Avoid a burst of clear speech before the filter
  catches up. Keep this practical on a phone with four active speakers.
- **Keep the existing defaults.** With no site contribution or a clear
  path, preserve today's stereo, delay, reverb, volume controls and
  distance curve. Here that means full volume to 1.5 m and silence at
  12 m. A wall can only reduce what would otherwise be heard.
- **Keep playback in core.** The site should need only positions and
  numeric settings. Keep microphone consent, decoding, playback and
  cleanup in the shared client. No access to audio samples or audio nodes
  is needed. This first version should work with the current protocol,
  server and controls.

## Nice-to-haves

- **Sound arriving through an opening.** When a speaker is just out of
  sight inside the pub, let the remaining sound appear to come from the
  arch. As I reach it, the apparent direction should move naturally to
  the speaker. This would also help voices carry round bends in Pin Alley.
- **Room acoustics.** The timber taproom could have a short,
  warm reflection and the tall clock workshop a longer, brighter one.
  Separate control of direct sound and reverb send would be useful even
  with a single shared reverb.
- **A way to tune by ear.** A development view showing the current
  distance, obstruction gain and filter cutoff per speaker would help us
  tell why someone sounds quiet. Keep the existing Advanced settings and
  JSON export useful. Site-specific wall materials can stay in site code.

## Anything else

### A small interface would be enough

One possible option for `wwwadVoice` is a callback like this one. The
site supplies `clearPath`. The names and values are illustrative.

```js
function occlusion({ listener, speaker }) {
  if (clearPath(listener, speaker)) return null;
  return { gain: 0.3, lowpassHz: 1200 };
}
```

Here `gain` is a linear multiplier from 0 to 1 on the normal result.
Omitting the cutoff leaves the frequency response alone. A null result
means a clear path. Core could apply both settings before splitting the
voice into direct and reverb paths. A site could cache geometry checks
between audio frames. Core needn't know about Three.js or require a
particular way of modelling rooms.

We'd reuse the wall boxes and doorway gaps in Tallowwick's
`src/41-rooms.js` and the offset rays in `src/82-market-music.js`, adding
floor and ceiling checks where needed. We'd leave out the music's own
distance and pan calculations. Bar stools, chickens and open market
stalls should never count as masonry.

### A repeatable listening check

Put the speaker inside the pub at `[3.73, 0, -12.10]`. These are foot
positions in metres, ordered `[x, y, z]`. Face the speaker in both cases.

| Listener | Position | Distance | Wanted result |
|---|---|---|---|
| Outside the open arch | `[3.73, 0, -9.10]` | 3 m | Clear, as today |
| Outside the side wall in Clock Wynd | `[0.73, 0, -12.10]` | 3 m | Quieter and muffled |

We checked these positions in the built town. At 1.68 m above the floor,
the existing music code's central ray gives transmission factors of 1
and 0.24 respectively. Those figures confirm the geometry. We'd choose
the voice settings by listening.

Swap speaker and listener, then have the listener walk between the two spots
while a second person beside them keeps talking. Only the voice inside
should become muffled. Repeat on a phone and with headphones, including
a microphone off/on cycle behind the wall.

### Two limits worth making explicit

**Muffling offers no privacy guarantee.** The server still sends nearby speech.
A listener could bypass a local filter. Never promise confidentiality
on the strength of the scene geometry.

**The server still chooses the nearest four speakers here.** Four people
talking through a wall could occupy every slot while a fifth person
in clear view goes unheard. I suggest leaving that case for a separate
discussion about server routing.
