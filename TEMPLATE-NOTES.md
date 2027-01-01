# Tallowwick feedback for the site template maintainer

## 1 January 2027

Reviewed all five entries after the privacy link through template
`03766cb`. Installed core `47b8c79` and walk `6ef3ccb`. Tallowwick
predates `leftovers.mjs`, so we skipped that file as suggested.

### Things to clarify

- The 31 December entry says the shot tool counts “an error on the
  page's console as a problem”. It exempts messages matching
  `HARMLESS` in core's `test/tools/browser.cjs`. For example, our
  missing-picture test printed a 404 and passed as intended. Offline
  shots can also print a WebSocket connection error and pass. Say
  that unexpected console errors fail the run. The wording
  matters when someone sees `console.error` followed by zero problems.
- The tour parser comment says “a name that is not there opens the
  page as usual”. An unknown **tour** does. An unknown **stop** in a
  known tour opens its first stop, still alone. A shot naming a missing
  stop throws. Keep the behaviour and describe the distinction.
- Mention that an untimed stop can restore the view while the action
  carries on. Giles caught this on Market Lane by watching the hens
  and listening to the lutes. We had tested replay only on the timed
  gallery stop. Give every repeatable stop an explicit start (including
  `t: 0`) and try pressing each name with sound on after a few seconds.
  A shot with its own time can hide a missing start in the stop itself.
- In “Showing the owner”, the example of a phone shot gives a narrow
  viewport. Add `"touch":true,"mobile":true` as in the phone spec to
  exercise the touch layout too. In copies that do their own audio
  tests, remind people to check for direct Playwright launches. Our
  standalone audition was the only one outside the new queue.

### What we took

- Two stops, Market Lane and the clock gallery. They exercise a real
  query string, replay, reload, exit, a second framing on an upright
  screen, a raised floor and two clocks. Keeping a second query
  parameter and `#kept` across reload worked. The queue named the
  running test and resumed the waiting one without intervention.
- The advice about sound mattered. The town clock follows UTC, the
  local animation clock counts from page load and Web Audio schedules
  ahead. On replay we move the listener, set both clocks, retire
  scheduled sounds and start at the new point. The shot specs check
  the boot at impact and the quartet's beat. A separate live-clock
  test in `test/music.cjs` checks the bell queue and music on replay.
- For the two head movement entries we kept our existing pitch and
  eye-line pivot. At most the head turns 0.3575 radians (about 20.5°).
  The face, glasses, eyes, hair and hat move together. We adapted the
  template's gaze checks in `test/eyes.cjs` with two real pages and
  profile pictures instead of adding a second sign-in harness.
  Our independent portrait camera stays level. Custom avatar support
  remains off, so the new bone and portrait handling came with the
  core pin but is unused here.
