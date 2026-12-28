// Each solid flight or terrace replaces a rectangle of street. Both
// the paving and the walking surface use the same cuts. Bridges keep
// their lower floor, and only the upper walk meets their balustrades.
const cutouts=[];
// These two wooden walks have air on both sides. Use the same edges
// for walking and for voices passing through the boards.
const timberDecks=[];
function timberDeck(x0,x1,z0,z1,y) {
  timberDecks.push({x0,x1,z0,z1,y});
  standOn(x0,x1,z0,z1,y);
}
function terrace(x0,x1,z0,z1,y) {
  cutouts.push({x0,x1,z0,z1});
  standOn(x0,x1,z0,z1,y);
}
function streetAt(x,z) {
  return !cutouts.some(c=>x>=c.x0 && x<=c.x1 && z>=c.z0 && z<=c.z1);
}
function rail(g,x,y,z,X,Y,Z,base=-2) {
  const count=Math.ceil(Math.hypot(X-x,Z-z)/1.52);
  const at=(t,h)=>[x+(X-x)*t,y+(Y-y)*t+h,z+(Z-z)*t];
  const trim=0x13606a;
  for(let i=0;i<=count;i++) {
    const [u,v,w]=at(i/count,0);
    timber(g,trim,u,v+.47,w,.145,1.14,.145);
    box(g,honey,u,v+.94,w,.196,.074,.196);
    if(!i || i===count) ball(g,brass,u,v+1.09,w,.108,.13,.108);
    if(i<count) for(const side of [0,1])
      beam(g,trim,at(i/count,side?.81:.2),at((i+1)/count,side?.2:.81),.072);
  }
  for(const [h,c] of [[.11,trim],[.88,oak],[.96,copper]])
    beam(g,c,at(0,h),at(1,h),.113,.135);
  obstacle(Math.min(x,X)-.07,Math.max(x,X)+.07,Math.min(z,Z)-.07,Math.max(z,Z)+.07,Math.max(y,Y)+1,base);
}

// End points are the centres of the low and high ends of an axial flight.
function flight(g,x,y,z,X,Y,Z,width) {
  const length=Math.hypot(X-x,Z-z), dx=(X-x)/length,dz=(Z-z)/length;
  const r=width/2, a=r*Math.abs(dz), b=r*Math.abs(dx);
  // The return flight starts on a high landing and spans a lane.
  const elevated=y>0;
  const floor=elevated?standOn:terrace;
  floor(Math.min(x,X)-a,Math.max(x,X)+a,Math.min(z,Z)-b,Math.max(z,Z)+b,
    (u,v)=>y+(Y-y)*((u-x)*dx+(v-z)*dz)/length);
  const stair=group(g,x,0,z);
  stair.rotation.y=Math.atan2(dx,dz);
  const steps=Math.ceil((Y-y)*5), d=length/steps;
  const foot=elevated?3.12:Math.min(y,0)-.12;
  for(let i=0;i<steps;i++) {
    const top=y+(i+1)*(Y-y)/steps;
    box(stair,i%2?0xb7775a:0xc38b73,0,(top+foot)/2,(i+.5)*d,width,top-foot,d+.006);
    box(stair,0xf2bd84,0,top-.041,(i+.5)*d-.033,width+.042,.086,d+.062);
  }
  for(const s of [-1,1]) {
    const u=s*dz*(r-.06), v=-s*dx*(r-.06);
    rail(g,x+u,y,z+v,X+u,Y,Z+v,elevated?foot:-2);
    beam(g,oak,[x+u,y-.08,z+v],[X+u,Y-.08,Z+v],.27);
  }
}

function upperWalks() {
  const g=group(scene);
  floors.push({x0:-34,x1:34,z0:-34,z1:34,y:0,in:streetAt});
  terrace(-32,-18,-20,-10,-1.5);
  flight(g,-25,-1.5,-10,-25,0,-6,4);
  flight(g,-18,-1.5,-17,-14,0,-17,4);
  // Retaining walls, including the open sides of both excavations.
  for(const x of [-27,-23]) box(g,0xb07461,x,-.78,-8,.14,1.56,4.03);
  for(const z of [-19,-15]) box(g,0xb07461,-16,-.78,z,4.03,1.56,.14);
  for(const x of [-29.5,-20.5]) rail(g,x-2.5,0,-10,x+2.5,0,-10);
  rail(g,-18,0,-15,-18,0,-10);
  obstacle(-34,-32,-20,-10);
  obstacle(-34,-18,-26,-20);

  flight(g,22,0,-10,22,3,-18,4);
  terrace(16,27,-28,-18,3);
  box(g,0xbe7960,21.5,1.43,-23,11,3.04,10);
  for(let i=0;i<17;i++) {
    box(g,pick([0xe5ab7d,0xf2bd91,0xdfa27a]),21.5,2.95,-18-(i+.5)*10/17,11.06,.1,10/17-.015);
  }
  for(const [x,z,X,Z] of [[16,-28,27,-28],[27,-28,27,-18],[24,-18,27,-18],
    [16,-28,16,-25.5],[16,-22.5,16,-18]])
    rail(g,x,3,z,X,3,Z);
  // A stone abutment at either end of the open underpass.
  for(const x of [11,16]) {
    obstacle(x-.12,x+.12,-25.5,-22.5,2.8);
    for(let i=0;i<7;i++)
      box(g,i%2?0xa35e50:0xb97864,x,.2+i*.4,-24,.32,.39,3.13);
  }
  flight(g,4,0,-24,11,3,-24,3);
  timberDeck(11,16,-25.5,-22.5,3);
  for(let i=0;i<16;i++)
    timber(g,i%2?0xb56136:0xd08b4d,11+(i+.5)*5/16,2.925,-24,5/16-.013,.15,3.15);
  for(const z of [-25.44,-22.56]) {
    rail(g,11,3,z,16,3,z,2.5);
    timber(g,heart,13.5,2.71,z,5.3,.32,.3);
    for(const s of [-1,1]) beam(g,oak,[13.5+s*2.39,1.54,z],[13.5+s*1.04,2.65,z],.24);
  }

  // A dog-leg stair on the west wall of the clock. The gallery projects
  // out over the paving, leaving Clock Wynd clear below.
  flight(g,-6.5,0,-21,-6.5,4,-29,3);
  terrace(-8,-2,-32,-29,4);
  box(g,0xb97058,-5,1.98,-30.5,6,4.04,3);
  for(const x of [-8,-2]) rail(g,x,4,-32,x,4,-29);
  rail(g,-8,4,-32,-2,4,-32);
  flight(g,-3.5,4,-29,-3.5,9,-21,3);
  // An arcade under the return flight connects the Cut with Clock Wynd.
  for(const x of [-4.85,-2.15]) {
    const z=x<-4?-29:-27;
    obstacle(x-.15,x+.15,z,-20.88);
    timber(g,heart,x,3.04,-25,.32,.32,8.16);
    for(const w of [-21,-24,-26.8]) {
      timber(g,oak,x,1.52,w,.3,3.04,.3);
      box(g,copper,x,.35,w,.39,.69,.39);
      box(g,honey,x,2.58,w,.38,.14,.38);
      beam(g,oak,[x,2.3,w],[-3.5,3.13,w],.21);
    }
  }
  obstacle(-5,-2,-29.2,-29,3.91);
  for(const z of [-21,-24,-26.8,-28.86]) timber(g,oak,-3.5,3.05,z,3.04,.22,.21);
  const passage=group(g,-4.76,0,-24.86);
  passage.rotation.y=PI/2;
  lantern(passage,0,2.11);
  timberDeck(-5,2,-21,-18.5,9);
  timber(g,copper,-1.5,8.84,-19.75,7.2,.32,2.5);
  for(const x of [-4.94,1.94]) rail(g,x,9,-21,x,9,-18.56,8.6);
  rail(g,-4.94,9,-18.56,1.94,9,-18.56,8.6);
  rail(g,-2,9,-21,2,9,-21,8.6);
  for(const x of [-4.83,-2.16,-1.69,1.69]) {
    const back=x<-2?-21:-23.2;
    timber(g,heart,x,8.63,(back-18.5)/2,.28,.32,-18.5-back);
    beam(g,oak,[x,5.35,back],[x,8.61,-18.85],.28);
  }
  // The supporting wall doubles as the clockmaker's street sign.
  for(const x of [-4.85,-2.15]) timber(g,oak,x,6.04,-20.95,.25,5.9,.28);
  for(const y of [3.21,6.53,8.45]) timber(g,heart,-3.5,y,-20.95,3,.28,.3);
  casement(g,-3.5,5.51,-20.9,1.32,1.85,oak,0x236267,true);
  box(g,0x16465b,-3.5,4.21,-20.83,2.46,1.55,.14);
  label(g,'Clock Gallery',-3.5,4.62,-20.74,2.17,.37,0xffdb79);
  pointingHand(g,-3.5,4.15,-20.74,.81,brass).rotation.y=PI;
  label(g,'No time to spare',-3.5,3.71,-20.74,1.91,.23,0xffdc98);
  finish(g);
}
