// What the shared test tools need to know about this site. The tools are wwwad-core's (test/tools: prod, fail, shot, voice) and
// wwwad-walk's (test/tools: prod, live, presence, portal); each says at its top what it reads from here, and
// docs/TESTING.md in each says what a page must provide. When the place changes, the spots below must still be on open floor.
const twoBrowsers = { phoneDensity: 2, cfg: { drawInterval: 1500 } };

// Feet in [x, y, z]. Check both endpoints even when distance is unchanged.
const timber = { gain: .35, lowpassHz: 1500 };
const stone = { gain: .20, lowpassHz: 900 };
const several = { gain: .06, lowpassHz: 500 };
function pair(name, speakerAt, listenerAt, material = 'as usual') {
  const [x,y,z] = speakerAt, [X,Y,Z] = listenerAt;
  const metres = Math.hypot(X-x, Y-y, Z-z);
  const yaw = x === X && z === Z ? 0 : Math.atan2(X-x,Z-z)*180/Math.PI;
  const shot = ([x,y,z]) => ({ walk: [x,z], under: y });
  const level = (12-metres)/10.5; // all pairs are in the linear part of the fade
  const hears = typeof material === 'string' ? material : {
    ...material, highpassHz: null, distanceLevel: level, level, direct: level*material.gain,
  };
  return { name, speakerAt, listenerAt, metres, hears,
    speaker: shot(speakerAt), listener: {...shot(listenerAt), yaw} };
}
// Return to the same clear path after crossing each kind of barrier.
function compare(clear, ...blocked) {
  return [clear, ...blocked, {...clear, name: clear.name+' again'}];
}
const pub = [3.73,0,-12.1], wynd = [.73,0,-12.1], shop = [-3.33,0,-12.1];
const bridge = [13.5,3,-24], workshop = [0,0,-24.535];
module.exports = {
  name: 'tallowwick',                                        // the page is served to the tests at https://tallowwick.test/
  called: 'Tallowwick',                                  // in the wording of checks
  flag: '__SITE_TEST__',                                    // the global the page reads its test settings from (src/00-setup.js)
  quick: {},                                                // test settings to make a heavy scene lighter; this one needs none

  // Two browsers at once: two spots a few metres apart on open floor (from the second, heading 0 looks at the first), and
  // what the third entry of the Places menu is.
  presence: { front: [0.6, 3], behind: [1.0, 7.5], third: ['the pub', [4.8, -2.5]], ...twoBrowsers },

  // The speaker is north of the listener. Turning west puts them on the right.
  voice: {
    speaker: { walk: [.6, 3] }, listener: { walk: [1, 7.5] },
    onRight: { walk: [1, 7.5], yaw: 90 }, onLeft: { walk: [1, 7.5], yaw: 270 },
    ...twoBrowsers,
    ownSound: '__dbg.marketMusic.playing ? __dbg.marketMusic.master.gain.value : 0',
    between: [
      ...compare(
        pair('Pub arch', pub, [3.73,0,-9.1]),
        pair('Pub side wall', pub, wynd, timber),
        pair('Swap sides', wynd, pub, timber),
        pair('Just inside east jamb', [4.45,0,-12.1], [4.45,0,-9.1], 'less')),
      ...compare(
        pair('Outside along Clock Wynd', wynd, [.73,0,-7.1]),
        pair('Outside across pub corner', wynd, [3.73,0,-8.1], several)),
      ...compare(
        pair("Mildred's arch", shop, [-3.33,0,-9.1]),
        pair("Mildred's side wall", shop, [-.33,0,-12.1], timber)),
      ...compare(
        pair('Across square', [-3.33,0,-7], [3.73,0,-7]),
        pair('Shop to pub', shop, pub, several)),
      ...compare(
        pair('Guild arch', [18,3,-16], [18,3,-20]),
        pair('Guild frontage', [16.7,3,-16], [16.7,3,-20], stone)),
      ...compare(
        pair('Further through arch', [18,3,-14], [18,3,-20.708]),
        pair('Guild floor to street', [15.5,3,-14], [15.5,0,-8], stone)),
      ...compare(
        pair('Along bridge', bridge, [16.5,3,-24]),
        pair('Under bridge', bridge, [13.5,0,-24], timber)),
      ...compare(
        pair('Workshop arch', workshop, [0,0,-21.535]),
        pair('Workshop side', workshop, [3,0,-24.535], stone)),
      ...compare(
        pair('Over gallery lip', [0,0,-15.1], [0,9,-19.1]),
        pair('Through gallery floor', [0,0,-16.2], [0,9,-20.2], timber),
        pair('Workshop lintel and gallery', [0,0,-24.2], [0,9,-20.2], several)),
    ],
  },

  // Where a visitor with no link starts, and one place by the name a link would use.
  spots: { start: [0, 18.5], named: ['the-pub', [4.8, -2.5]] },

  // Each portal: where to stand to walk into it, what the page says, the place its link asks the other site for, and the
  // place here (and where that is) that the other site's portal asks for.
  portals: [
    { to: 'the Interstice', key: 'interstice', start: { walk: [8.6, 0], yaw: 270 }, sign: 'To the Interstice', asks: 'tallowwick-door', back: 'interstice-door', at: [8, 0], y: 0 },
  ],
};
