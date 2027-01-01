# Shared interactions in Tallowwick

**Parked proposal from 20 December 2026.** See [where to resume](MILESTONES.md#where-to-resume)
before acting on any of this. Tallowwick has no simulation process or
`/world` endpoint. The diagram and message below describe one possible
experiment. No change to WWWAD has been agreed.

## What should two visitors agree on?

| Activity | What to share |
|---|---|
| Chimney smoke, pennants, washing | Nothing. Each browser can animate its own. |
| A performance, an incident at the clock | A timetable. Derive the current passage or pose from the time, including on arrival halfway through. |
| A hen fleeing a visitor, a knock at a door, the next Guild ticket | A decision and the resulting state. A timetable alone cannot tell us what somebody did. |

The [hourly incident](DESIGN.md#a-municipal-incident) already makes
the hens scatter on cue. It uses `townTime()` and needs no server
messages. The question below is how to react to a **visitor**.

Imagine someone running at a hen. Someone else, standing by the cheese
stall, should see it coming and hear the squawk grow louder. The runner
hears it recede. A customer in the pub hears the commotion through the
door. Someone arriving halfway through sees the same bird halfway there.
We can agree on the incident while each browser paints and mixes it from
its own point of view.

## A possible first experiment

Run one small simulation process alongside the site on the host. Keep
its code in this repository. Leave the existing WWWAD server, libraries,
bots, portal links and protocol alone.

```text
  Browser ─── /ws ────────────────────► WWWAD server
     │                                       ▲
     └────── /world ──► Town simulation ─────┘
                           one watcher on /ws
```

The simulation connects once to the local WWWAD server as an ordinary
anonymous watcher. The initial `watching` list and subsequent `join`,
`move` and `leave` messages give it the positions of people and bots
who have joined. Ignore appearances and chat. Watchers receive
anonymised figures and an ellipsis in place of each message.
The simulation would need no bot key or real names. It would
add one to the watcher count and occupy one watcher slot. Rebuild the
list on reconnect. Recheck watcher behaviour against the installed
`node_modules/wwwad-core/docs/PROTOCOL.md` before a trial.

Each browser keeps its usual WWWAD connection. A separate, optional
same-origin endpoint (working name `/world`) carries only Tallowwick's
simulation. Route it through nginx to the local process. For the hens
alone the browser only needs to listen. A second WebSocket would also
allow actions later. Decide on the transport when we try it.

The simulation owns three birds, their temperaments and enough of the
square's layout to plan clear routes. It decides when one gets a fright
and where it runs. Send the occasional change of plan, for example

```json
{
  "object": "hen-2",
  "action": "flee",
  "from": [2.1, 3.4],
  "to": [5.8, 1.2],
  "duration": 1.7,
  "started": 1781234567890
}
```

Here positions are illustrative X and Z in metres, duration is seconds
and start time is Unix milliseconds. A route may need intermediate
points. Browsers supply feet, wings, head turns and spatial audio. Send
a snapshot of ongoing actions on connection and reconnection. Include
server time to estimate clock differences and a sequence number to
reject stale updates. Skip expired sounds. If the service is absent,
keep the existing local foraging and the rest of the site working.
In-memory state should suffice for this trial.

## Decisions to come back to

- **Solo and offline views.** Keep [review tours](../README.md#looking-at-work-as-it-is-made)
  disconnected and replayable. Use the existing clock-driven hens
  when the simulation is absent.
- **Privacy.** Before any trial, consider what the service receives,
  retains or logs. Flag changes to Giles for the shared privacy page.

- **Invisible visitors.** WWWAD doesn't publish watchers' positions.
  The simplest proposal is to react only to denizens. Watchers still
  see the same events. Local reactions for a watcher would give them
  something to try but break agreement. Sending watcher positions
  would change privacy expectations and produce invisible pursuers.
  Decide this explicitly before building.
- **Why a bot is awkward.** A bot counts as a person, has a BOT mark
  and speaks the visitor protocol. That gives us no natural way to
  express flapping, alarm or a door opening. The scene must remain
  independent of individual bots.
- **Explicit actions.** A knock, lever, coin or ticket needs a request.
  A second connection doesn't prove which denizen is asking. Before
  accepting actions, decide how to bind it to a visitor, verify proximity
  and permissions, limit rates and resolve simultaneous requests. Never
  trust a browser's claim to another visitor's ID.
- **What belongs in core?** A future optional facility for site events
  and snapshots could reuse the authenticated connection. That would be
  a separate WWWAD design decision. Try the idea in Tallowwick and a
  second site before proposing a common contract.

For a trial, watch from the runner's browser, a second denizen's and a
watcher's. Join mid-chase, interrupt the simulation and reconnect. Check
that everyone agrees again, nobody hears old squawks and ordinary chat,
walking and portals work throughout.
