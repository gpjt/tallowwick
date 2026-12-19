// The open air above the market. The music player's clock ticks even when
// the renderer is slow. Wind and calls share its mute, but have no beats.
class RooftopSounds {
  constructor(ctx,master,send) {
    this.ctx=ctx;
    this.level=ctx.createGain();
    this.level.gain.value=0;
    this.air=ctx.createBiquadFilter();
    this.air.Q.value=-3;
    this.air.connect(this.level).connect(master);
    this.level.connect(send);
    this.calls=new Set();
    this.next=ctx.currentTime+3+Math.random()*3;
    this.phase=TAU*Math.random();

    // Two stretches of the same noise pass the listener at different rates.
    // Gusts open the filters as they swell, reaching one ear before the other.
    const noise=ctx.createBuffer(1,16000*6,16000);
    const data=noise.getChannelData(0);
    for(let i=0;i<data.length;i++)data[i]=2*Math.random()-1;
    this.wind=[-1,1].map(side=>{
      const source=ctx.createBufferSource(), pan=ctx.createStereoPanner();
      const cut=ctx.createBiquadFilter(), rush=ctx.createBiquadFilter(), breath=ctx.createBiquadFilter();
      const gain=ctx.createGain(), hiss=ctx.createGain();
      source.buffer=noise;
      source.loop=true;
      source.playbackRate.value=side<0 ? 1 : .893;
      cut.type='highpass'; cut.frequency.value=85;
      rush.Q.value=-2;
      breath.type='bandpass'; breath.Q.value=1.1;
      hiss.gain.value=.16;
      gain.gain.value=0; pan.pan.value=side*.73;
      source.connect(cut).connect(rush).connect(gain);
      cut.connect(breath).connect(hiss).connect(gain);
      gain.connect(pan).connect(this.air);
      source.start(0,side<0 ? 0 : 2);
      return {source,side,gain:gain.gain,rush:rush.frequency,breath:breath.frequency};
    });
  }

  listen({x,y,z},yaw) {
    this.yaw=yaw;
    // Both flights cover half the change in sound. The landing is at 4 m,
    // the gallery at 9 m. Start with the former landing's gain and tone.
    const height=clamp(y-walker.body.eye,0,9);
    const climb=height<=4 ? .5*height/4 : .5+.5*(height-4)/5;
    const openGain=THREE.MathUtils.lerp(.38116,1,climb);
    const inside=rooms.some(r=>y>=r.y && y<r.y+r.h && Math.abs(x-r.x)<r.w/2 &&
      (z-r.z)*r.turn<=0 && (z-r.z)*r.turn>=-r.d);
    const under=floors.some(f=>x>=f.x0 && x<=f.x1 && z>=f.z0 && z<=f.z1 &&
      (typeof f.y==='function' ? f.y(x,z) : f.y)>y);
    const exposure=openGain*(inside ? .15 : under ? .55 : 1);
    if(this.exposure===exposure)return;
    this.exposure=exposure;
    const now=this.ctx.currentTime;
    this.level.gain.setTargetAtTime(exposure,now,.28);
    this.air.frequency.setTargetAtTime(inside ? 800 : THREE.MathUtils.lerp(4111,6000,climb),now,.22);
  }

  tick() {
    const now=this.ctx.currentTime;
    for(const w of this.wind) {
      const t=now+this.phase+w.side*.37;
      const gust=.5+.24*Math.sin(.82*t)+.16*Math.sin(.37*t)+.10*Math.sin(1.83*t+w.side);
      w.gain.setTargetAtTime(.032+.042*gust,now,.22);
      w.rush.setTargetAtTime(330+400*gust,now,.22);
      w.breath.setTargetAtTime(980+560*gust+130*Math.sin(2.4*t),now,.18);
    }
    if(now>=this.next) {
      const angle=Math.random()*TAU, pitch=690+Math.random()*130;
      const long=Math.random()<.65;
      this.cry(now+.05,angle,pitch,long,1);
      if(Math.random()<.62) {
        const second=now+(long ? 1.05 : .58)+Math.random()*.32;
        this.cry(second,angle+.14,pitch*.96,false,.77);
        if(Math.random()<.4)this.cry(second+1.6,angle+2.2,pitch*1.16,false,.49);
      }
      this.next=now+10+Math.random()*8;
    }
    for(const bird of this.calls) {
      const bearing=bird.angle+.24*(now-bird.at)+this.yaw;
      bird.pan.setTargetAtTime(.74*Math.sin(bearing),now,.08);
    }
  }

  // A gull's long rising, breaking cry and the shorter answering yelps.
  // Jitter in the pitch and a rough, breathy attack keep the harmonics
  // from sounding like a clean whistle.
  cry(at,angle,pitch,long,volume) {
    const duration=(long ? .86 : .39)*(.87+Math.random()*.26);
    const rate=22050;
    const buffer=this.ctx.createBuffer(1,Math.round(duration*rate),rate);
    const samples=buffer.getChannelData(0);
    const {sin,exp}=Math;
    let phase=0,rough=0;
    for(let i=0;i<samples.length;i++) {
      const u=i/samples.length, t=i/rate;
      const lift=1-exp(-u*16), fall=u**2;
      const breakAtThroat=exp(-196*(u-.31)**2);
      const bend=long ? .78+.57*lift-.52*fall-.16*breakAtThroat : .84+.34*lift-.46*u;
      const noise=2*Math.random()-1;
      rough+=(noise-rough)*.07;
      phase+=TAU*pitch/rate*(bend+.016*sin(37*t+2*u*u)+.088*rough);
      const rasp=.65+.26*sin(104*t+3*sin(28*t))+.55*rough;
      const voice=sin(phase)+(.64+.2*lift)*sin(2*phase)+rasp*(.52*sin(3*phase)+.23*sin(4*phase));
      const envelope=(1-exp(-u*34))*(1-exp((u-1)*11))*(1-.38*u);
      samples[i]=.016*volume*envelope*(voice*(1+.48*rough)+noise*(.08+.22*(1-lift)));
    }
    const source=this.ctx.createBufferSource(), pan=this.ctx.createStereoPanner();
    const bird={source,at,angle,pan:pan.pan};
    this.calls.add(bird);
    source.buffer=buffer;
    source.connect(pan).connect(this.air);
    source.onended=()=>this.calls.delete(bird);
    source.start(at);
  }
  stop() {
    const now=this.ctx.currentTime;
    this.level.gain.setTargetAtTime(0,now,.012);
    for(const w of this.wind)w.source.stop(now+.08);
    for(const bird of this.calls)bird.source.stop(now+.08);
  }
}
