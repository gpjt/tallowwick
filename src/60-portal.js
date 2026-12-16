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
  { key: 'amagasa', label: 'Amagasa Street', href: PORTAL_HREF.amagasa || 'https://amagasa.gpjt.dev/', arrive: 'the-street', back: 'Amagasa door' },
];
const PORTAL_AT = { x: YARD, z: 0, w: 1.8, h: 2.4 };       // the doorway: in the east wall, this wide and this high

// A tiny evening print for the far side of the door. Paint it once, then
// animate only the few sparks of light in the foreground.
function amagasaView(ctx, w, h) {
  function oval(c, x, y, rx, ry) {
    ctx.fillStyle = c;
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.fill();
  }
  function rect(c, x, y, width, height) {
    ctx.fillStyle = c;
    ctx.fillRect(x, y, width, height);
  }
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  for (const [stop, c] of [[0,'#1c1c62'],[.27,'#714694'],[.55,'#ff838a'],[.68,'#ffc182'],[1,'#371d65']])
    sky.addColorStop(stop, c);
  rect(sky, 0, 0, w, h);
  for (let i=0; i<85; i++) oval('#fff1bd', dice()*w, dice()*310, 1.5, 1.5);
  const halo = ctx.createRadialGradient(361,225,98,361,225,207);
  halo.addColorStop(0,'#ffbe6eae'); halo.addColorStop(1,'#ffbe6e00');
  oval(halo,361,225,207,207);
  oval('#fff1bd',361,225,107,107);
  for (const [x,y,r] of [[505,206,93],[449,223,56],[280,296,88],[203,309,104],[78,127,82]])
    oval('#e996adb5',x,y,r,5);

  const ink = '#221634';
  function roof(x,y,r,color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x-r,y-18);
    ctx.quadraticCurveTo(x-.57*r,y-10,x,y-.54*r);
    ctx.quadraticCurveTo(x+.58*r,y-10,x+r,y-18);
    ctx.quadraticCurveTo(x+.78*r,y+21,x,y+12);
    ctx.quadraticCurveTo(x-.8*r,y+21,x-r,y-18);
    ctx.fill();
  }
  function pagoda(x,y,s,c) {
    ctx.save(); ctx.translate(x,y); ctx.scale(s,s);
    rect(c,-4,-112,8,90);
    for(let i=0;i<5;i++) oval(c,0,-94+8*i,5+i*2,3);
    for(let i=0;i<4;i++){
      const r=88+i*13, level=i*66;
      rect(c,-r*.55,level,r*1.1,117);
      for(let j=-3;j<=3;j++) rect('#ffb65d',j*12-4,level+14,8,19);
      roof(0,level,r,c);
    }
    ctx.restore();
  }
  pagoda(445,363,.57,'#814071');
  pagoda(82,398,.55,'#b85970');
  pagoda(179,237,1,ink);
  for(const [x,y,r] of [[316,467,86],[23,374,143],[532,433,133],[506,497,155],[106,472,133]]){
    rect(ink,x-r*.76,y,r*1.52,533-y);
    roof(x,y,r,ink);
    for(let j=-4;j<=4;j++) rect('#ff9a4c',x+18*j-7,y+16,12,22);
  }
  for(let i=0;i<160;i++) rect(dice()<.5?'#ffba8866':'#43195577',dice()*w,532+238*dice(),7+43*dice(),3);
  // A bridge and the two lanterns framing it.
  for(let i=0;i<=w;i+=4) {
    const y=540+.0011*(i-288)**2;
    rect(ink,i,y,5,21); rect(ink,i,y-25,5,5);
    if(i%36===0) rect(ink,i,y-32,6,36);
  }
  for(const [x,y,r] of [[49,166,35],[517,251,43],[448,137,23]]) {
    rect(ink,x-2,0,4,y+r*1.85);
    oval('#ff77522e',x,y,1.8*r,2*r);
    oval('#ff383e',x,y,r,1.3*r);
    oval('#ffb340',x,y,.6*r,1.18*r);
    for(let i=-3;i<=3;i++) rect('#c3253788',x-r*.79,y+i*.29*r,1.58*r,3);
    for(const s of [-1,1]) rect(ink,x-r*.55,y+s*r*1.17-5,1.1*r,10);
  }
  // Folded paper ribs fan out from the hub of a tilted parasol.
  ctx.translate(111,650); ctx.rotate(-.23);
  rect(ink,-5,-92,10,295);
  oval(ink,0,0,211,57);
  for (let i=0;i<14;i++) {
    ctx.beginPath(); ctx.moveTo(0,-84);
    for(const a of [i*PI/14,(i+1)*PI/14]) ctx.lineTo(211*Math.cos(a),57*Math.sin(a));
    ctx.closePath();
    ctx.fillStyle = i%2 ? '#f23937' : '#dc2041';
    ctx.fill();
    ctx.strokeStyle = '#722040'; ctx.lineWidth = 2; ctx.stroke();
  }
  rect('#ffe49c',-8,-97,16,19);
}

function buildPortal() {
  const { x, z, w, h } = PORTAL_AT;
  block(COLOUR.frame, x - 0.12, x + 0.5, 0, h + 0.15, z - w / 2 - 0.15, z - w / 2);
  block(COLOUR.frame, x - 0.12, x + 0.5, 0, h + 0.15, z + w / 2, z + w / 2 + 0.15);
  block(COLOUR.frame, x - 0.12, x + 0.5, h, h + 0.15, z - w / 2, z + w / 2, { solid: false });
  colliders.push({ x0: x + 0.3, x1: x + 0.5, z0: z - w / 2, z1: z + w / 2, y0: 0, y1: h });

  const gate = group(scene,x,0,z);
  gate.rotation.y = -PI / 2;
  const twilight = new THREE.MeshBasicMaterial({map:paintedMap(576,768,amagasaView)});
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(w+.02,h+.02),twilight);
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

  if (!REDUCED) {
    const light = new THREE.MeshBasicMaterial({color:0xfff3bb});
    const stars = [[.24,2.16],[-.65,1.69],[-.14,1.98],[.41,1.41],[.7,1.91]];
    const sparks = new THREE.InstancedMesh(orb,light,2*stars.length);
    const matrix = new THREE.Matrix4();
    gate.add(sparks);
    animated.push(t=>{
      stars.forEach(([u,v],i)=>{
        const r = .6+.59*Math.sin(2*t+i*2.7);
        sparks.setMatrixAt(2*i,matrix.makeScale(.009*r,.051*r,.003).setPosition(u,v,-.285));
        sparks.setMatrixAt(2*i+1,matrix.makeScale(.051*r,.009*r,.003).setPosition(u,v,-.285));
      });
      sparks.instanceMatrix.needsUpdate = true;
    });
  }
}

// Called every frame while walking: say where the portal leads as the visitor comes up to it, and take them there when they walk in.
function portalFrame() {
  if (portalWays.leaving) return;
  const { x, z, w } = PORTAL_AT, out = x - P.x;            // out: how far in front of the doorway they are
  const facingIt = -Math.sin(P.yaw) > 0.2;                 // looking east, more or less. Someone who has just arrived through it has their back to it, and is not told about it.
  const onTheGround = P.gy < 0.5;
  let near = null, through = null;
  if (onTheGround && out < 7 && Math.abs(P.z - z) < 1.5 + out * 0.5 && facingIt) near = PORTALS[0];
  if (onTheGround && out < 0.75 && Math.abs(P.z - z) < w / 2) through = PORTALS[0];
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
