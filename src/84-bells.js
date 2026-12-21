// Short, local sounds made on first use. The tower bell has a low hum,
// a pair of slightly mismatched primes and a much faster fading strike.
function clockSample(ctx,kind) {
  const rate=22050, seconds={bell:5,knock:.24,clang:.91,cluck:.37}[kind];
  const buffer=ctx.createBuffer(1,Math.ceil(rate*seconds),rate);
  const data=buffer.getChannelData(0);
  function partial(hz,level,decay) {
    const step=TAU*hz/rate, fade=Math.exp(-1/(rate*decay));
    for(let i=0;i<data.length && level>.00005;i++,level*=fade)
      data[i]+=level*Math.sin(i*step);
  }
  if(kind==='bell') {
    partial(147,.082,1.24);
    partial(294,.114,1.04);
    partial(295.3,.051,1);
    partial(351,.079,.81);
    partial(439,.04,.64);
    partial(590,.138,.49);
    partial(806,.029,.39);
    partial(1227,.064,.24);
    partial(1755,.044,.16);
    partial(2441,.033,.09);
  } else if(kind==='clang') {
    for(const hz of [203,273,468,638,1032,1280,1931,2971])
      partial(hz,.069,60/hz+.044);
  } else if(kind==='knock') {
    partial(153,.23,.053);
    partial(306,.11,.031);
    partial(442,.095,.044);
    partial(1150,.043,.018);
  }
  let phase=0;
  for(let i=0;i<data.length;i++) {
    const t=i/rate, noise=2*Math.random()-1;
    if(kind==='cluck') {
      const u=t/seconds;
      phase+=TAU/rate*(405+211*Math.sin(PI*Math.sqrt(u))+noise*75);
      data[i]=(.103*Math.sin(phase)+.078*Math.sin(phase*2)+.052*Math.sin(phase*3)
        +noise*.024)*Math.sin(PI*u)**.65*(.79+.21*Math.cos(95*t));
    } else data[i]+=.15*noise*Math.exp(-t*(kind==='clang'?12:76));
    data[i]*=Math.min(1,t*400,(seconds-t)*16);
  }
  return buffer;
}

// Seconds within the attempt, instrument, playback rate, level, location.
function clockCues() {
  const cues=[];
  for(let i=0;i<16;i++)
    cues.push([.32+i*.32-i*i*.005,'knock',1+i*.054,i%2?.27:.49]);
  for(const t of CLOCK_BLOWS)cues.push([t,'bell',1,1]);
  // The smaller dial objects. The escapement slips a tooth.
  for(const t of [10.92,11.31,11.7,12.09])cues.push([t,'bell',2.52,.46]);
  for(let i=0;i<19;i++)
    cues.push([12.32+i*.205-i*i*.0035,'clang',1+i*.043,.15+i*.009]);
  for(const [i,rate] of [.55,1.1,.72,1.8,.85,1.3].entries())
    cues.push([CRASH+.105*i,'clang',rate,1.18-i*.14]);
  for(let i=0;i<4;i++) {
    const source=i===3?'shop':'pub';
    cues.push([CRASH+.35+i*.14,'knock',.85+i*.1,.9,source],
      [CRASH+3.62+i*.14,'knock',1.2-i*.09,.6,source]);
  }
  cues.push([15.06,'cluck',1,.84,0],[15.28,'cluck',1.32,.62,2],
    [15.57,'cluck',.87,.85,1],[16.12,'cluck',1.12,.66,0],
    [THROW-.47,'knock',1.3,.77,'window'],[THROW+.55,'knock',.93,.89,'window'],
    [IMPACT,'knock',.68,1.3],[IMPACT,'clang',1.67,.61],[LAND,'knock',.94,.76],
    [20.7,'bell',3,.37]);
  return cues;
}
const CLOCK_CUES=clockCues();

class ClockSounds {
  constructor(ctx,master,send) {
    this.ctx=ctx;
    this.samples={};
    this.active=new Set();
    this.sources={};
    // Keep references to the birds' moving positions for their calls.
    const positions={...henPositions,tower:{x:0,y:12,z:-21.4},pub:{x:4.8,y:5,z:-9},
      shop:{x:-6.7,y:4.6,z:-9},window:{x:1.55,y:5.1,z:-14}};
    for(const [name,pos] of Object.entries(positions)) {
      const gain=ctx.createGain(), tone=ctx.createBiquadFilter(), pan=ctx.createStereoPanner();
      tone.Q.value=-3;
      gain.connect(tone).connect(pan);
      pan.connect(master); pan.connect(send);
      this.sources[name]={pos,gainNode:gain,gain:gain.gain,cutoff:tone.frequency,pan:pan.pan};
    }
  }
  listen(ear,yaw) {
    const now=this.ctx.currentTime;
    for(const s of Object.values(this.sources)) {
      // The large outdoor bell carries further across the square.
      const mix=marketMusic.acoustics(s.pos,ear,yaw,s===this.sources.tower ? 19 : 6.1);
      for(const field of ['gain','pan','cutoff']) {
        if(this.started)s[field].setTargetAtTime(mix[field],now,.055);
        else s[field].setValueAtTime(mix[field],now);
      }
    }
    this.started=true;
  }
  tick(offset) {
    const c=this.ctx, now=c.currentTime, wall=now+offset, end=wall+.52;
    const base=Math.floor(end/CLOCK_PERIOD)*CLOCK_PERIOD;
    if(wall-base>23)return;
    for(const [time,kind,rate,level,location='tower'] of CLOCK_CUES) {
      const when=base+time;
      if(when>end || when<=(this.until ?? wall-5))continue;
      const buffer=this.samples[kind] ??= clockSample(c,kind);
      const age=Math.max(0,wall-when)*rate;
      if(age>=buffer.duration)continue;
      const node=c.createBufferSource(), gain=c.createGain();
      node.buffer=buffer;
      node.playbackRate.value=rate;
      const at=Math.max(now,when-offset);
      gain.gain.setValueAtTime(0,at);
      gain.gain.linearRampToValueAtTime(level,at+.005);
      node.connect(gain).connect(this.sources[location].gainNode);
      this.active.add(node);
      node.onended=()=>this.active.delete(node);
      node.start(at,age);
    }
    this.until=end;
  }
  stop() {
    const now=this.ctx.currentTime;
    for(const s of Object.values(this.sources))s.gain.setTargetAtTime(0,now,.009);
    for(const node of this.active)node.stop(now+.065);
  }
}
