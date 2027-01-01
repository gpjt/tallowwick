# Tallowwick’s visitors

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

The characters are built in [townsfolk](../src/78-townsfolk.js) and
posed in [visitors](../src/80-visitors.js). The head tips around the
eye line, with the hair, hat and glasses following it. The portrait
stays level. Character details follow the robe colour even when a
visitor changes their name. Keep an unfamiliar dye from a portal and
choose the face from the nearest swatch.

## Checking a figure

Use [the figure shots](TESTS.md#drawing-visitors) and the two-browser
checks in [the README](../README.md#checking-a-checkout). To compare
colours by hand, join in on both browsers. Watchers see an anonymous
name and a randomly assigned colour that can change on each rejoin.

Custom avatars remain disabled. The six local characters apply to
people and bots. Before considering a different policy, see
[where to resume](MILESTONES.md#where-to-resume).
