# Tests and pictures

See [Commands](../AGENTS.md#commands) for the suite and individual checks.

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

## Recording a walking route

Add a new expression to `test/walk.json` as a string without an
expectation. Decide where it should finish before recording it.

```bash
RECORD=new npm run test:walk
git diff -- test/walk.json
```

The tool checks the old expectations and writes the new ones only
if the old ones pass. Compare the results with the intended route.
`RECORD=all` overwrites every expectation, including broken routes.
Never use it to make a failure go away.

## Taking pictures

The shot tool writes to `shots/`, which stays out of Git.

```
npm run shot -- '{"w":1000,"h":640,"shots":[{"out":"shots/a.jpg","place":0},{"out":"shots/b.jpg","walk":[5,0],"yaw":270},{"out":"shots/above.jpg","ui":0,"pos":[0,26,16],"look":[0,0,-1]}]}'
```

`place` is an index into `PLACES`. Use `walk` to put the visitor at
`[x, z]` facing `yaw` degrees (0 north, 90 west, 180 south, 270 east).
For a free camera, `pos` is its location and `look` is the point it
faces. `"ui":0` leaves the buttons out. To run expressions in the
page, see the top of
`node_modules/wwwad-core/test/tools/shot.cjs`.

To find the numbers for a spot, walk there in `npm run serve` with
`#position=on` after the address (`http://localhost:8780/#position=on`).
A line at the top gives `x, y, z yaw degrees`.

For a repeatable preview with a tour bar, see
[Showing the owner](SHOWING.md). Use `under` to choose
[a lower floor](BUILDING.md#floors-walls-and-headings).

## Drawing visitors

To see all six robe colours without signing in, run these from the
repository root.

```bash
npm run check
npm run shot -- avatars.json
```

[This spec](../test/avatars.json) uses `__dbg.drawVisitors` and
`"server":null` to keep the figures in place. It exercises the town's
own characters and portrait. For gaze, eye height, microphone
continuity and the blocklist, run the [separate two-browser check](../README.md#checking-a-checkout).
