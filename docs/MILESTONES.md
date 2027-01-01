# What might Tallowwick do next?

**All new milestones are on hold.** On 1 January 2027 Giles confirmed
that we'll wait for the wider avatar work to finish. That includes
waiting on new interiors and townsfolk. Maintenance and template
updates can continue. See [the design notes](DESIGN.md) for what exists and
[production checks](DEPLOY.md#production-checks) for the latest deployment.

## Where to resume

1. **Custom avatars.** Core supports them. Giles has kept them off here
   for people and bots. Discuss how they fit the six existing characters,
   the portrait and the town's style before changing anything.
2. **Shared interactions.** Revisit the [simulation proposal](SHARED-INTERACTIONS.md)
   with Giles before the chickens, doors or objects below. Who can
   trigger a reaction, and how should a late arrival see it? No new
   protocol or service has been agreed.

The numbers below identify the original ideas. Only the clock incident
has shipped. The rest are possibilities to discuss.

## What we learnt from one visit

A visitor tried the closed doors, tried to kick a chicken and struck up
a conversation with the landlord. His favourite discovery was walking
among the Four Lutes. He called it “surround sound”. He could hear a
different player in each ear, and moving a few steps changed the balance.

That's one visit, but it suggests a useful question for each addition.
**What can someone discover just by moving closer, turning round or
staying a little longer?**

Give sounds a place of their own. A bolt should slide just beyond the
wood, a startled hen should carry her squawk away with her and a distant
bell should lead the ear up to the tower. Try each from two sides, near
and far. Keep the action readable with sound off and respect reduced
motion. Let curiosity do the work. Leave quests, inventories and
achievement lists aside for now.

## 1. Chickens with opinions

The hens already forage and scatter at the hourly crash. They ignore
visitors. Try a head tilt at a slow approach, a flap and a dash when rushed, panic
spreading through the flock and a cautious return when the visitor
stands still. Give the three hens different temperaments. One might
occasionally chase the visitor.

After this and the doors, invite someone back without telling them
what changed. See what they try twice.

## 2. Someone's in

Let a visitor knock on selected doors at close range. Try approaching
footsteps and a bolt, a barking dog, a shutter opening upstairs, or a
neighbour who knocks back in exactly the same rhythm. Persistence might
wear out a householder's patience. Some houses can stay quiet.

Keep the tiny Guild door closed. A hatch slides open, an eye appraises
the applicant and a small hand points firmly at “Use Guild Steps”.

## 3. Things within reach

Build on the musicians' sign. Make actions easy to discover with a
mouse, keyboard or touch, without getting in the way of looking around.

- **Guild office.** Pull ticket 999. With great mechanical ceremony,
  “Now serving” advances from 001 to 002.
- **Mildred's.** Start the apparatus and follow a bubble through the
  pipework. Will it manage a single cup of tea?
- **Clock workshop.** Wind the unfinished clock. Listen for the
  consequences somewhere overhead.
- **Pub.** Try a game of darts. Find out why the wall needs to heal.
- **Market.** Drop a penny into the hat. One player nods without
  missing a beat.

## 4. More people about the place

Try a trader rearranging apples, a porter struggling with a barrel,
a rug being beaten out of a window or a procession of Guild officials.
Let their work draw the eye into the quieter lanes.

The landlord, [Bert Shortmeasure](https://github.com/gpjt/bert-shortmeasure-bot),
already takes part in text chat in the pub. For a second conversational
character, try Mildred first. Ask her about the landlord's
disclaimer, then take her account back to the pub. A second candidate
is a Guild receptionist of impeccable manners and very little help.
Keep conversational bots in their own repositories. Anyone should be
able to bring a new character to town without changing the scene.

## 5. A municipal incident · complete and live

Giles confirmed the deployment of `b81de29`. The [clock incident](DESIGN.md#a-municipal-incident)
starts every hour on the UTC hour. Watch the councillors from the
gallery or stand in Clock Wynd to see the boot fly from the upstairs
pub window towards the clock spindle.

The clock and the Four Lutes use each device's clock to put visitors
at the same point in the performance, even if they arrive halfway
through. The [preview links](../README.md#catching-the-clock-in-the-act)
let you catch the incident without waiting for the hour. The
[solo tour](https://tallowwick.gpjt.dev/?tour=clock.gallery) replays it
from the gallery.

## 6. The Bleeding Rainbow

Give the walk to Dye Yard a destination inside the mill. Follow the
waterwheel's drive through a working dyehouse with drying racks,
pulleys, vats and some alarming levers. Explore whether a visitor could
choose a new robe colour here using the existing six swatches.
