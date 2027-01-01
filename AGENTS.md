# Working on this site

This is a World-wide WAD site: one web page that draws a small 3D place
people can walk round, see each other in, and chat. Portals to other
sites are plain links. It began as a copy of `gpjt/wwwad-site-template`.

Read [README.md](README.md) first for what is here and how to run it,
then [the design notes](docs/DESIGN.md) for what the place is.
The [source map](#how-the-code-is-laid-out) below points to the files
behind each part of the town.

## Picking up the project

- **Live site.** [Production](https://tallowwick.gpjt.dev/) runs on
  `virtua`. See [production checks](docs/DEPLOY.md#production-checks)
  for the last release Giles verified. A later commit may be docs only.
  Giles runs deployment commands. Commit or push only when he asks.
- **Next decision.** Giles has paused **all** [new milestones](docs/MILESTONES.md)
  until the wider avatar work is finished. Core supports custom avatars.
  Leave `avatars` out of `place.json` for visitors and bots until Giles
  asks. Discuss [shared interactions](docs/SHARED-INTERACTIONS.md)
  separately before making hens react or adding a simulation service.
- **Review.** Use the [Tailscale preview and solo tours](#showing-the-owner)
  for a visual change. Use the ordinary site for multiplayer. A fresh
  checkout can build and run the automated tests without private settings.
  Recreate the preview from the checkout. The development server,
  `dist/`, `shots/` and local sign-in settings are all machine-local.
- **Related projects.** [Bert Shortmeasure](https://github.com/gpjt/bert-shortmeasure-bot)
  runs separately. Read that project's instructions before working on him.
  Keep the site independent of individual bots.
- **Template updates.** The last review reached “1 January 2027, later”
  (one site's browser tests at a time) at
  [`03766cb`](https://github.com/gpjt/wwwad-site-template/blob/03766cb/CHANGES.md).
  Read every newer entry next time. Apply site changes by hand and
  [update the library pins](README.md#updating-the-shared-libraries).
  Record the new review point after each update.
  Use `TEMPLATE-NOTES.md` for fresh feedback. Giles collected the
  [previous notes](https://github.com/gpjt/tallowwick/blob/f1e802c/TEMPLATE-NOTES.md)
  and asked us to remove the file.

This file is for any coding agent. If the owner gives you a rule for
this project, or you learn something the next agent will need, add it
here.

The lead agent may use sub-agents at its discretion throughout this
project. The lead agent retains overall creative direction and
responsibility for the final result.

## Decisions to preserve

Scheduled events can use the browser's clock independently of WWWAD.
Use `townTime()` in `src/01-town-time.js` for the quartet, hens and
municipal clock. The frame loop's elapsed time starts afresh on each
visit. See [timed previews](README.md#catching-the-clock-in-the-act).
In a shot, `time` freezes town time and `t` sets the frame loop's clock.
A tour's `t` sets both, unless the shot overrides `time`. The large faces
show UTC. The incident starts on the hour. Keep the throw from the
upstairs pub window in Clock Wynd aimed at the main spindle.

The owner approved Market Lane's balance of timber grain and lightly
stippled plaster. Use Mildred's shop as the reference when extending
the town. Check new textures both close up and from across the square.

For visitors, the owner prefers natural adult proportions and restrained
cartoon features with neutral expressions. Keep the robes hoodless and
in the visitor's chosen colour. Give the clothing just a little wear.
Keep the six colour and character pairings in `DENIZENS` in
`src/80-visitors.js`. The join portrait and the figure in town should
match, whatever name the visitor chooses.
Keep `EYES` at the head pivot in `src/80-visitors.js`. The view uses
the same vertical scale as the drawn figure, via `worn`. Wind and gulls
use height above street level after subtracting the current eye height.
Keep the voice rays at the listening trial's common height in both directions.

The Alchemist's Arms shares a wall with the Guild of Licensed
Intermediaries in the full town. The pub's “No affiliation with next
door” notice refers to Mildred's across the passage. Keep the notice
centred beneath the pub window without a pointing hand.
See the layout in `docs/town-plan.svg` and `docs/DESIGN.md`.

The pub, Mildred's, the guild office and the clock workshop are open.
Keep the tiny applicants' door on the market side of the guild closed.
Visitors enter from Guild Court on the floor three metres up. The
outdoor portal behind the fruit stall leads to the Interstice. Our
outgoing link asks for `tallowwick-door`. Keep “Interstice door”
(`interstice-door`) as the return point here, facing west out into
the square. It is intentionally absent from the Places menu.

Each linking site supplies its own picture of the destination. Our
view of the Interstice is `static/pictures/interstice.webp`. See
`docs/DESIGN.md` for the camera settings. Keep the door usable with
no picture. Only the screenshot tools wait for `__dbg.loaded()`.

Everything in a folder listed under `static` in `place.json` is public.
Use `wwwadStatic` to get file addresses. Keep `deploy/nginx.conf` in
sync with those folders and test the preview with the check in README.
Keep `assets/` and `audition/` out of the list. The optional portal music
in `assets/` is CC0 and separate from the music performed in the square.
Keep the score and renderer in `assets/a-penny-short.cjs` with the MP3.
See `assets/README.md` for how to reproduce it.

The market quartet plays the four-lute arrangement. The town build reads
`score.js`, `instruments.js` and `player.js` from `audition/`. Keep the
linked edition and CC BY-SA notice with the music, including the credits
opened from the sign. Keep sound off until the visitor chooses it.
Check both pages after changes to the shared player.

The town adds wind and occasional gull calls in `src/83-rooftops.js`.
Keep the gallery level about as loud as the distant lutes. The owner
chose the former first landing level for the square (gain 0.38116)
and halfway to full gain for the landing at four metres.
They use the music player's audio context, timer and mute control.
Check their levels and shelter in `test/music.cjs`.

## Voice and town sounds

Read “The page's side” in `node_modules/wwwad-core/docs/VOICE.md` before
working on the sound controls. Core owns the buttons, menu, microphone
and voice playback. Leave those behaviours alone. Raise any issues with
the owner and record them in `TEMPLATE-NOTES.md`.

- Only a visitor who has joined in may enable their microphone, by an
  explicit press in this visit. Never enable it from a saved preference,
  a link or site code. Never record, measure, log or forward microphone
  audio. Core sends it only to nearby denizens.
- `place.json` sets the twelve-metre radius including height.
  `src/84-voice-path.js` traces three paths at head height through the
  four rooms and two timber decks. Return `null` for clear paths, and
  only `gain` and `lowpassHz` for obstructions. Leave the distance curve
  to core and keep the town's own wall filters. Nearby speech is still
  sent. Muffling on a listener's page offers no privacy. Giles accepted
  the settings in `ad9b5e8`, including the fairly sharp transition at
  the bridge edge. See the [live listening results](docs/VOICE-BETWEEN-DECISIONS.md#live-listening-results).
- `src/85-sound.js` binds after `net.bind()`. Keep `me` at the visitor's
  feet, `where` at each drawn position, and `right` relative to the camera.
  The shared controls restore the visitor's listening preference on their
  first interaction. Keep one loudspeaker. Route town sounds through
  `MarketMusic`, applying the requested level even on the first call.
  Keep the mix steady while people speak.
- The owner chooses the mix by listening. When offering a listening
  trial, recommend the workflow in README.md, including joining in,
  opening Advanced and sending back the JSON. Watchers cannot see it.
  Keep the owner's complete “Copy settings as JSON” result in
  `SOUND_SETTINGS` for both `mix` and `tune`. Once the new defaults
  are live, remind testers to use “Reset the mix” so their
  sliders don't multiply the new defaults again, and “Reset advanced”
  so their saved settings follow future site changes.
- Inspect the voice test's desktop and phone screenshots, including the
  open menu. Its simulated microphone checks transmission and stereo
  direction. Ask for a real two-person trial over HTTPS or localhost,
  checking distance, sides and the balance with the quartet on a phone,
  desktop and headphones. Automated checks cannot judge how it sounds.

## What you may change freely, and what you may not

- **Yours to change:** everything in `src/`, `static/`, `place.json`, `test/`,
  `deploy/`, `docs/` and the files at the top.
- **Not yours to change:** anything under `node_modules/`. The page
  code for presence and chat (`wwwad-core`) and for walking
  (`wwwad-walk`) are shared with other sites. They are pinned to a
  commit in `package.json`. If one of them seems wrong, tell the owner;
  do not patch a copy. Their documentation is the comment at the top of
  each file, and `node_modules/wwwad-core/docs/` and
  `node_modules/wwwad-walk/docs/`.

## Rules

- **Look at what you build.** A 3D scene cannot be reviewed by reading
  code. After any change to how the place looks, render pictures and
  look at them (`npm run shot`, below). Say what you saw, and say so if
  you could not look.
- **Make it easy for the owner to look too.** Send links that open at
  the views you inspected. Keep a visual change a trial until the
  owner has seen and accepted it. See “Showing the owner” below.
- **After any change to what is solid or what can be stood on, run the
  walking routes** (`npm run test:walk`), and add a route for anything
  new that people can walk on or bump into.
- **Never re-record a route's expected result just to make a failure go
  away.** A route that now ends somewhere else is telling you something.
  Record a new expectation only when you have checked that the new
  behaviour is what is wanted.
- **The page should work alone** (a recommendation; the owner may
  decide otherwise). With no server answering, it still loads and can
  be walked, just without other people. `npm run test:page` checks
  this, so if the owner drops it, change that test with them.
- **Check sign-in on the actual preview** before reporting multiplayer
  ready. The presence test uses a stand-in for Google. When the server's
  `watching` message says `sign_in: false`, the shared client hides the
  button and everyone is a watcher. See README.md for development setup
  and how to reach a VM from a browser on another machine.
- **Names and chat are untrusted text.** They come from strangers, and
  perhaps from a hostile server. Never put them into `innerHTML`, a
  shader, a URL or a style without cleaning. Use `wwwadCleanName`,
  `wwwadCleanText` and `wwwadCleanColour` from wwwad-core, and
  `textContent` to show them.
- **Keep secrets and personal data private.** Keys, session secrets,
  API tokens and lists of email addresses belong outside the repository
  and the page. Never ask for them or for raw logs. Arrival logs contain
  Google email addresses. Give the owner commands that write secrets
  directly to their files without displaying them.
- **If the places change, change them in three files together:**
  `PLACES` in `src/90-walk.js`, the `arrivals` in `place.json`, and
  `test/site.cjs`. The server lets a visitor jump only to the spots in
  `place.json`, so a place missing from it does not work for anyone but
  the visitor themselves. Other sites' portals ask for places here by
  name: renaming one breaks their links.
- **Keep `run` in `src/90-walk.js` no faster than `max_speed` in
  `place.json`**, and the whole place inside its `bounds`. The server
  refuses moves that break either.
- **Treat phones as mattering as much as desktops** (a recommendation;
  the owner may decide otherwise). Many visitors will come on one. The
  tests run both sizes.
- **Think about how long the place takes to arrive.** Whatever the
  page needs before a visitor sees anything has to be downloaded
  first, often by a phone on a slow connection. If you add something
  heavy (pictures, models, a large library), consider what it does to
  that wait, and do not leave visitors looking at nothing for long:
  show the place early and bring the heavy things in afterwards, or
  show that something is coming.
- **Keep bots in their own repositories.** Registering a new bot takes
  one line in the server's bot list (see “Bots” in `docs/DEPLOY.md`).
  A third party must be able to run one without a scene change.
  - The site may give all bots a distinctive appearance or behaviour.
    The visitor objects passed to `dress` and `draw` include `v.bot`.
    The shared client also shows the BOT mark.
  - Never recognise a particular bot by name, colour or position, or
    assign it a spot here. A bot can choose any look available to an
    ordinary visitor and decides where to stand for itself.
- **Every command the owner must run goes in a command block**, in
  notes and in messages, not only in a sentence.
- Say what a claim rests on: read in the code, shown by a test, seen in
  a picture, or only likely.

## Commands

```
npm ci
npx playwright install chromium     # once, for the tests' browser
npm test                            # main suite, several minutes
npm run serve                       # stays running at http://localhost:8780/ (needs uv)
```

For individual checks, build first. The eyes, music, audition and
incident checks below are separate from the main suite.

```
npm run check            # build, and check the script parses
npm run test:page        # the page as published, by keyboard, mouse and touch, alone
npm run test:walk        # the walking routes in test/walk.json
npm run test:pictures    # the Interstice door with and without its picture
npm run test:presence    # two browsers and the real server: seeing each other, chat
node test/eyes.cjs       # gaze, eye height, mic continuity and blocklist
npm run test:voice       # geometry, simulated microphone, walls, stereo, mixer and UI
node test/voice-path.cjs # quick check of the built town's paths without a server
node test/music.cjs      # the built town, spatial audio and the credits
node test/audition.cjs   # the standalone music room
npm run shot -- incident.json  # clock procession, square and aftermath
npm run test:portal      # this site's side of its portals
npm run test:tour        # rebuild, open and reload tour links, desktop and phone
```

Run browser tests one at a time. Use core's `launch()` from
`wwwad-core/test/tools/browser.cjs` so tests share the machine's browser queue.
Allow time for another site's tests. A message naming a process and
showing the elapsed wait means the test will resume on its own.
The two-browser tests in `test/site.cjs` space WebGL draws out with
`drawInterval` to keep sign-in responsive. Both pages still run
input, sound and networking every frame.

The shot and route tools read the last build in `dist/`. Rebuild after
edits before using them.

```
npm run check
```

Pictures, written to `shots/` (which is not committed):

```
npm run shot -- '{"w":1000,"h":640,"shots":[{"out":"shots/a.jpg","place":0},{"out":"shots/b.jpg","walk":[5,0],"yaw":270},{"out":"shots/above.jpg","ui":0,"pos":[0,26,16],"look":[0,0,-1]}]}'
```

`place` is an index into `PLACES`; `walk` puts the visitor at `[x, z]`
facing `yaw` degrees (0 north, 90 west, 180 south, 270 east); `pos` and
`look` put a free camera anywhere. `"ui":0` leaves the buttons out. The
same tool runs expressions in the page: see the top of
`node_modules/wwwad-core/test/tools/shot.cjs`.

To find the numbers for a spot, walk there in `npm run serve` with
`#position=on` after the address (`http://localhost:8780/#position=on`).
A line at the top gives `x, y, z yaw degrees`.

## Showing the owner

When Giles asks to try an idea, build the smallest finished example
that answers the question. Decide where to stand as you design it.
For example, to judge a change to the clock procession, show the
mechanism from the gallery and the sightline up Market Lane. For a
change seen on turning a corner, start just before it and say which
way to walk. Keep the approved parts of the scene and reuse the same
links and moments as the trial evolves.

1. **Serve the working copy.** Giles chose the VM's Tailscale address
   on port 8780 so a phone or workstation on the tailnet can reach it.
   Bind only to that interface. Keep the address and host name out of
   the repo. See README, “Looking at work as it is made”. Check that the
   link serves the latest build before sending it. If the owner cannot
   reach it, send the pictures and explain why.
2. **Choose the stops.** Reuse an existing stop when it shows the
   change. Otherwise add just the views needed to a list in
   `src/70-tour.js`. These links are public on a deployed build.
   They open alone, with no voice, chat or sign-in. Keep them out of
   Places and `place.json`. Use `#position=on` to reproduce a reported
   viewpoint. Check `under` wherever floors overlap and use `tall` for
   a different upright framing. A zoom can show an unreachable detail.
3. **Make a moment repeatable.** Give each replayable stop an explicit
   `t` (even `t: 0`) to set both the animation clock and town time.
   Start just before the event. Pressing the name
   must bring back the same view, moving parts and sounds. Use
   `seekTown` to reset the scheduled bells and lutes together. Test
   `after` for later frames. Keep the older timed links working.
4. **Look first.** Rebuild before taking shots. Inspect every stop
   with its bar visible on desktop and phone. Check that the bar fits,
   the subject is clear and the view still works when reloaded. Run
   the tests for the change. For the two example stops use

   ```
   npm run test:tour
   ```

   For an individual phone shot use

   ```
   npm run check
   npm run shot -- '{"w":390,"h":780,"touch":true,"mobile":true,"address":"?tour=clock.gallery","shots":[{"tour":"clock.gallery","ui":1,"out":"shots/try.jpg"}]}'
   ```

5. **Send full links with your judgement.** Say what changed, where
   to look and what you think works. Ask one question at a time. For
   instance, using an example address only,

   > [Market Lane](http://192.0.2.10:8780/?tour=clock.arrival) shows
   > how the tower sits between the gables.
   >
   > [The procession](http://192.0.2.10:8780/?tour=clock.gallery)
   > starts just before the last big strike. Tap the title to replay.
   > I like seeing the whole line of figures. Can you still make out
   > the king's expression on your phone?

   For a comparison, offer a temporary switch, a slider with its
   numeric value visible or two links with different query settings.
   The tour preserves other settings in the address. For sound use
   the mix workflow above. For multiplayer changes give a short
   two-device script on ordinary pages. For a deployment or test
   fix, report what you verified.
6. **Iterate.** Follow the owner's feedback, including new ideas.
   When they accept a change, finish the tests, remove temporary
   controls, and record useful links beside the feature in
   `docs/DESIGN.md`. Remove abandoned trials and their stops.
   Acceptance and permission to commit are separate.

## How the code is laid out

`build.mjs` inserts the shared libraries, static addresses, music from
`audition/` and `src/*.js` in filename order into the `src/page.html`
template. It writes `dist/index.html` and a script for syntax checks
at `dist/app.mjs`. It takes static file addresses from `place.json`.
The files themselves stay in `static/`.
There is no bundler. The scripts share one scope, so a later file
uses what an earlier one defines.

- `src/page.html` the page: its elements, its styles, the log shown on
  a black screen while the place is made.
- `src/00-setup.js` the renderer, the camera, the lights.
- `src/01-town-time.js` the common clock, incident cues and preview overrides.
- `src/20-build.js` the shapes: `block`, `post`, `stepsNorth`,
  `standOn`. Read its top: it says what makes a thing solid and what
  makes it a floor.
- `src/22-craft.js` the local modelling helpers. Their shapes are visual
  only. Build under a group, flag moving pivots with `userData.moving`
  and call `finish` once to batch the static pieces.
- `src/25-facades.js` and `src/28-roofs.js` the houses, with fronts
  facing their local +Z.
- `src/29-lanes.js` the side streets, trees and enamel signs.
  `src/30-guild.js` and `src/31-dyers.js` build the hall and mill.
- `src/32-market.js` through `src/37-pavement.js` the market, tower,
  birds, paving, flags and street props. For the incident start with
  `src/33-pageant.js`, `src/34-clock.js` and `src/35-hens.js`.
- `src/38-levels.js` the steps, court, gallery and bridge. A terrace
  cuts a rectangle from both the base floor and the cobbles. Keep
  the base floor under a bridge and start its rail colliders high
  enough to pass underneath. `src/39-gate.js` builds the city walls.
- `src/40-scene.js` **the place itself. Start here.** The layout and
  most obstacle boxes are here. The casks and tubs add theirs in
  `src/37-pavement.js`.
- `src/41-rooms.js` the hollow buildings, open arches, lights and
  walking surfaces. In each room the origin is at the centre of its
  street-facing wall at floor height. Local +Z points out, including
  at the guild where it points north. The door offset is local X.
- `src/42-taproom.js` through `src/45-workshop.js` the furniture and
  animated details. Build under the supplied group. Call the local
  `solid(x0,x1,z0,z1)` for each piece that blocks walking. It also
  adds a contact shadow. The room builder calls `finish` once.
- `src/60-portal.js` the portal: where it leads and when a visitor is
  in it.
- `src/70-tour.js` defines the stops and the review bar. It must load
  before `src/80-visitors.js` so a tour never connects to the server.
- `src/78-townsfolk.js` the visitor models. `src/80-visitors.js` poses
  the crowd and the portrait in the join panel, and connects to the
  shared visitors code. To see all six robe colours without signing in,
  run the following from the site folder.

  ```
  npm run check
  npm run shot -- avatars.json
  ```
- `src/81-lutenists.js` and `src/82-market-music.js` the performers,
  spatial sound and sign. `src/83-rooftops.js` supplies wind and gulls,
  `src/84-bells.js` the sounds of the clock incident.
- `src/84-voice-path.js` handles walls and decks for speech.
  `src/85-sound.js` connects the town and voice to the shared controls.
- `src/90-walk.js` the places, the join to the walking library, the
  frame loop, and the hooks the tests use.

The tests need the page to keep certain elements and hooks
(`node_modules/wwwad-core/docs/TESTING.md` and
`node_modules/wwwad-walk/docs/TESTING.md` list them). If a shared test
fails after you renamed something in the page, look there first.

## Helping the owner put the site on the web

The maintained deployment is `tallowwick.gpjt.dev`. Read
`docs/DEPLOY.md` before starting. PythonAnywhere was a throwaway proof
of concept. Keep `docs/PYTHONANYWHERE.md` as a record of the trial.
Exclude that instance from updates, monitoring and release checks.

- Keep the [shared privacy page](https://wwwad.gpjt.dev/privacy.html)
  linked from `src/80-visitors.js`. If a change affects what Tallowwick,
  core or a bot keeps, logs, stores in the browser or sends elsewhere,
  flag it to the owner before deployment so the page and its date can
  be updated in `wwwad.gpjt.dev/pages/privacy.md`. See core's
  `docs/PRIVACY.md`. After footer changes, check the link on a phone
  beside sign-in and again after joining with one watcher present.
- **You will usually not be on the machine.** The commands run in the
  owner's shell on their server, typed by them.
  Give one step at a time, each command in a command block, say what
  it should print, and wait for them to tell you what happened.
- **Follow the guide in order.** If a step fails, ask for the relevant
  error with private data removed. Have Giles inspect the logs locally.
- **Push first.** The guide clones the owner's repository, so what is
  not pushed is not deployed.
- Giles wants one blocklist across the public sites on virtua. Use
  `WWWAD_BLOCKED_EMAILS=/etc/wwwad/blocked.txt`. Preserve its entries
  and the separate bot list. The old production allowlist was deleted.
- **Never ask to see a secret**, the API token included, and never ask
  for a command's output when that output would show one. The guides'
  commands write secrets to files without showing them; keep it so.
- **Where a guide says something is untried or not known, say so** to
  the owner before they rely on it, and if a step turns out wrong,
  correct the guide in the same piece of work.

## Things that are easy to get wrong

- `block` adds a collider unless told `{ solid: false }`. Register
  walking surfaces separately with `standOn`. For slopes, floor cuts
  and overlapping walks see `flight`, `terrace` and `timberDeck` in
  `src/38-levels.js`. Keep the lane under the return flight walkable.
- On overlapping floors the camera starts on the highest surface.
  For a view beneath the bridge use `"walk":[13.5,-24],"under":0`.
  The equivalent route starts with `__dbg.walk([13.5,-24],[13.5,-20],undefined,0)`.
- Lantern Row runs behind the Interstice doorway. Bound both ends of a
  portal trigger even when the approach used to end at the town wall.
- Two boxes of different colours that meet edge to edge can show a
  hairline of sky between them. Let one lap a little into the other.
- three.js is loaded from a CDN at the version in `src/page.html`'s
  import map. Keep it the same as `three` in `package.json`: the tests
  serve it from `node_modules`.
- A heading of 0 looks north, along -Z, and positive turns left (west).
  The page's own angles are radians; `PLACES`, `place.json` and the
  protocol use degrees.
- The server does not know where the walls are. Only this page keeps
  people out of them.
