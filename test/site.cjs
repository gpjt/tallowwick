// What the shared test tools need to know about this site. The tools are wwwad-core's (test/tools: prod, fail, shot, voice) and
// wwwad-walk's (test/tools: prod, live, presence, portal); each says at its top what it reads from here, and
// docs/TESTING.md in each says what a page must provide. When the place changes, the spots below must still be on open floor.
const twoBrowsers = { phoneDensity: 2, cfg: { drawInterval: 1500 } };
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
  },

  // Where a visitor with no link starts, and one place by the name a link would use.
  spots: { start: [0, 18.5], named: ['the-pub', [4.8, -2.5]] },

  // Each portal: where to stand to walk into it, what the page says, the place its link asks the other site for, and the
  // place here (and where that is) that the other site's portal asks for.
  portals: [
    { to: 'the Interstice', key: 'interstice', start: { walk: [8.6, 0], yaw: 270 }, sign: 'To the Interstice', asks: 'tallowwick-door', back: 'interstice-door', at: [8, 0], y: 0 },
  ],
};
