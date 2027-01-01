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
    await page.addInitScript(()=>{
      window.__SITE_TEST__=new URLSearchParams(location.search).has('tour')
        ? {drawInterval:1500} : {manual:true,server:null};
    });
    await page.goto(s.origin+'index.html#arrive=clock-gallery&time=3590');
    await page.waitForFunction(()=>window.__ready);
    const preview=await page.evaluate(()=>{
      const {P,marketMusic:m,townTime,incidentTime}=__dbg;
      m.perform(townTime());
      return [P.yaw,P.pitch,P.gy,incidentTime(),Math.abs(m.visualBeat-m.beatAt(townTime()))];
    });
    assert.equal(preview[0],0);
    assert.ok(preview[1]>.5 && preview[2]===9 && preview[3]>=3590 && preview[4]<.1);
    const button=page.locator('.wwwad-sound-on');
    assert.equal(await button.getAttribute('aria-pressed'),'false');
    assert.equal(await page.isVisible('.wwwad-mic'),false);
    assert.ok(await page.evaluate(()=>!__dbg.marketMusic.ctx));
    const mixes=await page.evaluate(()=>{
      const {marketMusic:m,camera,view}=__dbg;
      const at=(x,y,z,yaw=0)=>m.players.map(p=>m.acoustics(p.source,{x,y,z},yaw));
      view({place:5});
      const gallery=at(...camera.position.toArray(),Math.PI);
      view({walk:[.5,9],yaw:325,pitch:-9,ui:1});
      const angle=camera.rotation.y, eye=camera.position.y-__dbg.P.y;
      return {gallery,near:at(.5,eye,9,angle),reverse:at(.5,eye,9,angle+Math.PI),
              door:at(3.73,eye,-11),wall:at(6,eye,-11)};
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
    const synced=()=>page.waitForFunction(()=>{
      const m=__dbg.marketMusic;
      return Math.abs(m.position-m.beatAt(__dbg.townTime()))*m.unit<.18;
    },null,{timeout:5000});
    await synced();
    await page.evaluate(()=>location.hash='time=3605.25');
    await page.waitForFunction(()=>__dbg.incidentTime()<10 && __dbg.marketMusic.bells.active.size>0);
    await synced();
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
    const outdoors=await page.evaluate(async()=>{
      const roof=__dbg.marketMusic.rooftops;
      const market=roof.exposure;
      const eye=__dbg.camera.position.y-__dbg.P.y;
      // Check the actual room and bridge footprints at several heights.
      const at=(x,y,z)=>{
        roof.listen({x,y:y+eye,z},0);
        return roof.exposure;
      };
      const levels={market,under:at(13.5,0,-24),bridge:at(13.5,3,-24),
        guild:at(18,3,-16),landing:at(-5,4,-30),gallery:at(0,9,-19.35)};
      roof.listen(__dbg.camera.position,__dbg.camera.rotation.y);

      // Render each effect on its own, without waiting for a random call
      // or letting an audible lute conceal a silent wind or bird.
      for(const effect of ['wind','gull']) {
        const c=new OfflineAudioContext(2,32000,32000);
        const sky=new roof.constructor(c,c.destination,c.createGain());
        sky.listen({x:0,y:9+eye,z:-19.35},Math.PI);
        if(effect==='wind')sky.tick();
        else sky.cry(.1,1,730,true,1);
        const audio=await c.startRendering();
        let energy=0;
        for(let i=0;i<2;i++)for(const s of audio.getChannelData(i))energy+=s*s;
        levels[effect]=Math.sqrt(energy/(2*audio.length));
      }
      return levels;
    });
    console.log('Outdoor exposure and isolated RMS',outdoors);
    assert.ok(outdoors.under<outdoors.market && outdoors.market<outdoors.bridge);
    assert.ok(outdoors.guild<outdoors.market && outdoors.bridge<outdoors.landing);
    // Street level matches the original first landing. Each flight adds equal gain.
    assert.ok(Math.abs(outdoors.market-.38116)<.0001);
    assert.ok(Math.abs(outdoors.landing-(outdoors.market+outdoors.gallery)/2)<.0001);
    assert.equal(outdoors.gallery,1);
    for(const rms of [outdoors.wind,outdoors.gull])assert.ok(rms>.001 && rms<.025);
    const clock=await page.evaluate(async()=>{
      const Bells=__dbg.marketMusic.bells.constructor;
      async function render(t,pos,yaw=0) {
        const c=new OfflineAudioContext(2,12000,32000);
        const bells=new Bells(c,c.destination,c.createGain());
        bells.listen(pos,yaw);
        bells.tick(t);
        const count=bells.active.size;
        bells.tick(t);
        if(bells.active.size!==count)throw Error('Repeated clock cue');
        const audio=await c.startRendering();
        return [0,1].map(i=>{
          let sum=0;
          for(const s of audio.getChannelData(i))sum+=s*s;
          return Math.sqrt(sum/audio.length);
        });
      }
      const eye=__dbg.camera.position.y-__dbg.P.y;
      const rail={x:0,y:9+eye,z:-19.35}, square={x:0,y:eye,z:1};
      return {quiet:await render(3599,rail),fiveMinutes:await render(304.5,rail),bell:await render(3604.5,rail),
        market:await render(4.5,square),late:await render(5.1,rail),
        turn:await render(4.5,rail,Math.PI/2),crash:await render(15,rail),
        boot:await render(17.8,rail),alley:await render(17.8,square)};
    });
    console.log('Clock RMS by ear',clock);
    assert.deepEqual(clock.quiet,[0,0]);
    assert.deepEqual(clock.fiveMinutes,[0,0]);
    assert.ok(clock.bell[0]>.03 && clock.bell[0]<.16);
    assert.ok(clock.market[0]>.01 && clock.market[0]<clock.bell[0]);
    assert.ok(clock.late[0]>.005 && clock.late[0]<clock.bell[0]);
    assert.ok(clock.turn[1]>2*clock.turn[0]);
    assert.ok(clock.crash[0]>.02 && clock.boot[0]>.02 && clock.boot[0]>clock.alley[0]);
    await page.evaluate(()=>__dbg.view({place:5}));
    await page.waitForFunction(()=>__dbg.marketMusic.channels.every(c=>c.gain.value<.13)
      && __dbg.marketMusic.rooftops.level.gain.value>.95);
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
    // A drag ending on the sign turns the view without opening the credits.
    const pitch=()=>page.evaluate(()=>__dbg.P.pitch);
    const beforeDrag=await pitch();
    await page.mouse.down();
    await page.mouse.move(188,360);
    await page.mouse.up();
    const afterDrag=await pitch();
    assert.notEqual(afterDrag,beforeDrag);
    assert.ok(!await page.isVisible('#musicCredits[open]'));
    await page.mouse.move(188,200);
    assert.equal(await pitch(),afterDrag);
    await page.evaluate(()=>__dbg.view({walk:[3,10.38],yaw:313,pitch:-20}));
    await page.mouse.click(188,360);
    assert.ok(await page.isVisible('#musicCredits[open]'));
    await page.keyboard.press('Escape');
    await page.setViewportSize({width:320,height:640});
    const tools=await page.locator('#tools').boundingBox();
    assert.ok(tools.x>=0 && tools.x+tools.width<=320);
    await button.tap();
    await page.waitForFunction(()=>!__dbg.marketMusic.playing && !__dbg.marketMusic.rooftops && window.peak()<.0001);
    assert.equal(await button.getAttribute('aria-pressed'),'false');
    assert.ok(await page.evaluate(()=>!__dbg.marketMusic.bells));
    await page.evaluate(()=>location.hash='clock=92');
    await page.waitForFunction(()=>__dbg.townTime()>=92 && __dbg.townTime()<100);
    await page.mouse.move(160,320);
    assert.equal(await cursor(),'pointer');
    await page.evaluate(()=>__dbg.view({place:5}));
    assert.notEqual(await cursor(),'pointer');
    await button.tap();
    await page.waitForFunction(()=>__dbg.marketMusic.playing && __dbg.marketMusic.rooftops && window.peak()>.005);
    await synced();
    await page.evaluate(()=>location.hash='');
    await page.waitForFunction(()=>Math.abs(__dbg.townTime()-Date.now()/1000)<.01);
    await synced();
    assert.equal(await page.locator('#musicInfo').count(),0);
    await page.locator('#view').focus();
    await page.keyboard.press('m');
    assert.ok(await page.isVisible('#musicCredits[open]'));
    await page.keyboard.press('Escape');

    // No server here. The town still has a mixer, and its volume
    // follows the first gesture after a reload at the saved level.
    const more=page.locator('.wwwad-sound-more');
    await more.tap();
    const slider=page.locator('[data-key="background"] input');
    assert.ok(await slider.isVisible());
    assert.equal(await page.isVisible('[data-key="voices"]'),false);
    const full=await page.evaluate(()=>__dbg.marketMusic.master.gain.value);
    await slider.evaluate(el=>{
      el.value='25';
      el.dispatchEvent(new Event('input',{bubbles:true}));
    });
    const quarterVolume=()=>page.waitForFunction(full=>{
      const m=__dbg.marketMusic;
      return m.playing && Math.abs(m.master.gain.value-full*.25)<.001;
    },full);
    await quarterVolume();
    await page.tap('#placesBtn');
    assert.equal(await slider.isVisible(),false);
    await more.tap();
    assert.equal(await page.isVisible('#places'),false);
    await page.reload();
    await page.waitForFunction(()=>window.__ready);
    assert.equal(await button.getAttribute('aria-pressed'),'true');
    assert.ok(await page.evaluate(()=>!__dbg.marketMusic.ctx));
    await page.keyboard.press('Shift');
    await quarterVolume();
    await synced();

    // Run the tour on a moving clock. Replaying the procession must discard
    // the old bell queue, start the cues again and keep the quartet in time.
    await page.goto(s.origin+'index.html?tour=clock.gallery');
    await page.waitForFunction(()=>window.__ready);
    assert.ok(await page.evaluate(()=>!__dbg.voice && !__dbg.net.client));
    await page.tap('#tourHere');
    await page.waitForFunction(()=>__dbg.marketMusic.bells?.active.size>0);
    await synced();
    assert.ok(await page.evaluate(()=>{
      const m=__dbg.marketMusic, bells=m.bells;
      document.getElementById('tourHere').click();
      return m.bells!==bells && m.bells.active.size>0 &&
        Math.abs(__dbg.townTime()-9.8)<.2 && Math.abs(m.offset+m.ctx.currentTime-9.8)<.2;
    }));
    await synced();
    await page.tap('#tourNext');
    // Let the first bar get under way before asking for it again.
    await page.waitForFunction(()=>__dbg.marketMusic.position*__dbg.marketMusic.unit>1);
    assert.ok(await page.evaluate(()=>{
      const m=__dbg.marketMusic;
      document.getElementById('tourHere').click();
      return __dbg.townTime()<.2 && m.position*m.unit<.2 &&
        Math.abs(m.offset+m.ctx.currentTime)<.2;
    }), 'Market Lane should rewind the town and the playing lutes');
    await synced();
    assert.deepEqual(errors,[]);
    console.log('Market music, sound control and credits passed');
  } finally { await browser.close(); }
})().catch(err=>{console.error(err);process.exitCode=1;});
