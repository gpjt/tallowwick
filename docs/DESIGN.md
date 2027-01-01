# Tallowwick

Tallowwick is a cartoon medieval fantasy city in warm late-afternoon
sunshine. It should feel as though the market has been going since dawn
and you've arrived just in time to see what the chickens have stolen.

The city takes itself very seriously. The buildings lean at physically
questionable angles. The municipal clock is unnecessarily complicated.
The touchstones for the humour are the early Ankh-Morpork novels and a
little Monkey Island.

See [Milestones](MILESTONES.md) for ideas on hold. To see the current
town, start on [Market Lane](https://tallowwick.gpjt.dev/?tour=clock.arrival).

## Agreed visual direction

Picture a gently curving street strung with purple and yellow bunting.
A flower cart catches the sun beside a blue plaster shopfront. The bend
hides most of the busy market square ahead, but above the roofs you can
already see the clock tower.

The original reference was a golden thatch and flower cart picture
in a temporary mood board. For a reference available in every checkout,
use the street view above and Mildred’s shop. Look closely at the grain
of the timber and the quieter stipple on the plaster, then step back
across the square. Keep that warmth and softness as the streets get
denser and more disreputable towards the centre.

- **Shape.** Give the buildings the character of a storybook illustration.
  Bow the roof ridges, let the plaster bulge between chunky timbers and
  project each upper storey further over the street. Mix golden thatch
  with brightly coloured roofs and crooked chimneys. From below, the
  eaves of opposite houses should sometimes nearly touch.
- **Colour and light.** Use saturated golden yellows, terracotta, dusty
  blue plaster and warm wood, with vivid purple accents. Let low sunlight
  pick out projecting windows, awnings and roof edges. Keep the deep
  shadows underneath cool and colourful.
- **Finish.** Aim for the feel of a carefully painted miniature. Use
  soft edges, substantial window surrounds and gentle variation across
  surfaces. Simple geometry works when the proportions and silhouettes
  are deliberate. Save fine detail for things people can walk up to.
- **Street views.** Alternate glimpses through absurdly narrow passages
  with the sudden space and bustle of the square. Use signs, washing
  lines and pennants to frame the view overhead. Judge the composition
  from a visitor's eye height.

## Life in the city

The market square is the social centre, crowded with stalls under
striped awnings. The municipal clock tower should help people find
their bearings above the jumble of roofs.

- **The Four Lutes** play Du Caurroy’s *Fantasie VIII* by the fish
  stall, with a hopeful hat for coins. Follow each part by walking
  along the rug. The open pub door lets the music through, while
  masonry muffles it. It should just carry to the clock gallery.
  The musicians play to town time even with the sound off. Visitors
  arriving together can compare what they hear from different seats.
- **The Guild of Licensed Intermediaries** has an imposing headquarters
  with a very small door and a notice directing applicants elsewhere.
- **The Alchemist's Arms** shares a wall with the Guild of Licensed
  Intermediaries. The pub's “No affiliation with next door” notice refers
  to Mildred's Practical Alchemy across the passage.
- **Mildred's Practical Alchemy** leans alarmingly. It has replacement
  windows, an assortment of luminous liquids and a reassuring sign
  reading “Under New Management (Again)”.
- **The Municipal Clock** has a rotating celestial sphere, exposed gears
  and four large faces that keep UTC. A little dial insists it is 4:52.

Make the city feel inhabited even when only one visitor is connected.
Hanging shop signs swing in the wind, pennants flutter, smoke drifts
from chimneys and chickens wander among the stalls. Leave evidence of
work in progress at street level. A half-unloaded cart or a ladder
left in an inconvenient place can tell a small story. Reward a closer
look with visual jokes, especially where civic pride meets practical
reality.

## The market quarter

[Open the illustrated town plan at full size](town-plan.svg)

![Market Square, the adjoining pub and guild, and two walks around the quarter](town-plan.svg)

This is a route sketch, with north at the top. The built quarter fits
inside walls roughly 67 metres apart. Follow the enamel street signs
for the actual turns. For exact positions use [the scene layout](../src/40-scene.js),
[upper walks](../src/38-levels.js) and [rooms](../src/41-rooms.js).

### The two notices

Face north from the market. From left to right, the view takes in
Mildred’s, the opening of Clock Wynd, the pub and the guild. Beneath
its window, the pub disclaims any connection with Mildred’s. Above
the guild’s tiny red door, a painted hand points to the Guild Steps.
Follow the hands up to the public entrance three metres higher.

### Finding your way

- **Arrival.** Start at the bend in Market Lane, with the flower cart
  on the left. The two gables frame the Municipal Clock. The little
  brass dial disagrees with the large one. The large one shows UTC.
  The six striped stalls sell fruit, fish, bread, cheese, candles and
  roses. Their prices and guarantees merit a second look.
- **The dyers’ walk.** Turn west along Crooked Lane and follow the
  pointing hand down into Dye Yard, 1.5 m below street level. The
  Bleeding Rainbow occupies the old mill. Pass the three steaming
  vats, climb out to the east and return along Clock Wynd. Take
  Pin Alley south from Crooked Lane for a shortcut to Market Lane.
- **The guild circuit.** Pass the two notices and round the east end
  of the hall. Climb to Guild Court. Cross the footbridge and descend
  to the clock. At street level the Cut passes under the bridge,
  around the north of the clock and through a timber arcade under the
  gallery stairs. Lantern Row leads south to Market Lane.
- **The gallery.** Climb the stairs west of the clock and double back
  at the landing. The outdoor gallery is nine metres above the street.
  Look between the roofs of the shops towards South Gate. Spires
  beyond the walls suggest the rest of the city.
  At the rail, gusts of wind and the occasional gull should be about
  as loud as the music drifting up from the stalls. Both fade with
  every step back down. Each flight accounts for half the change in
  volume, leaving the wind and gulls audible beneath the lutes in the square.

### A municipal incident

On the hour the clock attempts to strike. Five wooden
dignitaries emerge on a toothed ring and bow to the square. After four
strokes the little dial takes issue with the big one. The procession
backs up, the hands race and the mechanism jams. Listen for a last,
unrepentant ting as the figures retreat.

The gallery gets the best view of the mechanism. In the square the
clatter sends three hens flapping, rattles the shutters and prompts a
complaint from upstairs at the Arms. A sash opens onto Clock Wynd.
A boot arcs out, hits the spindle and drops onto the moving ring.

The music loops independently of the clock's hourly cycle. Both
use seconds since the Unix epoch on the visitor's device. Each browser
works out the current notes, positions and sounds, even on a late
arrival. This needs no WWWAD traffic. The hens' extra lap is part of
the performance. [Reactions to visitors](SHARED-INTERACTIONS.md) are
on hold. Wind and gull calls vary independently in each browser.

The two review stops in [the tour](../src/70-tour.js) show the tower
from [Market Lane](https://tallowwick.gpjt.dev/?tour=clock.arrival) and
[the procession from the gallery](https://tallowwick.gpjt.dev/?tour=clock.gallery).
Market Lane starts at zero, on the hour and at the opening of the
quartet. The gallery starts at 9.8 seconds,
eight seconds before the boot hits the spindle. Press either name to
replay. The figures, hens, clock and music follow the same local
preview time. Press × to return to the ordinary site.

### Four open doors

An open arch means you can walk in. The rooms fit inside the street
buildings, so you can see across the threshold in both directions.
The Places menu still lands visitors outdoors.

- **The Alchemist’s Arms.** The hearth faces the square. A portrait
  of the founder hangs above it. At the bar the antidote costs more
  than either beer. Someone has left a card game, two tankards and
  a pie on the window table. On the live site, join in and use text
  chat to talk to [Bert Shortmeasure](https://github.com/gpjt/bert-shortmeasure-bot).
  The landlord runs independently of the scene and is absent on solo tours.
- **Mildred’s Practical Alchemy.** A pair of patched glass boilers
  prepares a single cup of tea. Check the counter for the previous
  management and the replacement windows for the safety record.
- **Guild of Licensed Intermediaries.** The little door stays closed.
  Enter from Guild Court, where the carpet leads to Applications.
  The three counters, the mechanical stamp and the queue numbers
  tell you how much progress to expect.
- **Municipal Clock.** Follow Clock Wynd to the workshop under the
  tower. The repair bench and cuckoo clock face one another. Look
  past the swinging sun to the gear train and moon overhead.
  The gallery remains accessible by the outside stairs.

### Townsfolk

Give visitors adult proportions, a distinct profile and a neutral
resting expression. They wear a long travelling robe in their chosen
colour, with a jewelled clasp and a leather pouch slung across
the body. Some wear soft caps. A little road dust on the hems and cuffs,
scuffs on the boots and loose strands of hair suggest a day in the
market. A portrait in the join panel shows the outfit as you choose a
colour.

Each of the six robe colours picks a particular character, with their
own complexion, hair and accessories. Pink always gets the silver bun
and round spectacles, for instance. Changing your name keeps your face.
Anyone arriving through a portal with a different colour keeps that dye
and gets the character from the closest swatch. Watchers see the
anonymous names and colours supplied by the server.

Each visitor tips their head with their gaze and swings their arms
in step with their boots. Reduced motion disables the stride and blinking.
The camera follows the chosen character’s eye height. The face, hair,
glasses and hat turn together around the eyes. These are the town’s
own models. Custom avatars remain disabled for visitors and bots.

### Talking in town

Core places each voice relative to the camera and the other visitor's
drawn position. In the open, voices fade from full volume at 1.5 metres
to silence at 12 metres in a straight line. A story told in the pub
should come through the arch clearly. Step round the corner and the
wall softens the consonants. Masonry at the guild and workshop muffles
more than timber at the pub or Mildred's. At nine metres above the
street, someone at the gallery rail can still hear a faint voice over
the edge. Step back and the boards muffle it, as on the guild bridge.

Three paths at a common height of 1.68 m above both sets of feet give
the doorway a softer edge. That height stays fixed as the camera moves
between character eye heights, so swapping listeners and speakers
gives the same obstruction. The filters affect the voice and its echo.
Market stalls, furniture, sealed houses and stairs have no effect on
voices. Walls offer no privacy. The listener's browser still receives
nearby speech.
See the [accepted settings and listening route](VOICE-BETWEEN-DECISIONS.md).

The loudspeaker controls both the town and the people nearby. Each
has a separate slider. Keep the four lutes at their usual level while
someone speaks. People can draw closer to hear each other over the
music or step into a quieter lane. The microphone starts off on each
visit. It can stay open briefly through a change of name or colour.

### Portals and arrivals

Behind the fruit stall, a gilded armillary sphere marks the way to
the Interstice. The outgoing link asks for `tallowwick-door`. The return
link should ask for `interstice-door`, two metres in front of the portal
facing west towards the stalls.

The engraving in the door is a screenshot taken on 18 December 2026
from the live Interstice at `tallowwick-door`. To retake it, hide the
controls and use a 720 × 960 viewport, yaw 8°, pitch 13° and a vertical
field of view of 90°. This frames the stairs and globe inside an arch.
Save the result as a 384 × 512 WebP in `static/pictures/interstice.webp`.
While it loads, a second armillary floats above steps in a violet
arch. The way through stays open even if the picture never arrives.

| Place | View | In the menu |
|---|---|---|
| Market lane | North to the square, the starting view | Yes |
| Mildred’s shop | North-west towards the bottles | Yes |
| The pub | North-east towards both notices | Yes |
| Dye Yard | Across the vats to the mill | Yes |
| Guild Court | West across the bridge | Yes |
| Clock gallery | South over the market | Yes |
| South Gate | North along Market Lane | Yes |
| Interstice door | West from the illustrated portal beside the stall | No |

### Construction

- The browser makes the paving, painted wood, plaster finish and
  lettering.
- Buildings face local +Z. Their upper floors shear independently of
  their foundations. The same parts make up the surrounding houses.
  Grouping the static geometry of each building into a single mesh
  keeps the number of draw calls down. Timber has its own material
  group within that mesh. Align the grain with each beam before
  tilting the building, and keep the stippled plaster quieter than the
  woodwork.
- The sun casts a single cached shadow map. Moving parts, including
  the birds, pennants and signs, don't cast moving shadows. The hens
  have soft contact shadows and do not obstruct visitors. Reduced
  motion suppresses the parade and most street animations. The clock
  hands still tell the time.
- Steps have individual treads with a smooth walking slope. The
  street paving and walking floor share the same rectangular cuts.
  Multiple surfaces overlap at the bridge, the gallery and the arcade.
  The upper railings leave room to walk beneath them.
- Each interior has a timber floor, furniture shadows and four local
  light sources. The hearth light flickers with the flames. The rooms
  share a shader and the exterior wood and plaster textures.
- Tallowwick serves the 48 kB portal picture separately from its HTML.
  The view is available even when the Interstice is unreachable. Three.js is
  a separate download. Generated textures, geometry and the shadow
  map still cost time and memory on the device.

### Review and verification

The [walking routes](../test/walk.json) include both heights at the bridge,
both ways through the arcade, the full climb to the gallery, the
lower yard and the return lanes. Interior routes enter and leave all
four rooms and check the walls, workbenches, counter, stools, table,
fireplace and clock cases. Another check verifies that passing the
back of the portal on Lantern Row leaves the visitor in Tallowwick.

On desktop and phone, look for the tower between the gables, both
notices from the pub arrival and South Gate from the gallery. Check the
fire from the street, the guild's public entrance and the overhead gears.
See [the review workflow](../AGENTS.md#showing-the-owner) for pictures
and [production checks](DEPLOY.md#production-checks) for live results.
The owner has tried the town on a phone. Software-rendered tests alone
cannot establish frame rate on other devices.
