// A Penny Short. Original eight-bar dance in 6/8 for four lutes (CC0).
// Each row is a bar, from treble to bass. A note or rest (-) lasts one
// quaver unless followed by a duration, e.g. B4:2 or F#4:0.5.
const bars = [
  ['B4:2 A4 G4 D5:2',              '- D4:2 B3 A3 B3',         'G3:2 B3 D3:2 G3',  'G2:3 - D3:2'],
  ['A4:2 G4 E4:2 G4',              'C4 A3 C4 G3 C4:2',        'F3:3 E3:2 G3',     'F2:3 C3:3'],
  ['F4 A4 D5 C5 B4 A4',            'A3:2 D4 E4:2 C4',         'F3 - F3 A3:2 E3',  'D3:3 A2:3'],
  ['G4:2 F#4 A4:2 D4',             'D4:3 - F#4:0.5 E4:0.5 D4','G3 A3:2 F#3:2 A3', 'D3:3 A2 D3:2'],
  ['- G4 B4 D5 E5 D5',             'B3:2 A3 G3 D4:2',         'D3:2 F#3 G3:2 B3', 'G2:3 B2 D3:2'],
  ['E5:2 C5 B4 A4:0.5 G4:0.5 B4', 'G4 E4:2 D4:3',           'C4:2 G3 - B3 G3',  'C3:3 B2:3'],
  ['A4:2 F4 G4:2 E4',              'C4:2 A3 C4 D4 C4',        'F3 A3:2 G3 E3:2',  'F2:2 A2 C3:3'],
  ['D4 G4:2 F#4 A4 D5',            'A3:2 B3 A3:2 F#4',        'G3 D3 G3 D3:2 A3', 'D3:2 G2 A2 D3:2'],
];

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// Load just the instrument definitions from the town's browser script.
const filename = path.resolve(__dirname, '../audition/instruments.js');
const {rate, note} = vm.runInNewContext(fs.readFileSync(filename, 'utf8') + '\nConsort', {}, {filename});

const unit = .32; // seconds per quaver
const length = Math.round(rate * unit * 6 * bars.length);
const dry = new Float64Array(length);
const curve = [.9, .85, .98, .85, .92, 1, .92, .84];

// A little ebb and flow in the pulse, with the players slightly apart.
const at = t => unit * (t + .021*Math.sin(t*Math.PI/3) + .033*Math.sin(t*Math.PI/12) + .025*Math.sin(t*Math.PI/1.5));
bars.forEach((bar, b) => {
  if (bar.length !== 4 || !curve[b]) throw Error('Missing part or dynamic in bar ' + (b+1));
  bar.forEach((line, voice) => {
    let beat = 0;
    for (const token of line.split(/\s+/)) {
      const [pitch, n=1] = token.split(':');
      const d = Number(n), t = 6*b + beat;
      if (!(d > 0 && d <= 6)) throw Error('Bad duration in ' + token);
      if (pitch !== '-') {
        const [, letter, sharp, octave] = pitch.match(/^([A-G])(#?)(\d)$/);
        const midi = 12*(Number(octave)+1) + 'C D EF G A B'.indexOf(letter) + Number(!!sharp);
        const wave = note({voice, midi, time:t*4/3}, true, (at(t+d)-at(t))*(d<1 ? .83 : .94));
        const first = Math.round(rate*(at(t)+.016+[.012,.02,.007,0][voice]+.004*Math.sin(13*t+voice*2)));
        const accent = beat%3===0 ? 1 : beat%1!==0 ? .68 : .86;
        const gain = curve[b]*[1,.74,.65,.82][voice]*accent*(b===4 && voice===1 ? 1.32 : 1);
        for (let j=0; j<wave.length; j++) dry[(first+j)%length] += wave[j]*gain;
      }
      beat += d;
    }
    if (beat !== 6) throw Error('Wrong duration in bar ' + (b+1) + ', part ' + (voice+1));
  });
});

// Wrap releases and early reflections back over the first beat.
const mix = dry.slice();
for (const [ms, amount] of [[17,.09],[31,.07],[49,.06],[73,.043],[107,.032],[167,.018],[219,.013],[281,.008]]) {
  const offset = Math.round(ms*rate);
  let y = 0;
  for (let i=-500; i<length; i++) {
    y += .38*(dry[(i+length)%length]-y);
    if (i>=0) mix[(i+offset)%length] += amount*y;
  }
}

// Normalise and write little-endian mono PCM for FFmpeg. Keep the published MP3 intact.
const peak = mix.reduce((p, v) => Math.max(p, Math.abs(v)), 0);
const pcm = Buffer.alloc(length*4);
const scale = .78/peak;
for (let i=0; i<length; i++) pcm.writeFloatLE(mix[i]*scale, i*4);
const out = path.resolve(__dirname, '../dist/a-penny-short.f32');
fs.mkdirSync(path.dirname(out), {recursive:true});
fs.writeFileSync(out, pcm);
console.log(out, length, 'samples at', rate, 'Hz,', length/rate, 'seconds');
