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
- The owner chooses the mix by listening. When offering a listening
  trial, recommend the [mix workflow](../README.md#tuning-the-sites-mix), including joining in,
  opening Advanced and sending back the JSON. Watchers cannot see it.
  Keep the owner's complete “Copy settings as JSON” result in
  `SOUND_SETTINGS` for both `mix` and `tune`. Once the new defaults
  are live, remind testers to use “Reset the mix” so their
  sliders don't multiply the new defaults again, and “Reset advanced”
  so their saved settings follow future site changes.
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
