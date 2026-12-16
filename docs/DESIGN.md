# Tallowwick

Tallowwick is a cartoon medieval fantasy city in warm late-afternoon
sunshine. It should feel as though the market has been going since dawn
and you've arrived just in time to see what the chickens have stolen.

The city takes itself very seriously. The buildings lean at physically
questionable angles. The municipal clock is unnecessarily complicated.
The touchstones for the humour are the early Ankh-Morpork novels and a
little Monkey Island.

## Agreed visual direction

Picture a gently curving street strung with purple and yellow bunting.
A flower cart catches the sun beside a blue plaster shopfront. The bend
hides most of the busy market square ahead, but above the roofs you can
already see the clock tower.

The primary reference is the golden thatch and flower cart picture in
the temporary mood board, identifiable by the filename beginning
`0hqf2saFmNVtJ0oa`. Keep its warmth and softness as the streets get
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

- **The Guild of Licensed Intermediaries** has an imposing headquarters
  with a very small door and a notice directing applicants elsewhere.
- **The Alchemist's Arms** is a pub that has gone to considerable lengths
  to establish that it has no connection whatsoever with the neighbouring
  business.
- **Mildred's Practical Alchemy** leans alarmingly. It has replacement
  windows, an assortment of luminous liquids and a reassuring sign
  reading “Under New Management (Again)”.
- **The Municipal Clock** has several subsidiary dials, a rotating
  celestial sphere, exposed gears and two prominent faces that disagree
  about the time.

Make the city feel inhabited even when only one visitor is connected.
Hanging shop signs swing in the wind, pennants flutter, smoke drifts
from chimneys and chickens wander among the stalls. Leave evidence of
work in progress at street level. A half-unloaded cart or a ladder
left in an inconvenient place can tell a small story. Reward a closer
look with visual jokes, especially where civic pride meets practical
reality.

## Working proposals to test

The scale and street plan are still open. The aim is to give visitors
several routes worth exploring while keeping the place easy to learn
and quick to load on a phone.

- Try a dense neighbourhood roughly 70 metres across, with a market
  square around 22 by 26 metres. At the current walking speed of 2.7 m/s,
  a straight crossing of the neighbourhood would take about 26 seconds.
  Try the distances on foot before fixing the footprint or building count.
- Let lanes loop back to familiar landmarks. Explore changes of level,
  a raised guild court and a view over the rooftops. Suggest a larger
  city with distant spires, layers of roofs and streets curving out of
  sight. Which interiors visitors can enter is still open.
- Start with one corner where the market meets the alchemist's alley.
  Try three or four buildings, a stall, cobbles, a swinging sign, washing
  and chimney smoke. Check the sunny street, shaded passage and view
  back from the square on desktop and phone before extending the town.
- Compose streets and individual buildings by hand using reusable
  procedural parts. Measure download size, time until visitors can walk
  and rendering performance on that first corner before choosing how
  much detail to repeat.

The exact arrival view and portal locations remain open.

## Current implementation — The Courtyard

The checkout still contains the original template. The notes below
describe that baseline. Replace them as Tallowwick takes shape.

A walled courtyard, twenty metres square, open to a plain sky. At the
north end a terrace a metre and a half up, reached by a flight of
steps. A yellow wall and a blue pillar to walk round. In the east wall,
a doorway of moving colour: a portal to Amagasa Street.

Everything is a flat colour. There are no textures, by decision: this
is a template, and anything with a look of its own would have to be
torn out before the place could become something else. Each of the four
walls is a different colour so that a visitor always knows which way
they are facing.

### Places

| Name | Where | In the menu |
|---|---|---|
| Courtyard | the middle of the yard, facing the steps | yes; where visitors start |
| Terrace | on the terrace, looking back down | yes |
| Far corner | the south-west corner, looking across | yes |
| Amagasa door | just inside the portal | no: it is where a portal from the street would put people |

### How it is built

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

### What has and has not been checked

Fill this in as you go: what the tests cover, what you looked at in
pictures, what has been tried on a real phone, and what nobody has
checked.

- The template's tests passed when it was made (December 2026), in
  headless Chromium at a desktop and a phone size.
- Nothing here has been tried on a real phone or a real graphics card
  by the template's authors beyond one test deployment.

### Template decisions

Write down choices that someone might otherwise undo by accident: why a
wall is where it is, why a place is left out of the menu.

- The portal's place is left out of the Places menu so that portals are
  found by walking.
