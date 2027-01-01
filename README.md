# Tallowwick

[World-wide WAD](https://github.com/gpjt/world-wide-wad) is a
cheap-and-cheerful metaverse: you do not need to be a big company to
build a world of your own. Each world is an ordinary web page that draws its
own 3D place. A shared protocol lets visitors see each other and chat,
and a portal from one world to another is a plain link.

Market Lane opens onto a square full of striped awnings. Walk west
to the dyers, climb the Guild Steps east of the pub or follow Clock
Wynd to the outdoor gallery above the shops. The portal to
[the Interstice](https://interstice.gpjt.dev/) is behind the fruit stall.

Walk through the open arches to explore The Alchemist’s Arms,
Mildred’s shop and the clock workshop. Look up inside the tower.
For the guild applications office, follow the pointing hands to
the public entrance on Guild Court.

See [the design notes](docs/DESIGN.md) for the visual direction,
[the sketch map](docs/town-plan.svg) for the two walks, and the Places
menu for shortcuts. The project began with the
[World-wide WAD site template](https://github.com/gpjt/wwwad-site-template).
[AGENTS.md](AGENTS.md) describes the source files and the checks to run
when changing the scene.

## Starting

You need Node 22 or later, and
[`uv`](https://docs.astral.sh/uv/) to run the server (it fetches Python
by itself).

```
npm install
npx playwright install chromium
npm run serve
```

Then open `http://localhost:8780/`. You start in Market lane.
Walk with W A S D and hold Shift to hurry. Drag or use the arrow keys
to look around. Left and right turn, up and down tilt the view. On a
phone, the left thumb walks and the right looks.
When you join in, the view moves to your character's eye height.

Without sign-in set up, **there is no sign-in button**. Everyone can
walk as a watcher, but nobody can join in or chat. The presence test
uses its own server with a stand-in for Google, so it can pass even
when the preview has no sign-in.

For development, follow Part 1 of
`node_modules/wwwad-core/docs/SIGN-IN-SETUP.md`, then skip to “What to
do with the keys”, “The site's list of emails” and “Checking it works”.
You can keep a local allowlist while production uses a blocklist.
Use port 8780 here. For `http://localhost:8780/`, register the callback
`http://localhost:8780/auth/google/callback`. If the server runs on
another machine, forward port 8780 over SSH and open the localhost URL
in your browser. Google won't accept the machine's LAN IP as a callback.
Restart the server after configuring `~/.config/wwwad/dev.env` and check
that a fresh browser session offers “Sign in with Google”.

Check that all is well before you change anything:

```
npm test
```

It takes several minutes: it opens the page in a headless browser as a
desktop and as a phone, walks the routes in `test/walk.json`, and runs
two browsers against the real server. The voice test uses a sound file
in place of a microphone and needs no Google account.

After building, check eye contact and the public sign-in policy separately.

```
node test/eyes.cjs
```

Look at `shots/eyes-tall.jpg` and `shots/eyes-short.jpg`. The two
visitors face each other two metres apart. The three `shots/gaze-*.jpg`
views show a visitor looking up, down and level in profile. The test also changes a
character while speaking and blocks a simulated account on the test
server. It uses a temporary list.

### Looking at work as it is made

Open [Market Lane](http://localhost:8780/?tour=clock.arrival) or
[the clock gallery](http://localhost:8780/?tour=clock.gallery) on the
development server. These are the two example views. The arrows step
between them. You can walk and look around, then tap the name to replay
the view. Market Lane starts with the first notes of the lutes and the
hens back in their starting spots. The gallery starts just before the
last big strike and the flying boot. Turn sound on to hear it.

Reload to see a fresh build from the same spot. The address follows
the selected stop. Copy it to share the view. The × takes you back to
the ordinary site. During a tour you are alone, with town sounds
available and no connection for sign-in, chat or voice.

For review from another device on the same Tailscale network, use the
development machine's Tailscale IPv4 address in place of localhost.
On the development machine you can start the preview with

```
tailscale ip -4
npm run serve -- --host "$(tailscale ip -4)"
```

Keep the server running and rebuild after each edit.

```
npm run build
```

To see both stops at desktop and phone sizes in `shots/`, run

```
npm run test:tour
```

The browser tools wait for other WWWAD tests on this machine. A line
naming another test means it will continue when that test finishes.

## Editing the town

Start with `src/40-scene.js` for the layout. After changing the scene,
rebuild and take a picture at the starting point.

```
npm run check
npm run shot -- '{"w":1200,"h":750,"shots":[{"out":"shots/market-lane.jpg","place":0,"ui":0}]}'
```

Keep `PLACES` in `src/90-walk.js`, `arrivals` in `place.json` and the
test positions in `test/site.cjs` in sync. Update walking routes for
new surfaces and obstacles.

To find the coordinates of a spot, tick **Show my position** when
joining in or in the **You** panel. You can also use
`http://localhost:8780/#position=on` without signing in.

## Portals

Walk through the door behind the fruit stall to reach
[the Interstice](https://interstice.gpjt.dev/#arrive=tallowwick-door)
at `tallowwick-door`. The destination is set in `src/60-portal.js`.

The engraving is served from `static/pictures/interstice.webp` on
Tallowwick itself. A gold armillary in a violet arch marks the way
until the picture loads. The door works even if the picture never
arrives. To check the file with the preview running, use

```
node node_modules/wwwad-core/scripts/static.cjs check http://localhost:8780
```

For the journey back, use
[Interstice door](https://tallowwick.gpjt.dev/#arrive=interstice-door)
(`interstice-door`). Visitors arrive facing the square. Linking sites
can take their own screenshot from there and use the optional
[CC0 music loop](assets/README.md).

## Putting it on the internet

Follow [the deployment guide](docs/DEPLOY.md) for the maintained site
at [tallowwick.gpjt.dev](https://tallowwick.gpjt.dev/). It covers
systemd, nginx and Google sign-in. Production uses port 8769 and the
development server uses 8780.

Anyone can watch. Production uses a [shared blocklist](docs/DEPLOY.md#who-can-join)
so anyone with a Google account can join in unless blocked. Joining
lets you appear in town, chat and speak. Other visitors see your chosen
name. The server logs that name and your Google email address together.

The [PythonAnywhere trial](docs/PYTHONANYWHERE.md) was a one-off
proof of concept. That instance receives no updates or monitoring.

## What is here

- `src/` the site: `page.html` and the script, in parts that
  `build.mjs` joins into one page, `dist/index.html`.
- `static/pictures/` public pictures served beside the page.
- `place.json` what the server is told about the place.
- `test/` what the shared tests need to know about this site, and its
  walking routes.
- `deploy/` and `docs/DEPLOY.md` for running the production site.
- `assets/` the portal music for linking sites, its score and the renderer.
- `docs/DESIGN.md` what the place is.
- `AGENTS.md` instructions for a coding agent; `CLAUDE.md` only points
  to it.

The code for presence, chat, sign-in and the server is
[wwwad-core](https://github.com/gpjt/wwwad-core), and for walking
[wwwad-walk](https://github.com/gpjt/wwwad-walk). Both are fetched by
`npm install`, pinned to a commit in `package.json`. To take a newer
version of either, install it again at the newer commit and run the
tests:

```
npm install "git+https://github.com/gpjt/wwwad-core.git#<commit>"
```

## Sound and voice chat

The loudspeaker at the top right switches sound on and off. A first
visit starts quiet. If you leave sound on, it starts again on your
first click, tap or key on the next visit in that browser. The arrow
beside the loudspeaker opens the mix. Adjust **Town sounds** for the
quartet, weather, birds and clock together.

Sign in and join in to hear nearby people and get a separate slider
for their voices. To speak, press the microphone and allow access in
your browser. The microphone starts off. If it's on when you change
your name or colour, it stays open for up to eight seconds while you
reconnect and resumes automatically on success. Use its own button to
stop transmitting. Watchers can listen to the town. Bots have no voice.

You hear up to four nearby speakers. In the open, voices are at full
volume within 1.5 metres and fade to silence at twelve metres. Height
counts. Stand just inside the pub and talk to someone outside the arch.
As they walk round the corner into Clock Wynd your voice should become
quieter and muffled. The other three open buildings, the guild bridge
and the clock gallery also affect what you hear.

**Walls offer no privacy.** Nearby speech still reaches the listener's
browser, which applies the effect locally. A muffled speaker still takes
one of the four places.

Use HTTPS or localhost for the microphone. The [deployment guide](docs/DEPLOY.md#voice)
describes the two-person check. For a development VM use the localhost
tunnel and sign-in setup under [Starting](#starting).

### Tuning the site's mix

Sign in and join in with someone who can talk to you. Turn on sound and
open the arrow beside the loudspeaker. **Voices** and **Advanced** only
appear once you've joined in. Try listening beside the lutes and inside
the pub. Balance **Voices** against **Town sounds**, then open **Advanced**
to adjust the reverb. Press **Copy settings as JSON** at the bottom and
send the full result to the person updating the site's defaults.

Advanced also shows how much the town muffles the nearest speaker.
The JSON covers the overall mix. To tune the walls, report the two
positions separately and how clear the voice was in each case.
See the [listening trial](docs/VOICE-BETWEEN-DECISIONS.md#listening-trial).

Once the new defaults are live, reload and use **Reset the mix** and
**Reset advanced** in each browser you used for tuning. Otherwise your
saved adjustments will still apply on top of the new mix.

### Music in the square

On Market Lane, head towards the clock and look right by the fish stall.
Use the loudspeaker to listen. Each lute
has its own position. Walk round the players or turn away, then try the
pub doorway and the clock gallery. Click or tap the sign beside the players,
or press **M** while walking, to read the music credits. The browser
synthesises the performance locally.

Climb the gallery stairs to hear the wind pick up and gulls calling
above the roofs. Try stepping inside the guild from Guild Court to
hear how the walls soften both sounds. They share the loudspeaker
with the lutes and need no audio downloads.

### Catching the clock in the act

The quartet plays continuously. Switching sound on lets you hear the passage
already under way. The municipal clock shows UTC and attempts
to strike on the hour. Watch from the gallery, then walk into Clock Wynd
between the pub and Mildred’s shop. Look up at the pub’s second upstairs
window on the right.

For a preview, open either link on a [local server](#starting).

- [Clock gallery](http://localhost:8780/#arrive=clock-gallery&time=3590)
  faces the mechanism and gives you ten seconds to switch on sound.
- [Market Lane](http://localhost:8780/#time=3590) gives you the same
  head start to walk into the square.

`#time=3590` starts this tab's clock at 3590 seconds and lets it run.
Change the number in place to seek, or reload to repeat. Use `#time=0`
for the opening of the music. The Interstice spelling `#clock=` works
too. Remove the override to rejoin town time. To check two devices
together, use ordinary links on both. Their clocks need to agree.

### Checking sound and animation

The standalone `audition/index.html` lets you compare the mixed consort
and four lutes. Both the audition and the town use the score, instruments
and player in `audition/`. After building, check them with

```
node test/music.cjs
node test/audition.cjs
npm run test:voice
npm run shot -- incident.json
```

## Licence

The code is licensed under Apache 2.0. See `LICENSE`.

**Music** — Eustache du Caurroy, *Fantasie VIII* (1610), transcribed from
[Pierre Gouin’s edition](https://imslp.org/wiki/Fantasie_8_(Du_Caurroy,_Eustache)#IMSLP286481)
© Les Éditions Outremontaises, 2013. Tallowwick adds synthetic
instrumentation, tuning, phrasing and an extended final chord.
The edition, transcription and both arrangements are shared under
[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
