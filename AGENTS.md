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
- **Template updates.** The last review reached “2 January 2027”
  (build checks and voice tuning) at
  [`0912cbf`](https://github.com/gpjt/wwwad-site-template/blob/0912cbf/CHANGES.md).
  Read every newer entry next time. Apply site changes by hand and
  [update the library pins](README.md#updating-the-shared-libraries)
  when the entry calls for it.
  Record the new review point after each update.
  Use `TEMPLATE-NOTES.md` for fresh feedback. Giles collected the
  [previous notes](https://github.com/gpjt/tallowwick/blob/f1e802c/TEMPLATE-NOTES.md)
  and asked us to remove the file.

This file is for any coding agent. If the owner gives you a rule for
this project, add it here briefly. Keep detailed instructions in the
relevant guide below.

The lead agent may use sub-agents at its discretion throughout this
project. The lead agent retains overall creative direction and
responsibility for the final result.

## Read the guide before you work on these

- [Showing the owner](docs/SHOWING.md) covers previews, tours and feedback.
- [Tests and pictures](docs/TESTS.md) covers shots, routes and staged visitors.
- [Building the town](docs/BUILDING.md) covers surfaces, entrances, headings and the clock.
- [Figures](docs/FIGURES.md) covers the six characters, portrait, eyes and gaze.
- [Public files](docs/FILES.md) covers the portal picture and optional music.
- [Sound](docs/SOUND.md) covers music, weather, the shared controls and voice.
- [Publishing](docs/PUBLISHING.md) covers working with Giles through [deployment](docs/DEPLOY.md).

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
- **Give deployment commands and checks only after the push succeeds.**
  Ask for commit and push approval in a separate message without
  deployment instructions. Give the first step when reporting the push.
- Say what a claim rests on: read in the code, shown by a test, seen in
  a picture, or only likely.
- **Only the visitor turns on their microphone.** They must have joined
  and pressed the microphone button in this visit. Never enable it from
  a link, saved preference or site code. Never keep, measure, log or
  forward microphone audio. Core sends it only to nearby denizens.
- **Never promise privacy the site cannot provide**, in the UI or the
  story. Denizens and bots receive town-wide text chat. Muffling or
  silencing speech on a listener's page still sends it to that browser.
  Anyone with a custom figure's address could fetch it if enabled.
- **Say that you cannot hear the result.** Giles sets sound levels,
  reverb and wall effects by ear. Automated tests cannot judge the mix.
- **Keep this file short.** Some agents load only the first 32,768
  bytes. `npm run check` warns above 26,000 and fails above 32,768.
  Keep rules here, move detailed procedures to `docs/` and link them
  in the list above.

## Decisions to preserve

- Use Mildred's timber grain and lightly stippled plaster as the reference.
  Check textures close up and across the square. Keep the pub notice
  centred without a pointing hand. It refers to Mildred's across the wynd.
  Keep all four rooms open and the tiny market-side Guild door closed.
- Preserve the six `DENIZENS` colour pairings, adult proportions, neutral
  faces, slightly worn hoodless robes and matching portrait. Keep the
  eye pivot and camera height aligned with the drawn character.
- Use `townTime()` for the quartet, hens and hourly UTC incident. Keep
  the boot flying from the upstairs pub window towards the spindle.
- Keep the Interstice portal usable without its picture. Bound both
  ends of its trigger. Keep `tallowwick-door` outbound and the west-facing
  `interstice-door` arrival here off the Places menu.
- **Everything listed under `static` in `place.json` is public.** Keep
  `assets/` and `audition/` out. Use `wwwadStatic`, match the nginx
  folders and test the preview. Keep the CC0 portal score and renderer
  with the MP3, separate from the quartet's CC BY-SA edition and credits.
- Keep the four lutes, wind and gulls on one loudspeaker. Start quiet
  until the visitor chooses sound. Keep the mix steady during speech.
  Keep the linked edition and credits on the musicians' sign. Check
  both pages after changes to the shared player.
- Core owns the sound controls, microphone and voice playback. Keep
  the 12 m radius, three reciprocal rays at 1.68 m, and only `gain`
  and `lowpassHz` for obstructions. Before changing sound controls,
  read “The page's side” in `node_modules/wwwad-core/docs/VOICE.md`.
  Use the complete approved mix JSON for both `mix` and `tune`. Inspect
  the phone and desktop screenshots and request a real listening trial
  for sound changes. See [Sound](docs/SOUND.md) for the tuning link
  and how to get the settings back before a reload.
- Keep the shared privacy link. Flag changes to data handling before
  deployment. Follow the deployment guide in order after the approved
  push. Give Giles one step at a time with expected results and wait
  for confirmation. Flag untried steps in advance and correct any
  errors in the guide. Preserve the shared blocklist and separate bot list.
  Exclude the archived PythonAnywhere instance from all release work.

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
npm run check            # build, check script syntax and AGENTS.md size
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

Run browser tests one at a time using core's `launch()`. Allow time
for the machine-wide queue. Rebuild before shots and walking routes.
Read [Tests and pictures](docs/TESTS.md) before recording a new route.

## Showing the owner

1. Build the smallest finished example Giles has asked to try. Decide
   where to stand as you design it. Reuse stops when possible.
2. Follow [the full review workflow](docs/SHOWING.md). Bind the preview
   only to Tailscale on port 8780. Keep the host and address out of Git.
   Set an explicit `t` for replay. Check each stop with its bar on
   desktop and phone, including reload and replay.
3. Send full working links with your judgement. Ask one question at a
   time. Use ordinary pages and a two-device script for multiplayer.
4. Iterate at the same views. After acceptance, finish the tests, remove
   abandoned trials and record useful links in [Design](docs/DESIGN.md).
   Acceptance does not authorise a commit or push.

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
  shared visitors code. For the six robe colours see
  [drawing visitors](docs/TESTS.md#drawing-visitors).
- `src/81-lutenists.js` and `src/82-market-music.js` the performers,
  spatial sound and sign. `src/83-rooftops.js` supplies wind and gulls,
  `src/84-bells.js` the sounds of the clock incident.
- `src/84-voice-path.js` handles walls and decks for speech.
  `src/85-sound.js` connects the town and voice to the shared controls.
- `src/90-walk.js` the places, the join to the walking library, the
  frame loop, and the hooks the tests use.
- `agents-size.mjs` checks this file's byte count during `npm run check`.

The tests need the page to keep certain elements and hooks
(`node_modules/wwwad-core/docs/TESTING.md` and
`node_modules/wwwad-walk/docs/TESTING.md` list them). If a shared test
fails after you renamed something in the page, look there first.
