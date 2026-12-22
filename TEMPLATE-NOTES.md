# Tallowwick feedback for the WWWAD template maintainer

## What worked · 22 December 2026

We added voice to an existing site with spatial music and weather using
only the [site template at fcbde4e](https://github.com/gpjt/wwwad-site-template/tree/fcbde4e)
and its dependencies as references. The migration steps covered replacing
our sound button, including removing the old `alsoButtons` entry. We used
core `97a417a` and walk `d1e4746` unchanged.

The [integration](https://github.com/gpjt/tallowwick/commit/9375b0d)
passed the full site suite. With the [owner's mix](https://github.com/gpjt/tallowwick/commit/d0d03fa),
the voice and music tests passed and a fresh browser exported all ten
settings exactly. The owner confirmed two-way voice over production
HTTPS through the existing proxies, microphones off on arrival, stereo
direction, fade to silence at 12 metres and the mix by the lutes and
inside the pub. We did not try voice on PythonAnywhere.

## Recommend the listening trial when handing voice over to the owner

**Site template.** [CHANGES.md, step 9](https://github.com/gpjt/wwwad-site-template/blob/fcbde4e/CHANGES.md#L255-L268)
asks the agent to invite a listening trial. Step 11 asks for the JSON
after deployment. Please introduce the export in step 9 and in the
listening checklist in `AGENTS.md`. The mix instructions are already
there earlier in the file, but I invited the owner to try the preview
without explaining how to tune it and send the settings back.

The [checklist in AGENTS.md](https://github.com/gpjt/wwwad-site-template/blob/fcbde4e/AGENTS.md#L456-L471)
says watchers see no loudspeaker. That's true in the silent courtyard.
On our VM without sign-in, the owner could open the mixer and saw only
**Town sounds**, so **Advanced** looked missing. Please distinguish these
two cases there. Core already behaves as intended.

For a site with its own sounds, an agent could say this at handover.

> Both of you should sign in and join in on HTTPS or localhost. Turn on
> sound and open the menu beside the loudspeaker. While the other person
> talks, balance the two volume sliders and open **Advanced** to tune
> the reverb. When it sounds right, press **Copy settings as JSON** at
> the bottom and send me the whole result. Watchers won't see **Voices**
> or **Advanced**.

Keep step 11's instruction to use the whole export in `SOUND_SETTINGS`.
Once the new defaults are live, remind anyone who adjusted the sliders
to reload and use **Reset the mix** and **Reset advanced**.

## Optional follow-up for wwwad-walk · slow sign-in in the presence test

On this VM with two software-rendered browsers, the baseline run after
updating the pins, before adding voice, twice timed out at the first
simulated sign-in. Playwright reported that the click was complete and
it was waiting for navigation. Lowering `phoneDensity` from 2 to 1 alone
made no difference.

To compare on a similarly slow machine, use Tallowwick at `d0d03fa`.
Run the following with the committed settings, then repeat with just
`drawInterval` set to 0 in `twoBrowsers` in `test/site.cjs`. Timing may
vary with the machine.

```sh
npm run check && npm run test:presence
```

What worked here was spacing out WebGL draws on each page by 1.5 seconds
at the original density. Only the two-browser tests request this.
`frame` in `src/90-walk.js` still updates input, sound, avatars and the
network every frame. This may be worth documenting for heavier scenes.

In `wwwad-walk/test/tools/presence.cjs`, `signIn` gives the callback
30 seconds and the click hit Playwright's 30-second timeout. Consider
matching the 120 seconds for both in `wwwad-core/test/tools/voice.cjs`.
We did not test a timeout change in isolation.

## Someday, maybe for wwwad-core · walls and floors between speakers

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
