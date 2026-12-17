// ===========================================================================
// The portal: a doorway in the east wall that leads to another site. A portal
// is a link. Walking into it takes the browser to the other site's address, as
// clicking a link would, and the Back button comes back. What happens on
// walking in is wwwad-core's (wwwad-links.js); this file draws the doorway,
// says when the visitor is near it or in it, and names where it leads.
//
// To add a portal: another entry in PORTALS, something drawn for it, and its
// own "near" and "through" in portalFrame. To have people arrive here from
// another site, that site's portal asks for one of this site's places by
// name: here, 'Amagasa door' (see PLACES in 90-walk.js and place.json).
// ===========================================================================

// Where each portal leads, written here as a link's address is written in a page. A test can name other addresses (portalHref).
const PORTAL_HREF = (TEST && TEST.portalHref) || {};
const PORTALS = [
  // key: this page's name for it. label: what the visitor is told. href: the other site. arrive: the place there to appear at
  // (one of that site's arrival points, by name). back: the place here to come back to when the visitor presses Back.
  { key: 'amagasa', label: 'Amagasa Street', href: PORTAL_HREF.amagasa || 'https://amagasa.gpjt.dev/', arrive: 'tallowwick-gate', back: 'Amagasa door' },
];
const PORTAL_AT = { x: YARD, z: 0, w: 1.8, h: 2.4 };       // the doorway: in the east wall, this wide and this high

// A glimpse into rainy Amagasa, painted in perspective on a 576 x 768 card.
// The fixed shop lettering uses the local Japanese font when available.
function amagasaView(ctx,w,h) {
  const rand=paintRandom(416), ink='#12102e', cyan='#75fcff', pink='#ff3e91';
  function rect(c,x,y,width,height) {
    ctx.fillStyle=c;
    ctx.fillRect(x,y,width,height);
  }
  function poly(c,...pts) {
    ctx.fillStyle=c;
    ctx.beginPath();
    for(const [x,y] of pts) ctx.lineTo(x,y);
    ctx.closePath(); ctx.fill();
  }
  function line(c,width,x,y,u,v) {
    ctx.strokeStyle=c; ctx.lineWidth=width;
    ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(u,v); ctx.stroke();
  }
  function halo(x,y,r,c) {
    const g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,c); g.addColorStop(1,c.slice(0,7)+'00');
    rect(g,x-r,y-r,2*r,2*r);
  }
  function sign(x,y,width,height,slant,c,text,vertical=false) {
    ctx.save(); ctx.translate(x,y); ctx.transform(1,slant,0,1,0,0);
    rect(ink,-5,-5,width+10,height+10);
    ctx.shadowColor=c; ctx.shadowBlur=19;
    rect(c,0,0,width,height);
    ctx.shadowBlur=0;
    ctx.fillStyle=vertical?ink:'#fffbe5';
    ctx.textAlign='center'; ctx.textBaseline='middle';
    const size=vertical ? width*.76 : Math.min(height*.83,width/text.length);
    ctx.font='bold '+size+'px "Noto Sans CJK JP", sans-serif';
    if(vertical) [...text].forEach((letter,i)=>ctx.fillText(letter,width/2,height*(i+.5)/text.length));
    else ctx.fillText(text,width/2,height*.5,width*.93);
    ctx.restore();
  }

  // Cool silhouettes, stacked windows, a gap between the high buildings.
  rect('#493f78',0,0,w,h);
  halo(264,429,334,'#ec91b7');
  for(let i=0;i<16;i++) {
    const x=rand()*w, y=rand()*312;
    rect('#383163',x,y,64,530-y);
    for(let j=0;j<20;j++) rect(rand()<.4?'#ffbf90':'#625889',x+rand()*53,y+rand()*(506-y),6,10);
  }
  for(const s of [-1,1]) {
    const x=d=>264+s*d;
    for(const k of [.31,.49,.73,1,1.58,2.12]) {
      const a=x(86*k), b=x(160*k), top=497-486*k, bottom=495+70*k;
      poly(k<.7?'#322952':ink,[a,top],[b,top-201*k],[b,bottom+64*k],[a,bottom]);
      for(let j=0;j<8;j++){
        const y=top+j*48*k;
        line('#4a4371',21*k,a,y,b,y-(496-y)*.68);
        for(let i=0;i<4;i++){
          const u=i*.25;
          line(rand()<.29?'#ffd3a0':'#191831',13*k,a+(b-a)*u,y-(496-y)*.68*u,
               a+(b-a)*(u+.19),y-(496-y)*.68*(u+.19));
        }
      }
      line(ink,7*k,a,top,a,bottom);
      line(s<0?cyan:pink,3*k,a,415-40*k,b,358-70*k);
      line('#7a4686',6*k,a,bottom-41*k,b,bottom+12*k);
    }
  }

  // Wet asphalt and the broken reflections cast by the light boxes.
  const road=ctx.createLinearGradient(0,504,0,h);
  road.addColorStop(0,'#e6c6ee'); road.addColorStop(.33,'#625695'); road.addColorStop(1,'#141934');
  rect(road,0,504,w,h-504);
  for(const [x,color] of [[74,cyan],[170,'#ffb952'],[256,'#efddff'],[383,pink],[481,'#fc6153']]){
    for(let i=0;i<130;i++){
      const d=rand(),u=264+(x-264)*(.19+1.33*d),y=504+264*d;
      rect(color+'45',u+(rand()-.7)*(14+80*d),y,3+rand()*(12+30*d),1+rand()*3);
    }
  }
  for(const [x,y] of [[0,648],[576,678]]) {
    poly(ink,[x,494],[264,494],[x,y]);
    line(x?pink:cyan,4,x,y,264,499);
  }
  for(let i=0;i<80;i++){
    const x=rand()*w, y=561+rand()*204;
    ctx.beginPath(); ctx.ellipse(x,y,rand()*13+2,1.9,0,0,TAU);
    ctx.strokeStyle='#c2eaff67'; ctx.lineWidth=1; ctx.stroke();
  }

  // Far shop lights, cables, and the strip of windows bridging the street.
  for(let j=0;j<48;j++){
    const x=rand()*110+209,y=rand()*157+341;
    rect([cyan,pink,'#fff5ba'][j%3],x,y,4+rand()*9,3+rand()*13);
  }
  for(const [y,bow] of [[16,119],[38,147],[93,157],[319,46]]){
    ctx.beginPath(); ctx.moveTo(0,y);
    ctx.quadraticCurveTo(339,y+bow,w,y-47); ctx.strokeStyle=ink; ctx.lineWidth=4; ctx.stroke();
  }
  rect(ink,161,339,250,42);
  for(let i=0;i<29;i++) rect(i%3?'#ffc869':'#ac6079',169+i*8,345,6,9);
  line('#774874',4,165,374,408,374);
  halo(263,487,140,'#ded1ff');
  halo(260,475,41,'#fff7e2');

  // Cold drinks on the left. Draw the cabinets in successively closer bays.
  for(const x of [159,88,-18]) {
    const k=(255-x)/240;
    ctx.save(); ctx.translate(x,483); ctx.scale(k,k);
    rect(ink,0,-103,102,238);
    rect('#9cdeef',5,-96,92,155);
    for(let j=0;j<3;j++){
      rect('#54688e',6,j*38-53,90,6);
      for(let i=0;i<6;i++) {
        const c=['#366cbd','#fa498e','#327cad','#ff8939','#774bba'][(i+j)%5];
        rect(c,10+i*14,j*38-77,10,23);
        rect('#defcff',10+i*14,j*38-71,10,5);
      }
    }
    rect('#2f345a',3,61,97,51); rect(cyan,71,68,17,7);
    rect(ink,17,76,45,19); ctx.restore();
  }
  sign(12,338,111,42,.35,'#107fa3','飲料');
  sign(111,116,58,197,.02,'#ffe573','蓄電池',true);
  sign(185,281,34,124,0,'#ffd966','電気',true);
  sign(314,147,36,138,0,'#fa794d','食堂',true);
  sign(415,263,113,91,-.64,'#fc582e','不動産');
  sign(385,399,58,48,-.41,'#b41465','酒場');
  // Recesses under the neon, with narrow door lights and a menu board.
  for(const x of [387,462,533]) {
    const y=495+(x-264)*.55;
    rect('#251936',x,475,48,y-475);
    line('#66406a',4,x,467,x,y);
    line('#4c3663',4,x+40,475,x+40,y+21);
    rect(pink,x+7,y-50,3,18);
    rect('#75fcff',x+18,y-55,7,3);
  }
  for(const [y,c] of [[450,cyan],[466,pink],[507,cyan]]) line(c,5,452,y,561,y-38);
  halo(146,218,122,'#ffb92b66');
  halo(48,495,142,'#75fcff55');
  halo(456,406,117,'#ff3e9155');
  for(let i=0;i<245;i++){
    const x=rand()*w,y=rand()*h;
    line('#d6efff70',.6+rand()*1.5,x,y,x-2,y+rand()*31);
  }
}

// A single transparent mesh for the long foreground streaks. Keep each
// streak inside the portal rectangle, even when viewed from the side.
function portalRain(gate,w,h) {
  if(REDUCED) return;
  const rand=paintRandom(119);
  const rain=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1),
    new THREE.MeshBasicMaterial({color:0xc2ecff,transparent:true,opacity:.61,depthWrite:false}),72);
  const drops=Array.from({length:rain.count},()=>({
    x:(rand()-.5)*(w-.02), offset:rand(), speed:1.1+rand(), length:.036+rand()*.134
  }));
  const matrix=new THREE.Matrix4();
  gate.add(rain);
  rain.frustumCulled=false;
  animated.push(t=>{
    drops.forEach(({x,offset,speed,length},i)=>{
      const y=(1-(offset+t*speed)%1)*(h-length)+length/2;
      matrix.makeScale(.004,length,1);
      matrix.elements[4]=length*.068;
      rain.setMatrixAt(i,matrix.setPosition(x,y,-.294));
    });
    rain.instanceMatrix.needsUpdate=true;
  });
}

function buildPortal() {
  const { x, z, w, h } = PORTAL_AT;
  block(COLOUR.frame, x - 0.12, x + 0.5, 0, h + 0.15, z - w / 2 - 0.15, z - w / 2);
  block(COLOUR.frame, x - 0.12, x + 0.5, 0, h + 0.15, z + w / 2, z + w / 2 + 0.15);
  block(COLOUR.frame, x - 0.12, x + 0.5, h, h + 0.15, z - w / 2, z + w / 2, { solid: false });
  colliders.push({ x0: x + 0.3, x1: x + 0.5, z0: z - w / 2, z1: z + w / 2, y0: 0, y1: h });

  const gate = group(scene,x,0,z);
  gate.rotation.y = -PI / 2;
  const alley = new THREE.MeshBasicMaterial({map:paintedMap(576,768,amagasaView)});
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(w+.02,h+.02),alley);
  sheet.position.set(0,h/2,-.3);
  gate.add(sheet);

  const gold = 0xffc653, red = 0xb53925, teal = 0x174354;
  box(gate,COLOUR.frame,0,2.95,.09,2.14,1.12,1.09);
  const canopy = group(gate,0,0,.59); // clear the corbels on both neighbours
  box(canopy,teal,0,2.82,.15,2.47,.53,.26);
  label(canopy,PORTALS[0].label,0,2.82,.285,2.17,.37,0xffe6a0);
  for (const s of [-1,1]) {
    box(gate,red,.975*s,1.28,.136,.14,2.56,.04);
    box(gate,gold,.935*s,1.29,.165,.025,2.36,.017);
    for(const y of [.15,.3,2.21,2.32,2.49]) box(gate,gold,s*.975,y,.14,.15,.058,.09);
    box(canopy,gold,0,2.82+s*.241,.285,2.48,.048,.045);
    box(canopy,gold,s*1.161,2.82,.294,.099,.099,.04).rotation.z=PI/4;
    beam(canopy,red,[0,3.11,.12],[1.49*s,3.27,.12],.145,.84);
    beam(canopy,gold,[0,3.11,.55],[1.49*s,3.27,.55],.045);
    for(let i=0;i<7;i++) {
      const a=i/7, b=(i+1)/7;
      panel(canopy,i%2 ? teal : 0x286675,[[1.49*s*a,3.18+.16*a,.55],[1.49*s*b,3.18+.16*b,.55],
        [1.32*s*b,3.51+.16*b,-.19],[1.32*s*a,3.51+.16*a,-.19]]);
    }
  }
  finish(gate);

  portalRain(gate,w,h);
}

// Called every frame while walking: say where the portal leads as the visitor comes up to it, and take them there when they walk in.
function portalFrame() {
  if (portalWays.leaving) return;
  const { x, z, w } = PORTAL_AT, out = x - P.x;            // out: how far in front of the doorway they are
  const facingIt = -Math.sin(P.yaw) > 0.2;                 // looking east, more or less. Someone who has just arrived through it has their back to it, and is not told about it.
  // Lantern Row now runs behind the portal. Only enter from the square.
  const approach = P.gy < 0.5 && out >= 0;
  let near = null, through = null;
  if (approach && out < 7 && Math.abs(P.z - z) < 1.5 + out * 0.5 && facingIt) near = PORTALS[0];
  if (approach && out < 0.75 && Math.abs(P.z - z) < w / 2) through = PORTALS[0];
  portalWays.frame(near, through);
}

// What wwwad-core needs from this site to work its portals.
const portalWays = wwwadPortals({
  sign: $('door'),
  identity: () => net.identity(),                          // who the visitor is, to hand on to the next site
  onStep(portal, url) { if (TEST) window.__dbg.portalTaken = url.href; return !(TEST && !TEST.portals); },       // under test, only leave when the test asks for it
  onLeave() { $('fade').classList.add('on'); if (document.pointerLockElement) document.exitPointerLock(); net.leave(); },
  onReturn(portal) { $('fade').classList.remove('on'); goTo(PLACES.findIndex((p) => p[0] === portal.back)); },      // they pressed Back at the other site
});
