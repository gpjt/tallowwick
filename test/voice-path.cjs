// Check the built town's geometry in both directions before the longer
// simulated-microphone trial. No server, microphones or audio needed.
const assert = require('node:assert/strict');
const {site, launch, serve} = require('wwwad-core/test/tools/browser.cjs');

(async () => {
  const s = site(), browser = await launch();
  try {
    const page = await browser.newPage();
    await serve(page, s);
    await page.addInitScript(() => { window.__SITE_TEST__ = {manual:true, server:null}; });
    await page.goto(s.origin+'index.html');
    await page.waitForFunction(() => window.__ready);
    const pairs = s.voice.between.filter(c => !c.name.endsWith(' again'));
    const results = await page.evaluate(cases => {
      const {voiceBetween, floorAt, resolve} = __dbg;
      function feet({walk: [x,z], under}) {
        const y = floorAt(x,z,under);
        const [X,Z] = resolve(x,z,y);
        return [X,y,Z];
      }
      return cases.map(({speaker,listener}) => {
        const them = feet(speaker), me = feet(listener);
        return {me, them, forward:voiceBetween({me,them}), reverse:voiceBetween({me:them,them:me})};
      });
    }, pairs);
    for (const [i,c] of pairs.entries()) {
      const {me,them,forward,reverse} = results[i];
      assert.deepEqual(them, c.speakerAt, c.name+' speaker');
      assert.deepEqual(me, c.listenerAt, c.name+' listener');
      assert.deepEqual(forward, reverse, c.name+' reversed');
      if (c.hears === 'as usual') assert.equal(forward, null, c.name);
      else if (c.hears === 'less') {
        // Only one of the two outer rays clips the jamb.
        assert.equal(forward.gain, .8375, c.name);
        assert.ok(Math.abs(forward.lowpassHz - 20000*(1500/20000)**.25) < .01);
      } else {
        const {gain,lowpassHz} = c.hears;
        assert.deepEqual(forward, {gain,lowpassHz}, c.name);
      }
    }
    // Synthetic heights on either side of the pub ceiling, and the
    // guild foundation from street level below the office.
    const extra = await page.evaluate(() => {
      const path = (me,them) => __dbg.voiceBetween({me,them});
      return [
        path([4,0,-12],[4,1,-12]), path([4,0,-12],[4,2,-12]),
        path([14,0,-9],[14,0,-19]), path([4,0,-12],[4,0,-12]),
      ];
    });
    assert.deepEqual(extra, [null, {gain:.35,lowpassHz:1500}, {gain:.2,lowpassHz:900}, null]);
    console.log(pairs.length+' voice paths checked both ways, plus ceiling, foundation and coincident points');
  } finally { await browser.close(); }
})().catch(err => { console.error(err); process.exitCode = 1; });
