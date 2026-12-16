# The place

What this site is, and why it is built as it is. Keep it up to date as
the place changes: it is what the next person, or the next agent, reads
to learn what was meant.

## What it is

A walled courtyard, twenty metres square, open to a plain sky. At the
north end a terrace a metre and a half up, reached by a flight of
steps. A yellow wall and a blue pillar to walk round. In the east wall,
a doorway of moving colour: a portal to Amagasa Street.

Everything is a flat colour. There are no textures, by decision: this
is a template, and anything with a look of its own would have to be
torn out before the place could become something else. Each of the four
walls is a different colour so that a visitor always knows which way
they are facing.

## Places

| Name | Where | In the menu |
|---|---|---|
| Courtyard | the middle of the yard, facing the steps | yes; where visitors start |
| Terrace | on the terrace, looking back down | yes |
| Far corner | the south-west corner, looking across | yes |
| Amagasa door | just inside the portal | no: it is where a portal from the street would put people |

## How it is built

- The page draws the scene with three.js, from boxes and one cylinder
  (`src/20-build.js`, `src/40-scene.js`).
- Walking is the shared library `wwwad-walk`. It is given a list of
  colliders and a list of floors and knows nothing else about the
  scene.
- Seeing other people, their names, sign-in and chat are the shared
  code in `wwwad-core`, and so is the server. This site supplies how a
  visitor is drawn: a plain figure in their own colour.
- The steps are drawn as ten steps and walked as one slope.
- Under the steps and the terrace there is no floor, which is what
  keeps people out from under them.

## What has and has not been checked

Fill this in as you go: what the tests cover, what you looked at in
pictures, what has been tried on a real phone, and what nobody has
checked.

- The template's tests passed when it was made (December 2026), in
  headless Chromium at a desktop and a phone size.
- Nothing here has been tried on a real phone or a real graphics card
  by the template's authors beyond one test deployment.

## Decisions

Write down choices that someone might otherwise undo by accident: why a
wall is where it is, why a place is left out of the menu.

- The portal's place is left out of the Places menu so that portals are
  found by walking.
