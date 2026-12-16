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
