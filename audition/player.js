// Time in the score is measured in eighth notes. Keep the written events
// (including rests and ties) separate from the attacks used for playback.
function readScore(text) {
  const parts=[[],[],[],[]], attacks=[], last=[];
  const rows=text.trim().split('\n');
  let length=0;
  rows.forEach((line,bar)=>{
    const tracks=line.split('|'), end=length+(bar===rows.length-1 ? 24 : 16);
    if(tracks.length!==4) throw Error('Expected four voices');
    tracks.forEach((track,voice)=>{
      let time=length;
      for(const token of track.trim().split(/\s+/)) {
        const [name,n=2]=token.replace('~','').split(':');
        const duration=Number(n), tie=token.endsWith('~');
        const [letter,alt,octave]=[name[0],name[1],+name.at(-1)];
        const midi=name==='-' ? null : 12*(octave+1)+[0,2,4,5,7,9,11]['CDEFGAB'.indexOf(letter)]
            +(alt==='#'?1:alt==='b'?-1:0);
        const prev=parts[voice].at(-1), linked=prev?.tie;
        const ev={name,voice,time,midi,tie,linked,bar,duration};
        parts[voice].push(ev);
        if(linked) {
          if(midi!==prev.midi) throw Error('Broken tie at bar '+(bar+1));
          last[voice].duration+=duration;
        } else if(midi!==null) {
          last[voice]={...ev};
          attacks.push(last[voice]);
        }
        time+=duration;
      }
      if(time!==end)throw Error('Incorrect duration at bar '+(bar+1));
    });
    length=end;
  });
  attacks.sort((a,b)=>a.time-b.time);
  return {parts,attacks,length,bars:rows.length};
}
const score=readScore(music);

class Player {
  constructor() {
    this.tempo=56; // minims per minute
    this.saved=0;
    this.playing=false;
    this.lutes=false;
    this.loop=false;
    this.volume=.76;
    this.mix=[1,1,1,1];
    this.pending=0;
  }
  get unit(){return 15/this.tempo}
  get position() {
    if(!this.playing) return this.saved;
    const t=this.saved+Math.max(0,this.ctx.currentTime-this.origin)/this.unit;
    return this.loop ? t%score.length : Math.min(t,score.length);
  }
  // The town overrides this to insert its own per-source wall filters.
  connectVoice(gain,stage,index) { gain.connect(stage); }
  init() {
    const c=this.ctx=new AudioContext();
    this.master=c.createGain();
    const limiter=c.createDynamicsCompressor();
    limiter.threshold.value=-9; limiter.ratio.value=5; limiter.knee.value=6;
    this.master.connect(limiter).connect(c.destination);
    this.send=c.createGain();
    const room=c.createConvolver();
    room.buffer=Consort.room(c);
    this.send.gain.value=.29;
    this.send.connect(room).connect(this.master);
    this.voices=[-.38,.28,-.16,.41].map((pan,index)=>{
      const stage=c.createStereoPanner(), gain=c.createGain();
      stage.pan.value=pan; this.connectVoice(gain,stage,index);
      stage.connect(this.master); stage.connect(this.send);
      return gain;
    });
    this.balance();
  }
  balance(){
    if(!this.ctx)return;
    const now=this.ctx.currentTime;
    this.master.gain.setTargetAtTime(this.volume*1.41,now,.012);
    this.voices.forEach((g,i)=>g.gain.setTargetAtTime(this.mix[i],now,.009));
  }
  async play(){
    const token=++this.pending;
    if(!this.ctx)this.init();
    await this.ctx.resume();
    if(token!==this.pending)return;
    if(this.saved>=score.length)this.saved=0;
    this.playing=true;
    this.start();
    this.timer=setInterval(()=>this.schedule(),100);
  }
  pause(){
    ++this.pending;
    if(!this.playing)return;
    this.saved=this.position; this.playing=false;
    clearInterval(this.timer);
    this.retire();
  }
  retire(){
    const now=this.ctx.currentTime;
    for(const g of this.group) {
      g.gain.cancelScheduledValues(now);
      g.gain.setTargetAtTime(0,now,.009);
    }
    const group=this.group;
    for(const node of this.active)node.stop(now+.065);
    setTimeout(()=>group.forEach(g=>g.disconnect()),140);
  }
  // Fade down scheduled notes, including those still in the look-ahead
  // window. A sustained note in the new ensemble resumes at its real age.
  change({position=this.position,tempo=this.tempo,lutes=this.lutes,loop=this.loop}) {
    this.saved=position; this.tempo=tempo; this.lutes=lutes; this.loop=loop;
    if(!this.playing)return;
    this.retire(); this.start();
  }
  start(){
    const c=this.ctx;
    this.origin=c.currentTime+.036;
    this.group=this.voices.map(bus=>{
      const g=c.createGain();
      g.connect(bus); g.gain.value=0;
      g.gain.setTargetAtTime(1,this.origin,.006);
      return g;
    });
    this.active=new Set();
    this.pass=0;
    this.next=score.attacks.findIndex(ev=>ev.time+ev.duration>this.saved);
    if(this.next<0)this.next=score.attacks.length;
    this.schedule();
  }
  schedule(){
    if(!this.playing)return;
    const c=this.ctx;
    if(!this.loop && this.position>=score.length){this.pause(); return;}
    for(;;) {
      if(this.next===score.attacks.length) {
        if(!this.loop)return;
        this.pass++; this.next=0;
      }
      const ev=score.attacks[this.next];
      const time=ev.time+this.pass*score.length;
      const delay=(1+Math.sin(7.23*ev.time+ev.voice*13.9))*.004+ev.voice*.001;
      const start=this.origin+(time-this.saved)*this.unit+delay;
      if(start>c.currentTime+1.65)return;
      this.next++;
      if(start+ev.duration*this.unit<=Math.max(this.origin,c.currentTime))continue;
      const samples=Consort.note(ev,this.lutes,ev.duration*this.unit);
      const b=c.createBuffer(1,samples.length,Consort.rate);
      b.copyToChannel(samples,0);
      const source=c.createBufferSource(), active=this.active;
      source.buffer=b; source.connect(this.group[ev.voice]);
      const at=Math.max(this.origin,start,c.currentTime);
      active.add(source);
      source.onended=()=>{source.disconnect(); active.delete(source);};
      source.start(at,at-start);
    }
  }
}
