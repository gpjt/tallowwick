// Review views for the owner. See “Showing the owner” in AGENTS.md.
// ?tour=clock opens at Market Lane. ?tour=clock.gallery opens at the clock.
// Visits are solo. The arrows change stops, the name repeats the view and
// the exit returns to ordinary play. Stops are independent of PLACES.
//
// Add a list to TOURS. Each stop has a short key, a label that fits a
// phone, x, z, heading and pitch in degrees as in PLACES, then optionally
//   under: choose the floor at or below this height for both framings
//   zoom: 1 is ordinary, larger brings detail closer, smaller fits more in
//   tall: [x,z,heading,pitch,zoom] for portrait screens, zoom defaults to 1
//   t: seconds on both clocks. Press the name to replay, with sound if enabled.
//      Without t the town follows the time in the fragment or the real hour.
//
// In a shot, tour: 'clock.gallery' uses the same view. To include the bar
// also give the spec address: '?tour=clock'. Add after: 8 to the shot to
// see the boot land on the spindle eight seconds later. The shot tool
// jumps straight to that frame, so derive moving parts from the clock.
const TOURS = {
  clock: [
    ['arrival', 'Market Lane', 0, 18.5, 0, 11, { t: 0 }],
    ['gallery', 'The procession', 0, -19.35, 0, 32, {
      under: 9, t: 9.8, zoom: .84, tall: [0, -19.1, 0, 32, .56],
    }],
  ],
};

// An unknown tour opens the ordinary site. An omitted or unknown stop
// opens the first view in the requested tour.
const tour = (() => {
  const asked = String(new URLSearchParams(location.search).get('tour') || '');
  const [name, stop] = asked.split('.'), stops = Object.hasOwn(TOURS, name) ? TOURS[name] : null;
  return stops ? { name, stops, at: Math.max(0, stops.findIndex((row) => row[0] === stop)) } : null;
})();

// A stop as a view: where to stand, which way to look, how near the view is brought, and the clock's time if it sets one.
// The shot tool's shots are the same shape, which is how one row serves a picture and a tour.
function tourView(row) {
  const more = row[6] || {}, tall = more.tall && camera.aspect < 1, v = tall ? more.tall : row.slice(2, 6);
  return { walk: [v[0], v[1]], yaw: v[2], pitch: v[3] || 0, under: more.under, t: more.t, zoom: (tall ? more.tall[4] : more.zoom) || 1 };
}
// A shot can use a stop even without the bar. If that tour is open,
// move the bar and address too. A misspelt shot must fail the test.
function tourShot(asked) {
  const [name, stop] = String(asked).split('.'), stops = Object.hasOwn(TOURS, name) ? TOURS[name] : [], row = stops.find((r) => r[0] === stop) || (stop === undefined ? stops[0] : null);
  if (row && tour && tour.name === name) tourGo(stops.indexOf(row) - tour.at);
  return row ? tourView(row) : null;
}
// Go to the stop `step` on from this one (0 is this one again, from its start), and say so in the bar and in the address, so
// that a link copied now, or a page loaded again, opens here.
function tourGo(step) {
  const n = tour.stops.length; tour.at = (tour.at + step + n) % n;
  const row = tour.stops[tour.at], v = tourView(row);
  placeAt(v.walk[0], v.walk[1], v.yaw, v.pitch, v.under);
  walker.step(0); // Put the listener at the stop before restarting any sounds.
  if (v.t !== undefined) clock = v.t;
  seekTown(v.t ?? preview);
  if (TEST?.manual) TEST.clock = v.t; // hold exactly this frame for the shot tool
  camera.zoom = v.zoom; camera.updateProjectionMatrix();
  $('tourName').textContent = row[1]; $('tourCount').textContent = (tour.at + 1) + ' of ' + n;       // the words are this file's own, and are put in as text
  const address = new URL(location.href); address.searchParams.set('tour', tour.name + '.' + row[0]);       // only the tour's part of the address changes
  history.replaceState(null, '', address);
  address.searchParams.delete('tour'); $('tourExit').href = address.pathname + address.search + address.hash;       // the way out: the page as it is now, with no tour
}
// Called once the place is made, if a tour was asked for: show the bar and go to the first stop asked for.
function tourBegin() {
  document.body.classList.add('tour');
  $('tourPrev').onclick = () => tourGo(-1); $('tourNext').onclick = () => tourGo(1); $('tourHere').onclick = () => tourGo(0);
  tourGo(0);
}
