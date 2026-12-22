// Four independent mono emitters. Each lute's direct sound and reflections
// go through that player's gain, masonry filter and camera-relative pan.
const TOWN_VOLUME=.68;
class MarketMusic extends Player {
  constructor() {
    super();
    this.lutes=this.loop=true;
    this.enabled=false;
    this.channels=[];
    this.players=[];
    this.walls=[];
    this.lastMix=-1;
    this.volume=TOWN_VOLUME;
  }
  setup() {
    // Tall, deep footprints are solid houses. Room walls retain the gaps
    // cut for the doors. Skip the furniture, railings and open market stalls.
    this.walls=colliders.filter(w=>w.acousticWall ||
      (w.y1>=3 && w.x1-w.x0>2 && w.z1-w.z0>2));
    for(const {x,y,z,turn,door,h} of rooms) {
      const centre=x+turn*door;
      this.walls.push({x0:centre-.8,x1:centre+.8,z0:z-.2,z1:z+.2,y0:y+2.43,y1:y+h});
    }
    this.board=buildLutenists(this.players);
    this.parts=this.players.map((_,i)=>score.attacks.filter(n=>n.voice===i));
    if(!REDUCED) animated.push(()=>this.perform(townTime()));
    const credits=$('musicCredits');
    const open=()=>{
      if(document.pointerLockElement)document.exitPointerLock();
      keys.clear(); closePlaces(); sound?.closeMenu(); credits.showModal();
    };
    canvas.addEventListener('keydown',e=>{
      if(e.code==='KeyM' && !e.repeat && !e.ctrlKey && !e.altKey && !e.metaKey)open();
    });
    credits.addEventListener('keydown',e=>e.stopPropagation());
    credits.addEventListener('close',()=>canvas.focus({preventScroll:true}));
    this.bindSign(open,credits);
    document.addEventListener('visibilitychange',()=>this.switchSound());
    addEventListener('pagehide',()=>this.pause());
    addEventListener('pageshow',()=>this.switchSound());
  }
  bindSign(open,credits) {
    // The full-window canvas uses the same hit test for hover, click and tap.
    const ray=new THREE.Raycaster();
    ray.far=12; // includes the view from Market Lane
    const onSign=({clientX,clientY})=>{
      if(document.pointerLockElement || credits.open)return false;
      camera.updateMatrixWorld();
      ray.setFromCamera({x:2*clientX/innerWidth-1,y:1-2*clientY/innerHeight},camera);
      return ray.intersectObject(this.board).length>0;
    };
    let mouse;
    // Walking can move the sign under a stationary mouse.
    this.updateCursor=()=>{
      const cursor=mouse && onSign(mouse) ? 'pointer' : '';
      if(canvas.style.cursor!==cursor)canvas.style.cursor=cursor;
    };
    const trackMouse=e=>{
      mouse=e.pointerType==='mouse' && !e.buttons ? {clientX:e.clientX,clientY:e.clientY} : null;
      this.updateCursor();
    };
    canvas.addEventListener('pointermove',trackMouse);
    canvas.addEventListener('pointerup',trackMouse);
    canvas.addEventListener('pointerleave',()=>{ mouse=null; this.updateCursor(); });

    // The walker suppresses synthetic touch clicks. Use pointerup for taps,
    // leaving the walker's pointerup handler free to release its joystick.
    let down;
    canvas.addEventListener('pointerdown',e=>{
      down=e.isPrimary ? e : null;
    });
    const readSign=e=>{
      if(!down || Math.hypot(e.clientX-down.clientX,e.clientY-down.clientY)>5)return;
      down=null;
      if(onSign(e)) {
        if(e.type==='click')e.stopImmediatePropagation();
        open();
      }
    };
    canvas.addEventListener('pointerup',e=>{ if(e.pointerType!=='mouse')readSign(e); });
    canvas.addEventListener('click',readSign,true);
  }
  // The mix scales the whole town, including reflections. Moving a
  // slider must not restart the piece or disturb its spatial balance.
  background(play,level) {
    const volume=TOWN_VOLUME*level;
    if(this.enabled===play && this.volume===volume)return;
    this.enabled=play;
    this.volume=volume;
    this.switchSound();
  }
  wake() {
    if(this.enabled && this.ctx && this.ctx.state!=='running')
      this.ctx.resume().catch(()=>sound.note('Could not resume town sounds.'));
  }
  async switchSound() {
    if(this.enabled && !document.hidden && this.playing) {
      this.balance();
      return;
    }
    this.lastMix=-1;
    if(!this.enabled || document.hidden) {
      this.pause();
      if(this.master)this.master.gain.setTargetAtTime(0,this.ctx.currentTime,.015);
      return;
    }
    try {
      // Start from silence even if the first press recalls a quiet mix.
      if(!this.ctx) {
        this.init();
        this.master.gain.cancelScheduledValues(0);
        this.master.gain.value=0;
      }
      this.listen();
      this.balance();
      await this.play();
    } catch {
      this.enabled=false;
      this.switchSound();
      sound.note('Town sounds unavailable. Check your browser’s sound settings.');
    }
  }
  // Use one context, one scheduler and one sound switch for the whole town.
  beatAt(seconds) {
    return (seconds % (score.length*this.unit))/this.unit;
  }
  start() {
    this.rooftops=new RooftopSounds(this.ctx,this.master,this.send);
    this.rooftops.listen(camera.position,camera.rotation.y);
    this.bells=new ClockSounds(this.ctx,this.master,this.send);
    this.bells.listen(camera.position,camera.rotation.y);
    // Join the bar in progress, including the age of any ringing strings.
    const now=this.ctx.currentTime;
    this.offset=liveTime()-now;
    const at=now+.036;
    this.saved=this.beatAt(at+this.offset);
    super.start(at);
  }
  schedule() {
    // Device sleep, a time preview or a correction to the device clock.
    if(this.playing && Math.abs(liveTime()-this.ctx.currentTime-this.offset)>.18) {
      this.retire();
      this.start();
      return;
    }
    super.schedule();
    this.rooftops?.tick();
    this.bells?.tick(this.offset);
  }
  retire() {
    this.rooftops.stop();
    this.rooftops=null;
    this.bells.stop();
    this.bells=null;
    super.retire();
  }
  connectVoice(gain,stage,i) {
    const filter=this.ctx.createBiquadFilter();
    filter.type='lowpass'; filter.Q.value=-3;
    gain.connect(filter).connect(stage);
    this.channels[i]={gain:gain.gain,cutoff:filter.frequency,pan:stage.pan};
  }
  // Segment vs a wall slab. A sound ray above the lintel cannot pass
  // through an open doorway. Distinct offset rays soften the edges.
  transmission(s,x,y,z) {
    const dx=x-s.x,dy=y-s.y,dz=z-s.z;
    let through=1;
    for(const w of this.walls) {
      const ax=(w.x0-s.x)/(dx||1e-8),bx=(w.x1-s.x)/(dx||1e-8);
      const az=(w.z0-s.z)/(dz||1e-8),bz=(w.z1-s.z)/(dz||1e-8);
      const near=Math.max(0,Math.min(ax,bx),Math.min(az,bz));
      const far=Math.min(1,Math.max(ax,bx),Math.max(az,bz));
      if(near>=far)continue;
      const h=s.y+dy*(near+far)/2;
      if(h<w.y0 || h>Math.max(6,w.y1))continue;
      through*=.24;
      if(through<.06)break;
    }
    return through;
  }
  acoustics(s,{x,y,z},yaw,reach=6.1) {
    const dx=s.x-x,dz=s.z-z;
    const d=Math.hypot(dx,s.y-y,dz);
    const right=dx*Math.cos(yaw)-dz*Math.sin(yaw);
    const front=-dx*Math.sin(yaw)-dz*Math.cos(yaw);
    const r=.34/Math.max(1,d);
    const clear=(this.transmission(s,x,y,z)*2+
      this.transmission(s,x+dz*r,y,z-dx*r)+this.transmission(s,x-dz*r,y,z+dx*r))/4;
    const gain=clear/(1+(d/reach)**2)**.84;
    const cutoff=(780+clear*clear*14900)/(1+d*.033)/(1+.88*Math.max(0,-front/d||0));
    return {gain,cutoff,pan:.94*right/Math.max(.7,d)};
  }
  listen() {
    const ear=camera.position;
    this.updateCursor();
    if(!this.enabled || !this.ctx)return;
    const now=this.ctx.currentTime;
    if(now-this.lastMix<.03)return;
    this.rooftops?.listen(ear,camera.rotation.y);
    if(this.bells?.active.size)this.bells.listen(ear,camera.rotation.y);
    this.channels.forEach((c,i)=>{
      const mix=this.acoustics(this.players[i].source,ear,camera.rotation.y);
      this.mix[i]=mix.gain;
      for(const field of ['gain','pan','cutoff']) {
        if(this.lastMix<0)c[field].setValueAtTime(mix[field],now);
        else c[field].setTargetAtTime(mix[field],now,.06);
      }
    });
    this.lastMix=now;
  }
  perform(t) {
    // The players keep their places in the score even with sound off.
    const beat=this.visualBeat=this.beatAt(t);
    this.players.forEach(({pose},i)=>{
      const part=this.parts[i];
      let lo=0,hi=part.length;
      while(lo<hi) {
        const mid=(lo+hi)>>1;
        if(part[mid].time<=beat)lo=mid+1; else hi=mid;
      }
      const note=part[lo-1];
      const age=note?(beat-note.time)*this.unit:10;
      pose(t,age,note?.midi ?? part[0].midi,part[lo-2]?.midi ?? part[0].midi);
    });
  }
}
const marketMusic=new MarketMusic();
