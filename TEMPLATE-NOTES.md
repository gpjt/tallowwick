# Tallowwick feedback for the WWWAD template maintainer

Voice migration from site template `fcbde4e`, core `97a417a` and walk
`d1e4746`, 22 December 2026.

## Recommend the listening trial when handing voice over to the owner

The template's `AGENTS.md` already explains how to set the mix. Please
ask agents to walk the owner through it when offering the first preview.
I suggested a listening trial without explaining how to send back the
settings. On our VM the owner could open the sound panel but saw only
**Town sounds**. The preview had no sign-in, so **Advanced** looked
missing even though it worked in the signed-in tests.

For a site with its own sounds, an agent could say this at handover.

> Sign in and join in with another person on HTTPS or localhost. Turn on
> sound and open the arrow beside the loudspeaker. While the other person
> talks, balance the two volume sliders and open **Advanced** to tune
> the reverb. When it sounds right, press **Copy settings as JSON** at
> the bottom and send me the whole result. Watchers won't see **Voices**
> or **Advanced**.

Once the new defaults are live, remind anyone who adjusted the sliders
to reload and use **Reset the mix** and **Reset advanced**.

## Someday, maybe — walls and floors between speakers

Consider an optional way for sites to muffle voices through walls and
floors. Tallowwick's lutes are clearer through the open pub door than
through its wall. With voice, two people at the same distance sound
equally clear in either case. Other sites with adjacent rooms or
stacked floors may find this useful too.

One possibility for core is a listener-side hook for the site to supply
attenuation and a low-pass cutoff from the two positions, using its own
geometry. Keep today's distance and direction behaviour as the default.
Test by moving past an open doorway at a steady distance from the speaker.
Check the cost on a phone with several speakers.

This would be an acoustic effect. The server would still send the voice
within the radius, so a wall would offer no privacy guarantee. Tallowwick
uses the standard distance model with a twelve-metre radius. We have
left this idea for later.

## Trying the migration with two software-rendered browsers

The steps in `CHANGES.md` covered the move from a site with its own
sound button, including the old `alsoButtons` entry. One snag appeared
in the baseline run after updating the pins, before adding voice.

On this VM, `wwwad-walk/test/tools/presence.cjs` twice timed out at
the first simulated sign-in. Playwright reported that the click was
complete and it was waiting for navigation. Lowering `phoneDensity`
from 2 to 1 alone made no difference. With the original density, the
same checks passed when we spaced the two browsers' WebGL draws 1.5
seconds apart on each page. The frame loop still updates input, sound,
avatars and the network normally. See `twoBrowsers` in `test/site.cjs`
and `drawInterval` in `src/90-walk.js`.

The voice test allows 120 seconds for the click and callback. Consider
the same allowance for the presence test, which gives each 30 seconds.
The drawing trick might also be useful in the template's testing notes
for heavier scenes.
