// Two real pages and the site's server, with a stand-in for Google.
// Run after building. Inspect shots/eyes-{short,tall}.jpg from both sides.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {startServer} = require('wwwad-core/test/server.cjs');
const {site, launch, serveLibrary, GL, fakeMicrophone} = require('wwwad-core/test/tools/browser.cjs');

(async () => {
  const s = site();
  const server = await startServer({place:s.place, page:s.page, blocked:[]});
  let browser;
  try {
    browser = await launch(GL.concat(fakeMicrophone()));
    async function visitor(name, colour, shot) {
      const page = await browser.newPage({viewport:{width:900,height:600}});
      const cookie = await server.cookieFor(name+'@example.com');
      await page.context().addCookies(cookie.split('; ').map(pair => {
        const i = pair.indexOf('=');
        return {name:pair.slice(0,i), value:pair.slice(i+1), url:server.http};
      }));
      await serveLibrary(page);
      await page.addInitScript(() => { window.__SITE_TEST__ = {manual:true}; });
      await page.goto(server.http);
      await page.waitForFunction(() => window.__ready && __dbg.net.account);
      await page.evaluate(shot => __dbg.view(shot), shot);
      await page.click('#chat .wwwad-join');
      assert.equal(await page.isVisible('.wwwad-who-figure'), false);
      await page.fill('#name', name);
      await page.click('#swatches button:nth-child('+colour+')');
      await page.click('#who .wwwad-go');
      await page.waitForFunction(() => __dbg.net.present);
      return page;
    }

    // On a fresh test server, stays 5 and 18 give the tallest and
    // shortest builds in core's repeating set of sizes. Use real joins.
    async function untilStay(page, id) {
      const start = await page.evaluate(() => __dbg.net.client.you);
      for (let stay=start+1; stay<=id; stay++) {
        await page.evaluate(() => { __dbg.net.leave(); __dbg.net.enter(); });
        await page.waitForFunction(n => __dbg.net.client.you === n, stay);
      }
    }
    const north = {walk:[0,17],yaw:180}, south = {walk:[0,19],yaw:0};
    const tall = await visitor('Jan', 2, north);
    await untilStay(tall, 5);
    const short = await visitor('Kit', 4, south);
    await untilStay(short, 18);

    async function look(page, shot, side) {
      await page.waitForFunction(() => __dbg.net.visitors.size === 1);
      const result = await page.evaluate(shot => {
        const {net, view, camera, P} = __dbg;
        view(shot);
        const other = [...net.visitors.values()][0];
        return {eye:camera.position.y-P.gy, otherEye:1.636*other.s*other.tall,
          distance:Math.hypot(P.x-other.x,P.z-other.z), pitch:P.pitch};
      }, shot);
      assert.equal(result.distance, 2);
      assert.equal(result.pitch, 0);
      if (side) await page.screenshot({path:s.shots+'/eyes-'+side+'.jpg'});
      return result;
    }
    const a = await look(tall, north, 'tall'), b = await look(short, south, 'short');
    assert.ok(a.eye > b.eye);
    assert.ok(Math.abs(a.eye-b.otherEye)<1e-6 && Math.abs(b.eye-a.otherEye)<1e-6);
    console.log('Eye heights from both sides', a, b);

    // See the nod in profile. The observer reads the other page's pitch
    // through the server and the actual face transform relative to the robe.
    for (const [pitch, label, radians] of [[20,'up',.226893],[-60,'down',-.3575],[0,'level',0]]) {
      await tall.evaluate(pitch=>__dbg.view({walk:[0,17],yaw:90,pitch}),pitch);
      await short.waitForFunction(pitch=>[...__dbg.net.visitors.values()][0].person.pitch===pitch,pitch);
      const pose = await short.evaluate(()=>{
        const {net,scene,THREE,view}=__dbg;
        net.frame(0); // settle the remote pose in a manual frame
        view({walk:[0,19],pitch:7,zoom:2,ui:0});
        const body=new THREE.Matrix4(), head=new THREE.Matrix4();
        scene.getObjectByName('Visitor robes').getMatrixAt(0,body);
        scene.getObjectByName('Visitor faces').getMatrixAt(0,head);
        const e=body.invert().multiply(head).elements;
        return {nod:-Math.atan2(e[6],e[5]), height:e[13], forward:e[14]};
      });
      assert.ok(Math.abs(pose.nod-radians)<1e-4);
      assert.ok(Math.abs(pose.height-1.636)<1e-4 && Math.abs(pose.forward-.03)<1e-4);
      await short.screenshot({path:s.shots+'/gaze-'+label+'.jpg'});
    }
    await short.evaluate(shot=>__dbg.view({...shot,ui:1}),south);
    await tall.evaluate(shot=>__dbg.view(shot),north);
    console.log('The visitor looked up, down to the limit and level again');

    // Only the simulated microphone is available in this browser.
    await tall.click('.wwwad-mic');
    await tall.waitForFunction(() => __dbg.voice.stats().sending);
    await tall.waitForFunction(() => __dbg.marketMusic.rooftops);
    const street = await tall.evaluate(() => __dbg.marketMusic.rooftops.exposure);
    assert.ok(Math.abs(street-.38116)<1e-6);
    await tall.click('.wwwad-me');
    await tall.fill('#name','Janet');
    await tall.click('#swatches button:nth-child(3)');
    await tall.click('#who .wwwad-go');
    await tall.waitForFunction(() => __dbg.net.present && __dbg.net.name === 'Janet' && __dbg.voice.stats().sending);
    await tall.click('.wwwad-mic');
    await tall.waitForFunction(() => !__dbg.voice.stats().microphone);
    await short.waitForFunction(() => __dbg.visitors().some(v => v.name === 'Janet'));
    const changed = await look(tall,north);
    assert.notEqual(changed.eye,a.eye);
    assert.ok(Math.abs(changed.eye-(await look(short,south)).otherEye)<1e-6);
    assert.equal(await tall.evaluate(() => __dbg.marketMusic.rooftops.exposure), street);
    console.log('Name and colour change kept the mic on and updated the view');

    // An edit to the temporary blocklist applies to an existing session
    // on its next connection. The other visitor remains in town.
    fs.writeFileSync(server.listFile,'KIT@example.com\n');
    assert.equal(await server.cookieFor('kit@example.com'), '');
    await short.reload();
    await short.waitForFunction(() => window.__ready && document.body.dataset.net === 'watch');
    assert.equal(await short.evaluate(() => __dbg.net.account), null);
    assert.equal(await tall.evaluate(() => __dbg.net.present), true);
    console.log('New accounts joined, blocked account returned as a watcher');
  } finally {
    if (browser) await browser.close();
    await server.stop();
  }
})().catch(err => { console.error(err); process.exitCode = 1; });
