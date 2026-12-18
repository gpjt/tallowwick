// Mono note renderers. No samples or network requests. Times are in seconds.
// Keep the articulation deterministic so a repeated comparison is meaningful.
const Consort = (() => {
  const tau = 2 * Math.PI, rate = 32000;
  const {sin, cos, exp, sqrt, min, max, pow} = Math;
  const soft = x => Math.min(1, Math.max(0, x));
  function random(seed) {
    return () => ((seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296);
  }

  // A damped resonator, excited by the friction of a finger, bow or air jet.
  function band(hz, width) {
    const r = exp(-Math.PI * width / rate);
    const a = 2 * r * cos(tau * hz / rate), b = r * r;
    const c = sqrt(1-b) * sin(tau * hz / rate);
    let u = 0, v = 0;
    return x => { const y = c*x + a*u - b*v; v = u; u = y; return y; };
  }
  const peak = (hz, centre, width) => 1 / (1 + ((hz - centre) / width)**2);

  // Sum the modes of a pair of plucked gut strings. The position of the
  // fingertip selects harmonic nulls. Upper modes die off before the lower
  // ones, with a little dispersion and a delayed second course member.
  function pluck(f, seconds, voice, rng) {
    const tail = min(.66, .13 + seconds*.22);
    const data = new Float32Array(Math.ceil((seconds + tail)*rate));
    const point = .135 + rng()*.078 + voice*.008;
    const size = [1.32, 1.12, .94, .79][voice];
    const bridge = band(187*size, 51), bowl = band(410*size, 72), nail = band(2400, 1300);
    for (let string=0; string<2; string++) {
      const lag = string ? Math.floor(rate*(.005 + .005*rng())) : 0;
      const octave = string && f < 128;
      const base = f * (string ? (octave ? 2 : 1) * (1 + .0013 + .0021*rng()) : 1);
      const gain = string ? (octave ? .31 : .61) : 1;
      const p = point + string*.018;
      for (let n=1; n<=32 && n*base<9800; n++) {
        const hz = n*base*sqrt(1+.000018*(n*n-1));
        const shape = sin(Math.PI*n*p) / (sin(Math.PI*p)*pow(n,1.42));
        const body = .73 + .59*peak(hz,187*size,49) + .36*peak(hz,423*size,89)
          + .26*peak(hz,1160*size,265);
        const loss = 1.55 + hz*.00165 + .22*n + .024*n*n + .35*rng();
        const length = min(data.length, lag+Math.ceil(rate*8/loss));
        const r = exp(-loss/rate), a = 2*cos(tau*hz/rate)*r;
        const level = .133*body*shape*gain;
        let y=0, z=-level*sin(tau*hz/rate)/r;
        for (let i=lag; i<length; i++) {
          data[i] += y;
          const next = a*y-r*r*z; z=y; y=next;
        }
      }
    }
    const start = seconds*rate, stop = 1/(data.length-start);
    for (let i=0; i<data.length; i++) {
      const t=i/rate;
      if (t<.12) {
        const x=(rng()-.5)*exp(-125*t);
        data[i] += .069*bridge(x) + .055*bowl(x) + .04*nail(x);
      }
      data[i] *= soft(i/39) * soft((data.length-1-i)*stop)**2;
    }
    return data;
  }

  // Two phase-aligned spectra per pitch. Interpolating between them lets
  // bow pressure and air supply move the brightness within a single note.
  const tableSize=2048, waves = new Map();
  function spectrum(f, voice) {
    const key = voice+':'+f.toFixed(2);
    if (waves.has(key)) return waves.get(key);
    const low=new Float32Array(tableSize+1), high=low.slice();
    let power=0;
    for (let n=1; n*f<9600 && n<=64; n++) {
      const hz=n*f;
      let h;
      if (voice===0) {
        h=([0,1,.215,.091,.065,.028,.018,.009,.005][n] || 0);
      } else if (voice===1) {
        // Capped reed. Its nasal third and fifth ride above a soft fundamental.
        h=(n%2 ? 1 : .19)*(.84+.79*peak(hz,945,320)+.66*peak(hz,2050,390))/pow(n,.93);
      } else {
        const scale=voice===2 ? 1 : .74;
        const box=.56 + .96*peak(hz,195*scale,51)+1.04*peak(hz,460*scale,81)
          +.72*peak(hz,722*scale,125)+.58*peak(hz,2180*scale,405);
        h=box*(.48+.65*Math.abs(sin(n*.43+.19)))/pow(n,.91);
      }
      if (!h) continue;
      h /= 1+(hz/4700)**2;
      power+=h*h;
      const dark=h/(1+(hz/(voice===1?1450:1120))**2);
      const phase=sin(n*151.8+voice)*.62;
      for (let i=0;i<tableSize;i++) {
        const val=sin(phase+n*tau*i/tableSize);
        low[i]+=dark*val; high[i]+=h*val;
      }
    }
    for (const data of [low,high]) {
      for (let i=0;i<tableSize;i++) data[i]/=sqrt(power);
      data[tableSize]=data[0];
    }
    waves.set(key,[low,high]);
    return [low,high];
  }
  function sustain(f, seconds, voice, rng) {
    const bow=voice>=2;
    const [low,high]=spectrum(f,voice);
    const attack=min(seconds*.29, (bow ? .072:.049)*(.8+.41*rng()));
    const release=min(seconds*.26,bow ? .127:.069);
    const length=seconds*(bow ? .975:.932);
    const data=new Float32Array(Math.ceil(rate*(length+release*.55)));
    const hiss=band([2550,1710,2790,1940][voice],1150), air=band(f*1.013,96);
    const vibrato=tau*(4.65+.74*rng()), phase=rng()*tau;
    const depth=(bow ? .0038:.0019)*(.61+.5*rng());
    const colour=[.25,.39,.45,.36][voice]+.14*rng();
    const level=[.098,.089,.123,.144][voice];
    const step=f*tableSize/rate;
    let pos=0, drift=0;
    for (let i=0;i<data.length;i++) {
      const t=i/rate, start=soft(t/attack), end=soft((data.length-1-i)/(rate*release));
      const trem=sin(t*vibrato+phase+.36*sin(t*9)), breath=sin(t*12+phase);
      const vibr=depth*trem*soft((t-.05)*4);
      const x=rng()-.5;
      drift=.997*drift+.00009*x;
      pos+=step*(1+vibr+drift-.018*(1-start)**3+.00095*breath-.0025*(1-end));
      if(pos>=tableSize)pos-=tableSize;
      const j=pos|0, u=pos-j;
      const a=low[j]+(low[j+1]-low[j])*u, b=high[j]+(high[j+1]-high[j])*u;
      const swell=sin(Math.PI*i/data.length);
      const tone=a+(b-a)*(colour+.13*breath+.12*swell-.23*(1-end)+.22*(1-start));
      const noise=(hiss(x)*.082+air(x)*.15)*((bow ? .64:1)+3.6*(1-start)**2);
      const env=start*start*(3-2*start)*end*end*(3-2*end);
      data[i]=level*env*(tone+noise)*(.83+.16*swell+.03*trem+.028*breath);
    }
    return data;
  }
  function note(ev, lutes, seconds) {
    const {midi,voice,time}=ev;
    const rng=random(82763*midi+voice*917+time*1026);
    // Slightly narrow fifths and sweeter thirds in the home key.
    const cents=[0,-3,-3,-5,-9,-1,-6,-2,-5,-6,-2,-9][midi%12];
    const f=440*2**((midi-69+(cents+6+(rng()-.5)*3)/100)/12);
    const samples=lutes ? pluck(f,seconds,voice,rng) : sustain(f,seconds,voice,rng);
    const weight=time%8===0 ? 1.085 : time%4===0 ? 1 : time%2===0 ? .947 : .86;
    const level=weight*(.92+.155*rng())*(lutes?[1.02,.92,1.00,1.14][voice]:1);
    for(let i=0;i<samples.length;i++)samples[i]*=level;
    return samples;
  }

  // Short stereo room: a few early reflections, then a soft diffuse tail.
  function room(ctx) {
    const r=ctx.sampleRate, b=ctx.createBuffer(2,Math.ceil(1.7*r),r);
    const rng=random(430);
    for(let ch=0;ch<2;ch++) {
      const d=b.getChannelData(ch);
      let s=0;
      for(let i=Math.floor(.03*r);i<d.length;i++){
        const t=i/r;
        s+=((rng()*2-1)-s)*(.52*exp(-2.2*t));
        d[i]=s*exp(-4.2*t);
      }
      for(const dt of [.013,.021,.036,.048,.067]) d[Math.floor((dt+.004*rng())*r)]+=3.8;
    }
    return b;
  }
  return {note, room, rate};
})();
