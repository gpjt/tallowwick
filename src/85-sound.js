// Both paths use the owner's mix. Leave the defaults until a listening
// session, then paste the entire "Copy settings as JSON" result here.
const SOUND_SETTINGS = {};
const voiceRight = new THREE.Vector3();
let voice = null, sound = null;

function bindSound() {
  if (net.client) voice = wwwadVoice({
    client: net.client,
    me: () => [P.x, P.gy, P.z],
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
