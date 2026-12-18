const $=id=>document.getElementById(id);
const player=new Player();
$('engraving').innerHTML=ink.hero();
const names=['Dessus','Haute-contre','Taille','Basse'];
const instruments=['Treble recorder','Alto crumhorn','Tenor viol','Bass viol'];
const luteNames=['Treble lute','Alto lute','Tenor lute','Bass lute'];
const colours=['#a3472d','#246459','#855c1c','#695170'];
const tints=['#f1c8a9','#c9ddca','#f0d496','#ded1df'];
function pressed(el,value){el.setAttribute('aria-pressed',String(value));}
function fill(el){el.style.setProperty('--fill',el.value/el.max*100+'%');}
const parts=names.map((name,v)=>{
  const div=document.createElement('div');
  div.className='track';
  div.style.setProperty('--color',colours[v]);
  div.style.setProperty('--tint',tints[v]);
  div.innerHTML=`<div class="label"><div class="badge"></div><div><strong></strong><em>${name}</em></div></div>
    <div class="staff" title="Click the score to seek"><canvas aria-label="${name} part"></canvas></div>
    <div class="controls">
    <input type="range" min="0" max="125" value="100" aria-label="${name} volume">
    <button class="mute" aria-label="Mute ${name}">Mute</button>
    <button class="solo" aria-label="Solo ${name}">Solo</button></div>`;
  $('tracks').append(div);
  const el=sel=>div.querySelector(sel);
  const p={div, v, mute:false, solo:false, canvas:el('canvas'),volume:el('input'), badge:el('.badge'), name:el('strong')};
  p.volume.oninput=balance;
  for(const key of ['mute','solo']) {
    const b=el('.'+key);
    p[key+'El']=b;
    b.onclick=()=>{p[key]=!p[key]; if(p[key])p[key==='solo'?'mute':'solo']=false; balance();};
  }
  p.canvas.onclick=e=>{
    const f=clamp((e.offsetX-p.left)/p.width,0,.999);
    seek(p.from+f*p.span);
  };
  return p;
});
function clamp(x,a,b){return Math.min(b,Math.max(a,x));}
function balance(){
  const solos=parts.some(p=>p.solo);
  for(const p of parts) {
    fill(p.volume);
    pressed(p.muteEl,p.mute); pressed(p.soloEl,p.solo);
    const off=p.mute || (solos&&!p.solo);
    p.div.classList.toggle('off',off);
    player.mix[p.v]=off ? 0 : p.volume.value/100;
  }
  player.volume=+$('volume').value/100;
  fill($('volume'));
  $('silence').querySelector('use').setAttribute('href',player.volume?'#sound':'#silent');
  label($('silence'),player.volume?'Mute all':'Unmute all');
  player.balance();
}
function label(button,text){button.setAttribute('aria-label',text);button.title=text;}
function ensemble(lutes){
  if(lutes!==player.lutes)player.change({lutes});
  pressed($('mixed'),!lutes); pressed($('lutes'),lutes);
  for(const p of parts) {
    p.name.textContent=(lutes?luteNames:instruments)[p.v];
    p.badge.innerHTML=ink.icon(lutes?'lute':['recorder','reed','viol','viol'][p.v]);
  }
}
$('mixed').onclick=()=>ensemble(false);
$('lutes').onclick=()=>ensemble(true);
$('volume').oninput=balance;
let remembered=76;
$('silence').onclick=()=>{
  const slider=$('volume');
  if(+slider.value){remembered=slider.value;slider.value=0;}
  else slider.value=remembered;
  balance();
};
$('reset').onclick=()=>{
  for(const p of parts){p.mute=p.solo=false;p.volume.value=100;}
  balance();
};
$('notes').onclick=()=>$('about').showModal();
$('close').onclick=()=>$('about').close();
$('about').onclick=e=>{
  const r=$('about').getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('about').close();
};

function timecode(t){return Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');}
function seek(position){
  position=clamp(position,0,score.length);
  if(position===score.length)player.pause();
  player.change({position}); draw();
}
function tempo(n){
  const value=clamp(Math.round(+n||player.tempo),32,92);
  $('bpm').value=value;
  if(value!==player.tempo)player.change({tempo:value});
  draw();
}
$('bpm').onchange=e=>tempo(e.target.value);
$('bpm').onkeydown=e=>{if(e.key==='Enter')e.target.blur();};
$('slower').onclick=()=>tempo(player.tempo-2);
$('faster').onclick=()=>tempo(player.tempo+2);
$('seek').max=score.length;
$('seek').oninput=e=>seek(+e.target.value);
$('repeat').onclick=()=>{player.change({loop:!player.loop});pressed($('repeat'),player.loop);};
$('restart').onclick=()=>seek(0);
$('playback').onclick=async()=>{
  $('error').hidden=true;
  try {
    if(player.playing)player.pause();
    else await player.play();
    draw();
  } catch(e) {
    player.pause();
    $('error').hidden=false;
    $('error').textContent='Audio could not start. Allow sound for this page and try again.';
    console.error(e);
  }
};
let keyboardFocus=false;
document.addEventListener('pointerdown',()=>{keyboardFocus=false;});
document.addEventListener('keydown',e=>{
  if(e.key==='Tab')keyboardFocus=true;
  if($('about').open||e.altKey||e.metaKey||e.ctrlKey||e.target.tagName==='INPUT')return;
  if(e.code==='Space' && !(e.target.tagName==='BUTTON' && e.target!==$('playback') && keyboardFocus)){
    e.preventDefault(); if(!e.repeat)$('playback').click();
  }
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();
    seek((Math.min(42,Math.floor(player.position/16))+(e.key==='ArrowLeft'?-1:1))*16);
  }
});

// The timeline is an overview of the score's density, shared by both mixes.
function context(canvas) {
  const scale=Math.min(3,window.devicePixelRatio || 1);
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if(canvas.width!==Math.floor(w*scale)||canvas.height!==Math.floor(h*scale)){
    canvas.width=w*scale; canvas.height=h*scale;
  }
  const ctx=canvas.getContext('2d');
  ctx.setTransform(scale,0,0,scale,0,0);ctx.clearRect(0,0,w,h);
  return {ctx,w,h};
}
function overview(){
  const {ctx,w,h}=context($('wave'));
  for(let x=0;x<w;x+=3.4) {
    const t=x/w*score.length;
    let amp=0;
    for(const ev of score.attacks) {
      if(ev.time>t+1)break;
      if(ev.time+ev.duration<t)continue;
      amp+=.53+.47*Math.exp(-Math.abs(t-ev.time));
    }
    const size=clamp((.69+.24*Math.cos(x*104)+.15*Math.sin(x*5.1))*amp*.252,.085,.99);
    ctx.fillStyle='#edcf91';
    ctx.fillRect(x,(1-size)*h*.5,2,size*h);
  }
}

// A moving reading window in the score's original soprano, alto, tenor
// and bass clefs. Scale horizontal spacing by time across all four staves.
function staff(p,t){
  const {canvas,v}=p;
  const bars=canvas.clientWidth<410 ? 1:2;
  const from=Math.min(42,Math.floor(t/(16*bars))*bars)*16;
  const span=from===672 ? 24:16*bars;
  const {ctx:c,w,h}=context(canvas);
  c.globalAlpha=1;
  const gap=h<60?7:7.6, y=h/2;
  const left=41, width=w-left-3, x=beat=>left+(beat-from)/span*width;
  Object.assign(p,{from,span,left,width});
  const line=(a,b,d,e,weight=1)=>{
    c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.lineWidth=weight;c.stroke();
  };
  const oval=(xx,yy,rx,ry,angle=0,open=false)=>{
    c.beginPath();c.ellipse(xx,yy,rx,ry,angle,0,Math.PI*2);
    if(open){c.lineWidth=1.55;c.stroke();}else c.fill();
  };
  c.strokeStyle='#a8916f';
  for(let i=-2;i<=2;i++)line(0,y+i*gap,w,y+i*gap,.72);
  for(let i of [0,w-1,...(span===32?[x(from+16)-6]:[])])line(i,y-2*gap,i,y+2*gap,.95);
  c.fillStyle=c.strokeStyle='#59452e';
  c.save();
  c.translate(5,y+gap*[2,0,-1,-1][v]);
  if(v===3) {
    oval(4,0,2.7,2.6);
    c.fill(new Path2D('M2 0 C0 -11 17 -11 17 0 Q17 11 1 17 Q14 9 13 -1 C13 -9 4 -9 2 0'));
    oval(21,-3.6,1.4,1.4);oval(21,3.6,1.4,1.4);
  } else {
    c.fillRect(1,-13,4,26);c.fillRect(6.6,-13,1.2,26);
    for(let i=0;i<2;i++){
      c.fill(new Path2D('M8 0L11 -6Q11 -2 14 -2C21 -2 18 -16 12 -11Q16 -5 10 -7C6 -16 25 -15 21 -5Q19 0 14 -1L11 1Z'));
      c.scale(1,-1);
    }
  }
  c.restore();
  const clef=[32,28,26,22][v];
  for(const ev of score.parts[v]){
    if(ev.time<from||ev.time>=from+span)continue;
    const px=x(ev.time), dur=ev.duration, current=t>=ev.time&&t<ev.time+dur;
    const rest=ev.midi===null;
    const pos=rest?0:'CDEFGAB'.indexOf(ev.name[0])+7*Number(ev.name.at(-1))-clef;
    const py=y-pos*gap/2;
    const active=player.playing&&current;
    c.fillStyle=c.strokeStyle=active?colours[v]:'#392f24';
    if(rest) {
      if(dur===2) {
        c.save();c.translate(px,y);
        c.fill(new Path2D('M-3 -11L3 -4L0 1L4 5Q-4 3 0 10Q-8 3 1 3L-4 -1L0 -5Z'));c.restore();
      } else {
        const a=dur===16 ? x(ev.time+8):px;
        c.fillRect(a-4,y+(dur===4?-3.5:-gap),8,dur===16?gap:3.5);
      }
      continue;
    }
    if(active) {
      c.save();c.globalAlpha=.18;oval(px,py,11,11);c.restore();
    }
    if(Math.abs(pos)>=6)line(px-7,py,px+7,py,.9);
    if(ev.name.length===3){
      c.font='15px serif';c.fillText(ev.name[1]==='#'?'♯':'♭',px-14,py+4);
    }
    oval(px,py,dur>=8?5.4:4.15,2.9,-.35,dur>=4);
    if(dur>=16){line(px-6,py-6,px-6,py+6);line(px+6,py-6,px+6,py+6);}
    if(dur<8) {
      const dir=pos>=0?-1:1, sx=px+dir*3.8, sy=py-dir*19;
      line(sx,py,sx,sy,1.12);
      if(dur<=1){
        c.save();c.translate(sx,sy);c.scale(1,dir);
        const flag=new Path2D('M0 0 Q9 5 5 13 Q6 7 0 4Z');
        c.fill(flag);if(dur<1){c.translate(0,4);c.fill(flag);}
        c.restore();
      }
    }
    if(dur===3||dur===6)oval(px+7,py-(pos%2?0:3),1.2,1.2);
    if(ev.tie||ev.linked){
      const py2=py+(pos>=0?5:-5);
      const a=ev.tie?px:Math.max(left-13,px-16), b=ev.tie?Math.min(w,x(ev.time+dur)):px;
      c.beginPath();c.moveTo(a,py2);c.quadraticCurveTo((a+b)/2,py2+(pos>=0?7:-7),b,py2);
      c.lineWidth=1;c.stroke();
    }
  }
  c.strokeStyle=colours[v]; c.globalAlpha=player.playing ? .84:.43;
  line(x(t),y-gap*2-6,x(t),y+gap*2+6,1.5);
}

let shown=null, lastTime=-1;
function draw(){
  const t=player.position, bar=Math.min(score.bars,Math.floor(t/16)+1);
  if(shown!==player.playing){
    shown=player.playing;
    $('playback').querySelector('use').setAttribute('href',shown?'#pause':'#play');
    label($('playback'),shown?'Pause':'Play');
    $('playback').title+=' (Space)';
  }
  $('bar').textContent='Bar '+bar+' / '+score.bars;
  $('elapsed').textContent=timecode(t*player.unit);
  $('duration').textContent=timecode(score.length*player.unit);
  $('needle').style.left=(t/score.length*100)+'%';
  $('wave').parentElement.style.setProperty('--played',(t/score.length*100)+'%');
  $('seek').value=t;
  $('seek').setAttribute('aria-valuetext','Bar '+bar+', '+timecode(t*player.unit));
  for(const p of parts)staff(p,t);
  lastTime=t;
}
function tick(){
  if(player.playing!==shown||Math.abs(player.position-lastTime)*player.unit>=1/32)draw();
  requestAnimationFrame(tick);
}
ensemble(false);balance();overview();draw();tick();
window.addEventListener('resize',()=>{overview();draw();});
