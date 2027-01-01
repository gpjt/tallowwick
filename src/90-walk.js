// ===========================================================================
// Walking, and the frame loop. The body, the keys, mouse and touch, and the
// controls round the view (Places, Full screen, the hint, the joystick) are
// the shared library wwwad-walk. This file tells it about Tallowwick,
// draws each frame, and starts everything.
// ===========================================================================

// --- places -------------------------------------------------------------------------
// Where a visitor can be put: by the Places menu, by a link from another site, and when they first arrive (the first one).
// Each is: name, x, z, heading in degrees (0 = north, 90 = west, 180 = south, 270 = east), and how far they look up.
// place.json must list the same spots under the same names: the server lets a visitor jump only to those.
const PLACES = [
  ['Market lane', 0, 18.5, 0, 11],
  ['Mildred’s shop', -2.05, -3.1, 27, 7],
  ['The pub', 4.8, -2.5, 333, 7],
  ['Dye Yard', -25, -11.25, 12, 8],
  ['Guild Court', 22, -23, 84, 6],
  ['Clock gallery', 0, -19.35, 180, -9],
  ['South Gate', 0, 30, 0, 8],
  ['Interstice door', 8, 0, 90, 0],
];

// Discover the door by walking. Links from the Interstice can still ask for it by name.
const OFF_MENU = ['Interstice door'];

wwwadIcon($('placesBtn'), 'places');
wwwadIcon($('fsBtn'), 'fullscreen');
const walker = wwwadWalk({
  view: canvas, camera, colliders, floors, reduced: REDUCED, test: !!TEST,
  body: { radius: 0.38, step: 0.5, drop: 0.95, eye: EYES }, speed: { walk: 2.7, run: 5.6 },       // run must not be more than max_speed in place.json
  start: { x: PLACES[0][1], z: PLACES[0][2], yaw: PLACES[0][3] * PI / 180 },
  ground: (x, z, y) => groundAt(x, z, y),
  places: PLACES, offMenu: OFF_MENU,
  elements: { placesBtn: $('placesBtn'), places: $('places'), fsBtn: $('fsBtn'), hint: $('hint'), fade: $('fade'), joy: $('joy'), knob: $('knob') },
  canChat: () => net.present, openChat: () => net.chat.open(),
  onPlace() { standAside(); net.enter(); },                 // step aside from anyone already there, and tell the server
});
const { P, keys, placeAt, resolve, goTo, closePlaces } = walker;

// --- frame loop ------------------------------------------------------------------------
let lastT = 0, clock = 0, lastDraw = -Infinity;
function resize() {
  const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.fov = camera.aspect >= 1.2 ? 62 : clamp(2 * Math.atan(Math.tan(27.5 * PI / 180) / camera.aspect) * 180 / PI, 60, 84);       // keep the width of view on a tall phone
  camera.updateProjectionMatrix();
}
function update(dt) {
  clock += dt;
  for (const fn of animated) fn(clock, dt);
  if (walker.mode !== 'walk') return;
  walker.step(dt);                                         // move the body, and put the camera in its head
  net.frame(dt);                                           // tell the server where we are; ease the others to where they are; place their names
  marketMusic.listen();
  portalFrame();
}
function frame(t) {
  const dt = Math.min(0.1, (t - lastT) / 1000 || 0.016); lastT = t;
  update(dt);
  // Two software renderers can starve sign-in and audio. Space out
  // only their WebGL draws, leaving input, movement and networking live.
  if (!TEST?.drawInterval || t - lastDraw >= TEST.drawInterval) {
    showRooms(); renderer.render(scene, camera);
    lastDraw = t;
  }
  requestAnimationFrame(frame);
}

// --- starting ------------------------------------------------------------------------------
async function main() {
  window.__boot('three.js loaded, WebGL context ok');
  if (TEST) $('boot').style.transition = 'none';             // so that a test's picture, taken at once, does not catch the log fading out
  const pause = () => new Promise((r) => (TEST ? r() : requestAnimationFrame(() => setTimeout(r, 0))));       // let the log on the black screen be seen between steps
  const stage = async (label, fn) => { window.__boot(label + ' ...'); await pause(); fn(); };
  resize();
  await stage('laying the floors and raising the walls', () => buildScene());
  await stage('tuning the lutes', () => marketMusic.setup());
  await stage('lighting the portal', () => buildPortal());
  await stage('making room for visitors', () => buildVisitors());
  scene.updateMatrixWorld(true);
  walker.bind(); net.bind(); bindSound();
  addEventListener('resize', resize);
  if (window.ResizeObserver) new ResizeObserver(resize).observe(canvas);
  const arrival = tour ? {} : wwwadArrival();              // A tour has its own arrival and leaves the fragment alone.
  walker.startPlace = Math.max(0, PLACES.findIndex((p) => wwwadSlug(p[0]) === arrival.arrive));
  net.arrive(arrival);
  window.__boot('ready'); document.body.dataset.ready = '1';
  walker.land(walker.startPlace); canvas.focus({ preventScroll: true });       // straight in: there is no title card and nothing to press
  // A timed preview from the gallery looks at the clock instead of the town.
  if(preview!==null && arrival.arrive==='clock-gallery')placeAt(P.x,P.z,0,32);
  if (net.returning) { const [x, y, z, yaw] = net.returning; placeAt(x, z, yaw * 180 / PI, 0, y + 1); }       // back from signing in: put them where they stood
  if (tour) tourBegin();

  if (TEST) installDebug();
  if (!TEST || !TEST.manual) requestAnimationFrame((t) => { lastT = t; frame(t); });
  window.__ready = true;
}

// Hooks for the tests (node_modules/wwwad-core/docs/TESTING.md and node_modules/wwwad-walk/docs/TESTING.md say what they must be).
// Never set on the published page.
function installDebug() {
  window.__dbg = {
    get voice() { return voice; }, get sound() { return sound; },
    townTime, incidentTime, henPositions, voiceBetween, resolve,
    get clock() { return clock; },
    get zoom() { return camera.zoom; },
    loaded: () => portalPicture,
    // Put the camera somewhere and draw one frame: { place: i }, { walk: [x, z], yaw, pitch, under }, or { pos: [x, y, z], look: [x, y, z] }.
    view(s) {
      if (s.tour) {
        const stop = tourShot(s.tour);
        if (!stop) throw new Error('Unknown tour stop: ' + s.tour);
        s = { ...stop, ...s };
      }
      // t sets the animation clock. On a tour it also sets town time.
      // Keep time as the independent town-time override for existing shots.
      const step = .016;
      const t = s.t === undefined ? undefined : s.t + (s.after ?? 0);
      if (t !== undefined) clock = s.place !== undefined || s.walk ? t - step : t;
      if (s.time !== undefined || s.tour) TEST.clock = s.time ?? t;
      if (s.ui !== undefined) document.body.dataset.ui = s.ui ? '1' : '0';
      if (s.place !== undefined) { const p = PLACES[s.place]; placeAt(p[1], p[2], s.yaw ?? p[3], s.pitch ?? p[4]); walker.setMode('walk'); update(step); }
      else if (s.walk) { placeAt(s.walk[0], s.walk[1], s.yaw || 0, s.pitch || 0, s.under); walker.setMode('walk'); update(step); }
      else { walker.mode = 'free'; camera.position.fromArray(s.pos); camera.lookAt(new THREE.Vector3().fromArray(s.look)); for (const fn of animated) fn(clock, 0); }
      camera.zoom = s.zoom ?? 1;
      if (s.fov) { camera.fov = s.fov; camera.updateProjectionMatrix(); } else resize();
      showRooms(); renderer.render(scene, camera);
      const r = renderer.info.render; return { calls: r.calls, tris: r.triangles, cam: camera.position.toArray().map((v) => +v.toFixed(1)) };
    },
    walk: (from, to, speed, under) => walker.walkLine(from, to, speed, under),       // drive the real body in a straight line and report where it ends up
    P, PLACES, THREE, scene, camera, renderer, net, keys, marketMusic, floorAt: groundAt, portalLeaving: () => portalWays.leaving,
    visitors: () => [...net.visitors.values()].map((v) => ({ id: v.id, name: v.name, colour: v.colour, at: [+v.x.toFixed(2), +v.y.toFixed(2), +v.z.toFixed(2)], target: v.person.p, shown: v.el.style.display !== 'none' })),
    drawVisitors: (list) => drawVisitors(list),              // for a picture with figures in it and no server
  };
}

main().catch((err) => { console.error(err); window.__fail(err && err.message ? err.message : 'WebGL error'); });
