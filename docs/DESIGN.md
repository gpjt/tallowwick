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

## First playable study — Market lane

This is a test of the street-level look and scale before extending the
city. Market lane opens north into the square, with a flower cart on
the left and a fruit stall on the right. Look up between the gables
for the Municipal Clock. The little brass dial disagrees with the
large one. The gears turn, but neither dial tells real time.

Mildred's has a projecting round turret and a shelf full of potions.
The neighbouring pub has amber leaded windows and a conspicuous
disclaimer. Their doors are closed. Between them a narrow passage
reaches the tower door. There are no interiors, guildhall, elevated
walks or onward streets yet. The houses behind the arrival point close
off the study until we decide where to extend the city.

| Place | View | In the menu |
|---|---|---|
| Market lane | North to the square, the starting view | Yes |
| Mildred’s shop | North-west towards the bottles | Yes |
| The pub | North-east towards the disclaimer | Yes |
| Amagasa door | West from the illustrated portal beside the stall | No |

Keep the portal arrival off the menu so visitors can find the doorway
by walking. The Amagasa door name remains the same as in the template.

### Construction

- Everything in the street is made in the browser, including the
  paving, painted wood and plaster finish, lettering and the rainy
  neon alley through the portal. The temporary mood board is only a
  reference. The vending machines, Japanese signs and wet reflections
  are painted once. The longer streaks of rain move over them.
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
  motion freezes the street animations.
- Walking uses a single level floor and simple obstacle boxes. The
  walkable area fits inside a 20 by 26 metre rectangle. The tower
  and upper rooflines are scenery beyond the walking surfaces.

### Review and verification

The original template passed its full test suite before the rebuild.
The new routes in `test/walk.json` cover the square, lane, clock passage,
portal, stall, cart, barrels and planters. Desktop and phone-sized
Chromium renders show the tower above both shops and the lettering
at the shopfronts. The portrait view crops the ends of the street
at arrival. Walk or turn to see each shop in full.

The published-page tests exercise touch and desktop input without a
presence server. These use software rendering. We still need to check
frame rate and loading on real phones and desktop GPUs before scaling
up to a full neighbourhood.
