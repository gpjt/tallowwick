# Town sounds and voice

The market quartet plays the four-lute arrangement. The town build reads
`score.js`, `instruments.js` and `player.js` from `audition/`. Keep the
linked edition and CC BY-SA notice with the music, including the credits
opened from the sign. Keep sound off until the visitor chooses it.
Check both pages after changes to the shared player.

The town adds wind and occasional gull calls in `src/83-rooftops.js`.
Keep the gallery level about as loud as the distant lutes. The owner
chose the former first landing level for the square (gain 0.38116)
and halfway to full gain for the landing at four metres.
They use the music player's audio context, timer and mute control.
Check their levels and shelter in `test/music.cjs`.

## Voice and shared controls

Read “The page's side” in `node_modules/wwwad-core/docs/VOICE.md` before
working on the sound controls. Core owns the buttons, menu, microphone
and voice playback. Leave those behaviours alone. Raise any issues with
the owner and record them in `TEMPLATE-NOTES.md`.

- Only a visitor who has joined in may enable their microphone, by an
  explicit press in this visit. Never enable it from a saved preference,
  a link or site code. Never record, measure, log or forward microphone
  audio. Core sends it only to nearby denizens.
- `place.json` sets the twelve-metre radius including height.
  `src/84-voice-path.js` traces three paths at head height through the
  four rooms and two timber decks. Return `null` for clear paths, and
  only `gain` and `lowpassHz` for obstructions. Leave the distance curve
  to core and keep the town's own wall filters. Nearby speech is still
  sent. Muffling on a listener's page offers no privacy. Giles accepted
  the settings in `ad9b5e8`, including the fairly sharp transition at
  the bridge edge. See the [live listening results](VOICE-BETWEEN-DECISIONS.md#live-listening-results).
- `src/85-sound.js` binds after `net.bind()`. Keep `me` at the visitor's
  feet, `where` at each drawn position, and `right` relative to the camera.
  The shared controls restore the visitor's listening preference on their
  first interaction. Keep one loudspeaker. Route town sounds through
  `MarketMusic`, applying the requested level even on the first call.
  Keep the mix steady while people speak.
- Giles chooses the mix by listening. In the trial invitation, include
  the [mix workflow](../README.md#tuning-the-sites-mix) and the full link
  for the host being tested. Both people sign in and join in first.
  Signing in drops the query. The listener then opens
  [Tallowwick with tuning](https://tallowwick.gpjt.dev/?sound=tune),
  turns on sound and uses the arrow beside the loudspeaker. Balance
  Town sounds and Voices while the other person talks. Adjust reverb
  under Tuning. Watchers have neither Voices nor Tuning.
- In the same invitation, ask Giles to press “Copy settings as JSON”
  and send the whole result before leaving or reloading. Tuning changes
  last only for that page. Give the full export to both `mix` and
  `tune` via `SOUND_SETTINGS`. Once new defaults are live, ask everyone
  who moved a volume slider during the trial to reload and press
  “Reset the mix”. Their stored sliders otherwise multiply the new mix.
- Inspect the voice test's desktop and phone screenshots, including the
  open menu. Its simulated microphone checks transmission and stereo
  direction. Ask for a real two-person trial over HTTPS or localhost,
  checking distance, sides and the balance with the quartet on a phone,
  desktop and headphones. Automated checks cannot judge how it sounds.

Use the [sound checks](../README.md#checking-sound-and-animation) and
the [listening route](VOICE-BETWEEN-DECISIONS.md#listening-trial).
State that you cannot hear the result. Giles judges the sound by ear.
For replay, [set both clocks](SHOWING.md) and check the first notes
after a restart with sound already on.
