// Join in, then open ?sound=tune. Copy the full JSON from Tuning before
// reloading (only the mix sliders persist). Both paths use the same export.
const SOUND_SETTINGS = {
  "backgroundPercent": 100,
  "voicesPercent": 100,
  "farEar": 0.5,
  "farDelay": true,
  "farDelayMs": 1,
  "reverb": 0.15,
  "reverbSeconds": 1.2,
  "reverbBright": 1700,
  "reverbDelayMs": 80,
  "reverbFar": 0.75
};
const voiceRight = new THREE.Vector3();
let voice = null, sound = null;

function bindSound() {
  if (net.client) voice = wwwadVoice({
    client: net.client,
    me: () => [P.x, P.gy, P.z],
    between: voiceBetween,
    where(id) {
      const v = net.visitors.get(id);
      return v ? [v.x, v.y, v.z] : null;
    },
    right() {
      camera.updateMatrixWorld();
      return voiceRight.setFromMatrixColumn(camera.matrixWorld, 0).toArray();
    },
    tune: SOUND_SETTINGS,
    changed: what => sound?.voiceChanged(what),
    notice: text => sound?.note(text),
  });
  sound = wwwadSound({
    buttons: $('sound'), box: $('soundBox'), buttonClass: 'chip', voice,
    mix: SOUND_SETTINGS,
    backgroundLabel: 'Town sounds',
    background: (play, level) => marketMusic.background(play, level),
    wake() {
      voice?.wake();
      marketMusic.wake();
    },
    closeOthers: closePlaces,
    refocus: () => canvas.focus({ preventScroll: true }),
  });
  $('placesBtn').addEventListener('click', () => sound.closeMenu());
}
