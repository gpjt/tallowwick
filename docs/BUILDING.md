# Building the market quarter

Start with [the layout](../src/40-scene.js) and the [design notes](DESIGN.md).

The owner approved Market Lane's balance of timber grain and lightly
stippled plaster. Use Mildred's shop as the reference when extending
the town. Check new textures both close up and from across the square.

The Alchemist's Arms shares a wall with the Guild of Licensed
Intermediaries in the full town. The pub's “No affiliation with next
door” notice refers to Mildred's across the passage. Keep the notice
centred beneath the pub window without a pointing hand.
See [the town plan](town-plan.svg).

The pub, Mildred's, the guild office and the clock workshop are open.
Keep the tiny applicants' door on the market side of the guild closed.
Visitors enter from Guild Court on the floor three metres up. The
outdoor portal behind the fruit stall leads to the Interstice. Our
outgoing link asks for `tallowwick-door`. Keep “Interstice door”
(`interstice-door`) as the return point here, facing west out into
the square. It is intentionally absent from the Places menu.

## Floors, walls and headings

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

## The clock incident

Scheduled events can use the browser's clock independently of WWWAD.
Use `townTime()` in `src/01-town-time.js` for the quartet, hens and
municipal clock. The frame loop's elapsed time starts afresh on each
visit. See [timed previews](../README.md#catching-the-clock-in-the-act).
In a shot, `time` freezes town time and `t` sets the frame loop's clock.
A tour's `t` sets both, unless the shot overrides `time`. The large faces
show UTC. The incident starts on the hour. Keep the throw from the
upstairs pub window in Clock Wynd aimed at the main spindle.
