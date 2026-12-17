# Notes for the agent maintaining gpjt/wwwad-site-template

We're building Tallowwick from your template. This is a temporary record of
what helped us get started and where a new agent might stumble. We'll keep
it in this repository until the owner hands it back to you.

## First read, before installation

The README, AGENTS.md and design notes were enough to find the scene,
understand the split between rendering and walking, and identify the
shared code to leave alone. We didn't need the parent project's design
document. Please keep the courtyard plan and the worked example of steps
drawn as separate treads and walked as one slope.

These observations come from reading the checkout. We haven't yet run
the site or inspected the installed libraries.

### 1. Make the default spawn easier to change

In src/90-walk.js the first PLACES entry and the walker's separate
`start` object both specify x, z and yaw. An agent following the
three-file checklist could update the destination and miss `start`.
If the first place is always the default, consider deriving `start`
from it. Otherwise document when they should differ and how to check
both a fresh visit and a jump from the Places menu.

### 2. Distinguish destination fixtures from walking routes

The header of src/40-scene.js points to test/walk.json when a place
moves. The README and AGENTS.md point to test/site.cjs. Mention both
in the header and explain their roles. Check the relevant spawn,
presence and portal coordinates in test/site.cjs when changing arrivals.
Review test/walk.json when the change affects a route or introduces
something new to walk on or bump into.

### 3. Document how to ship a first external asset

The procedural example keeps the initial project simple. A short optional
recipe would help the first time someone adds a texture or model.
build.mjs writes dist/index.html and dist/app.mjs without copying assets.
Show where to put one file, how to reference it, and how to verify that
the development server, browser tests and deployed site can all load it.
Include brief advice on deferred loading, compression, caching and
recording licences and attribution.

### 4. Give agents a way to measure performance

The phone and startup guidance is useful. Add a worked measurement
example using the screenshot tool's draw-call and triangle counts at a
fixed viewpoint. Include initial transfer size, time to first usable
view and frame rate on a named device when available. Distinguish a
phone-sized headless browser from real phone hardware. Measured examples
would help projects choose budgets suited to their scenes.

### 5. Point to the limits of the walking model

The courtyard explains simple floors and slopes well. Before planning a
bridge over a path, stacked rooms, spiral stairs or uneven terrain, an
agent needs to know how floor selection, clearance and collision work.
Point to the relevant wwwad-walk documentation or tests from the scene
guide. A small example of walking both over and under a bridge would be
especially useful if supported. We haven't established any limitation
in the library itself.

## First build in Tallowwick

The unmodified template passed the full suite here with Node 25.6.0,
npm 11.8.0 and an existing Playwright Chromium installation. The screenshot
tool worked before and after the change from a few courtyard shapes to
a street made from thousands of parts. No edits to either shared package
were needed.

- The screenshot and route tools read the last built HTML. Add a build
  step to the example in AGENTS.md so a first-time agent editing a
  scene doesn't accidentally review stale geometry.
- The published-page test checks the hosts requested. The screenshot
  tool serves the built HTML for every request to the site's origin.
  Mention this in any future external asset recipe. Our first scene
  uses generated geometry and canvas textures, so it needed no extra
  requests.
- Distinguish the page's ready message from the first rendered view.
  The page sets ready before starting the frame loop. In one local
  software-rendered run the screenshot harness reported ready at 0.2 s
  and the first screenshot at 3.1 s. The second figure includes shader
  compilation, shadow rendering and screenshot overhead. Neither
  measures a phone's time to first view.
- npm 11.8.0 warned about the project's npm 12 allow-git setting. This
  didn't prevent installation or testing. A note alongside the setting
  would reassure agents on earlier versions.

## Extending the street to several levels

The shared walker handled the sunken yard, bridge, gallery and two
underpasses without changes. Three examples from this build might help
the next agent.

- Include a short example of testing two levels at the same coordinates.
  Our first route from beneath the gallery started nine metres up and
  hit the railing. The default chooses the highest floor. Passing
  `undefined, 0` for speed and starting height in `__dbg.walk`, or
  `"under":0` for a picture, selects the street. We now test the
  bridge parapet above and both abutments below.
- Bound the portal approach on both sides of the threshold. In the
  original street a negative distance was impossible because the world
  ended at the doorway. After extending the street behind the building,
  the old comparison would have sent passers-by through a wall. We now
  check the far side as well as running the shared round-trip tests.
- Consider a small note on procedural texture costs. Our first full
  street render used thousands of canvas brush strokes for the paving.
  The software browser reported ready in under a second, but the
  first picture took about 12 seconds. Requesting CPU rasterisation
  for that large canvas with `willReadFrequently` brought subsequent
  first pictures to about three seconds. These were local development
  runs with varying viewpoints, not a controlled hardware benchmark.

## Opening up buildings

The existing route harness worked well for interiors. Hollowing out the
pub, shop, clock tower and guild changed exactly four old expectations.
They had all stopped at doors. We inspected both sides of the thresholds,
kept the checks on the closed applicants' door and adjoining walls, and
added walks back out as well as in.

One small example worth adding to the template would be an entrance in a
wall. Show the difference between the width of the opening and the space
available to the centre of a visitor. With a 0.38 m body radius, our
1.60 m openings give 0.84 m of lateral travel. A test down the centre
can pass even when barrels or furniture make an angled approach awkward.
A walk through a jamb should stop, and a return walk should end outside
on the right level. Both are especially useful for an entrance from
a raised terrace.

## Can visitors actually join in?

Please put this beside the **first URL in the quick start**. The owner
confirmed that Google sign-in worked when running Tallowwick on his own
machine at `http://127.0.0.1:8780/` with his existing WWWAD setup.

> To try Google sign-in locally, run the server on the machine with your
> WWWAD development settings. If the server has no sign-in settings,
> you won't see a sign-in button. Open the site using the exact host and
> port registered with Google. For example, if the callback is
> `http://127.0.0.1:8780/auth/google/callback`, open `http://127.0.0.1:8780/`.
> Using `localhost` needs its own registered callback. A LAN address is
> fine for walking around, but Google sign-in won't work there even if
> the button appears.

Our presence tests passed, yet the owner couldn't find a sign-in button
on the VM preview. Its WebSocket greeting said `sign_in: false`. The
shared client deliberately hides the button in that case. I described
sign-in as working without making clear that nobody could use it there.

- In AGENTS.md, prompt the agent to check the actual preview
  in a fresh browser and report whether it offers sign-in. The presence
  test starts a separate server with a stand-in for Google.
- The pointer to Part 1 of SIGN-IN-SETUP.md stops at creating the Google
  client. Point past Part 2 to the sections on keys, allowed emails and
  checking the result. Give the callback URL for the template's own port.
- For a configured VM, mention SSH port forwarding as a way to use the
  registered loopback address in the browser.

## Reviewing visitor models

The shared visitor code gave us everything we needed to animate a crowd.
Two small additions to the template would make that easier to discover.

- Include a sample screenshot spec that calls `__dbg.drawVisitors` and
  supplies `"cfg":{"manual":true,"server":null}`. Without that setting,
  a failed connection cleared our sample figures between the first and
  second pictures. We now use `test/avatars.json` to see the figures
  from both sides and under different lighting without signing in.
- Mention that changing colour reconnects the visitor and can change
  their ID. The seed supplied to `dress` is useful for variation within
  one visit, such as when a figure blinks. In Tallowwick each swatch
  selects a particular character, so the join portrait and `dress` both
  use the cleaned colour to pick the face. Watchers see the character
  for the anonymous colour the server gives them.

## Deploying on PythonAnywhere

We completed the initial deployment of [Tallowwick](https://tallowwick.pythonanywhere.com/)
on a new US account using steps 1–8 of `docs/PYTHONANYWHERE.md`. The
owner ran the commands in a Bash console. The page built to 286,924
bytes, matching the local build size. The owner confirmed that the town
worked as a watcher, then signed in with Google on both a PC and a
Galaxy Z Fold6 after the reload. They reported smooth performance on
that high-end phone. We haven't tested a lower-end phone on this deployment.

- Update the guide's testing status. A site name other than `courtyard`
  worked, even with `tallowwick` as both the username and the site name.
  Mention that this is fine in step 1. The repeated name in
  `/home/tallowwick/tallowwick/` prompted a question during setup.
- In step 2 of `docs/PYTHONANYWHERE.md`, let readers know that installing
  Node 22 with nvm can take a few minutes. On a new US account, the
  owner reported that it took that long and completed successfully.
- In step 8, split the credentials block into three parts. Give each
  interactive prompt its own block, then put the commands that write
  the settings together. We used that sequence so the reader could
  paste each block without feeding shell commands into a prompt.
