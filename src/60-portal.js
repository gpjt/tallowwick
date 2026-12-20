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
// name: here, 'Interstice door' (see PLACES in 90-walk.js and place.json).
// ===========================================================================

// Where each portal leads, written here as a link's address is written in a page. A test can name other addresses (portalHref).
const PORTAL_HREF = (TEST && TEST.portalHref) || {};
const PORTALS = [
  // key: this page's name for it. label: destination in the approach notice. title: painted sign. href: the other site.
  // arrive: arrival point there. back: the place here to come back to when the visitor presses Back.
  { key: 'interstice', label: 'the Interstice', title: 'The Interstice', href: PORTAL_HREF.interstice || 'https://interstice.gpjt.dev/', arrive: 'tallowwick-door', back: 'Interstice door' },
];
const PORTAL_AT = { x: YARD, z: 0, w: 1.8, h: 2.4 };       // the doorway: in the east wall, this wide and this high
let portalPicture; // Only the screenshot tools wait for the engraving.

// Until the engraving arrives, show the armillary from the pediment in a lit arch.
// If the picture never arrives, this is still a working door.
function portalArch() {
  return paintedMap(192,256,(ctx,w,h) => {
    ctx.fillStyle = '#292142';
    ctx.fillRect(0,0,w,h);
    ctx.translate(w/2,0);
    const sky = ctx.createLinearGradient(0,40,0,222);
    sky.addColorStop(0,'#493477');
    sky.addColorStop(.6,'#ac78a3');
    sky.addColorStop(1,'#ffecad');
    ctx.fillStyle = sky;
    ctx.strokeStyle = '#ffdb82';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0,99,84,PI,2*PI);
    ctx.lineTo(84,h); ctx.lineTo(-84,h); ctx.closePath();
    ctx.fill(); ctx.stroke();
    for (const [a,b,tilt] of [[44,44,0],[44,23,.58],[56,12,-.36]]) {
      ctx.beginPath(); ctx.ellipse(0,99,a,b,tilt,0,2*PI); ctx.stroke();
    }
    ctx.fillStyle = '#fff4bd';
    ctx.beginPath(); ctx.arc(0,99,15,0,2*PI); ctx.fill();
    for (let i=0;i<5;i++) ctx.fillRect(-40-10*i,208+2*i*i,80+20*i,2+i);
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
  // The ink drawing looks through the arch above the Tallowwick threshold.
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(w+.02,h+.02),new THREE.MeshBasicMaterial({map:portalArch()}));
  sheet.position.set(0,h/2,-.3);
  gate.add(sheet);
  const address = wwwadStatic('pictures','interstice.webp');
  portalPicture = new THREE.TextureLoader().loadAsync(address).then(map => {
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 4;
    sheet.material.map.dispose();
    sheet.material.map = map;
    return true;
  }, () => false);

  const gold = 0xffc653, ink = 0x292142, violet = 0x553771;
  box(gate,COLOUR.frame,0,2.95,.09,2.14,1.12,1.09);
  const canopy = group(gate,0,0,.59); // clear the corbels on both neighbours
  box(canopy,ink,0,2.82,.15,2.47,.53,.26);
  label(canopy,PORTALS[0].title,0,2.82,.285,2.10,.37,0xffe6a0);
  for (const s of [-1,1]) {
    box(gate,violet,.975*s,1.28,.136,.14,2.56,.04);
    box(gate,gold,.935*s,1.29,.165,.025,2.36,.017);
    for(const y of [.15,.3,2.21,2.32,2.49]) box(gate,gold,s*.975,y,.14,.15,.058,.09);
    box(canopy,gold,0,2.82+s*.241,.285,2.48,.048,.045);
    box(canopy,gold,s*1.161,2.82,.294,.099,.099,.04).rotation.z=PI/4;
    beam(canopy,ink,[0,3.55,.12],[1.45*s,3.1,.12],.145,.84);
    beam(canopy,gold,[0,3.55,.55],[1.45*s,3.1,.55],.045);
    for(let i=0;i<7;i++) {
      const a=i/7, b=(i+1)/7;
      panel(canopy,i%2 ? violet : ink,[[1.45*s*a,3.62-.45*a,.55],[1.45*s*b,3.62-.45*b,.55],
        [1.32*s*b,3.95-.45*b,-.19],[1.32*s*a,3.95-.45*a,-.19]]);
    }
  }
  // An armillary sphere in the pediment echoes the one in the gallery.
  panel(canopy,ink,[[-1.42,3.08,.32],[1.42,3.08,.32],[0,3.54,.32]]);
  const globe = group(canopy,0,3.3,.57);
  ball(globe,0xffdb82,0,0,0,.082,.082,.082);
  for (const [radius,tilt,roll] of [[.205,0,0],[.179,.95,.58],[.25,1.33,-.36]]) {
    const ring = shape(globe,new THREE.TorusGeometry(radius,.014,6,36),gold,0,0,0);
    ring.rotation.set(tilt,0,roll,'ZXY');
  }
  finish(gate);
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
