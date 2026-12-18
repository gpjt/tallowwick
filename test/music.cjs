// Run after npm run build. A real Web Audio graph, with the town drawn on demand.
const assert = require('node:assert/strict');
const {site,launch,serve} = require('wwwad-core/test/tools/browser.cjs');

(async()=>{
  const s=site(), browser=await launch();
  try {
    const page=await browser.newPage({viewport:{width:375,height:720},hasTouch:true,isMobile:true});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await serve(page,s);
    await page.addInitScript(()=>{ window.__SITE_TEST__={manual:true,server:null}; });
    await page.goto(s.origin+'index.html');
    await page.waitForFunction(()=>window.__ready);
    const button=page.locator('#soundBtn');
    assert.equal(await button.textContent(),'Sound off');
    assert.ok(await page.evaluate(()=>!__dbg.marketMusic.ctx));
    const mixes=await page.evaluate(()=>{
      const {marketMusic:m,camera,view}=__dbg;
      const at=(x,y,z,yaw=0)=>m.players.map(p=>m.acoustics(p.source,{x,y,z},yaw));
      view({place:5});
      const gallery=at(...camera.position.toArray(),Math.PI);
      view({walk:[.5,9],yaw:325,pitch:-9,ui:1});
      const angle=camera.rotation.y;
      return {gallery,near:at(.5,1.68,9,angle),reverse:at(.5,1.68,9,angle+Math.PI),
              door:at(3.73,1.68,-11),wall:at(6,1.68,-11)};
    });
    for(const [name,voices] of Object.entries(mixes))
      console.log(name,voices.map(v=>v.gain.toFixed(3)).join(' '));
    for(const [i,v] of mixes.near.entries()) {
      assert.ok(v.gain>.6);
      assert.ok(Math.abs(v.pan+mixes.reverse[i].pan)<.001);
      assert.ok(mixes.gallery[i].gain>.05 && mixes.gallery[i].gain<.12);
      assert.ok(mixes.wall[i].gain<mixes.door[i].gain*.35);
      assert.ok(mixes.wall[i].cutoff<mixes.door[i].cutoff*.3);
    }
    assert.ok(mixes.near[0].pan<-.1 && mixes.near[3].pan>.1);
    await button.tap();
    await page.waitForFunction(()=>__dbg.marketMusic.playing);
    assert.equal(await button.textContent(),'Sound on');
    assert.equal(await button.getAttribute('aria-pressed'),'true');
    await page.evaluate(()=>{
      const m=__dbg.marketMusic, meter=m.ctx.createAnalyser();
      m.master.connect(meter);
      const samples=new Float32Array(meter.fftSize);
      window.peak=()=>{
        meter.getFloatTimeDomainData(samples);
        return Math.max(...samples.map(Math.abs));
      };
    });
    await page.waitForFunction(()=>window.peak()>.005);
    assert.ok(await page.evaluate(()=>__dbg.marketMusic.channels.every(c=>c.gain.value>.6)));
    await page.evaluate(()=>__dbg.view({place:5}));
    await page.waitForFunction(()=>__dbg.marketMusic.channels.every(c=>c.gain.value<.13));
    await page.evaluate(()=>__dbg.view({walk:[3,10.38],yaw:313,pitch:-20}));
    await page.screenshot({path:s.shots+'/music-phone.jpg'});
    await page.touchscreen.tap(188,360);
    await page.waitForSelector('#musicCredits[open]',{timeout:5000});
    assert.equal(await page.locator('#musicCredits a').count(),2);
    await page.tap('#musicCredits button');
    const cursor=()=>page.locator('#view').evaluate(el=>getComputedStyle(el).cursor);
    await page.mouse.move(188,360);
    assert.equal(await cursor(),'pointer');
    await page.mouse.move(188,200);
    assert.notEqual(await cursor(),'pointer');
    await page.mouse.click(188,360);
    assert.ok(await page.isVisible('#musicCredits[open]'));
    await page.keyboard.press('Escape');
    await page.setViewportSize({width:320,height:640});
    const tools=await page.locator('#tools').boundingBox();
    assert.ok(tools.x>=0 && tools.x+tools.width<=320);
    await button.tap();
    await page.waitForFunction(()=>!__dbg.marketMusic.playing && window.peak()<.0001);
    assert.equal(await button.textContent(),'Sound off');
    await page.mouse.move(160,320);
    assert.equal(await cursor(),'pointer');
    await page.evaluate(()=>__dbg.view({place:5}));
    assert.notEqual(await cursor(),'pointer');
    await button.tap();
    await page.waitForFunction(()=>__dbg.marketMusic.playing && window.peak()>.005);
    assert.equal(await page.locator('#musicInfo').count(),0);
    await page.locator('#view').focus();
    await page.keyboard.press('m');
    assert.ok(await page.isVisible('#musicCredits[open]'));
    assert.deepEqual(errors,[]);
    console.log('Market music, sound control and credits passed');
  } finally { await browser.close(); }
})().catch(err=>{console.error(err);process.exitCode=1;});
