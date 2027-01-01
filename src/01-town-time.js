// Seconds since the Unix epoch. A preview changes this browser alone.
// Read the fragment before wwwadArrival tidies up incoming portal links.
function previewTime(hash) {
  const q = new URLSearchParams(hash.replace(/^#/,''));
  const value = q.get('time') ?? q.get('clock');
  return /^\d{1,10}(?:\.\d+)?$/.test(value) ? Number(value) : null;
}
let preview = previewTime(location.hash);
let timeShift = preview === null ? 0 : preview - Date.now()/1000;
const liveTime=()=>Date.now()/1000 + timeShift;
// Shot tools can freeze a frame without freezing the Web Audio scheduler.
const townTime=()=>TEST?.clock ?? liveTime();

// The clock tries to strike on the UTC hour. Seconds within the attempt
// drive both the mechanism and the cues in 84-bells.js, even on a late arrival.
const CLOCK_PERIOD=3600, CLOCK_BLOWS=[4.5,6.35,8.2,10.05], CRASH=15;
const THROW=16, IMPACT=17.8, LAND=18.45;
const incidentTime=()=>townTime()%CLOCK_PERIOD;
function ease(t,start,end) {
  const u=clamp((t-start)/(end-start),0,1);
  return u*u*(3-2*u);
}
function recoil(t,rate=20) {
  return t<0 || t>2 ? 0 : Math.sin(t*rate)*Math.exp(-4*t);
}
// A replay can rewind even a fraction of a second. Retire queued bells and
// lute notes immediately, without waiting for the drift check in schedule().
function seekTown(seconds) {
  timeShift = seconds === null ? 0 : seconds - Date.now()/1000;
  if (marketMusic.playing) marketMusic.change({});
}
addEventListener('hashchange', () => {
  const requested = previewTime(location.hash);
  if(requested === preview) return;
  preview = requested;
  seekTown(preview);
});
