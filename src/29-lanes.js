// Simpler shuttered windows for side streets and the backs of shops.
function shutter(g,x,y,trim,throwingWindow=false) {
  timber(g,heart,x,y,.04,1.08,1.38,.165);
  const sash=group(g,x,y+.6,.135);
  box(sash,0x21425c,0,-.6,0,.9,1.2,.045);
  box(sash,honey,0,-.6,.035,.053,1.2,.054);
  box(sash,honey,0,-.44,.035,.92,.07,.054);
  if(throwingWindow) {
    box(g,0x190f23,x,y,.125,.9,1.2,.01);
    sash.userData.moving=true;
    animated.push(()=>{
      const t=incidentTime()-THROW;
      sash.scale.y=1-.96*(ease(t,-.77,-.47)-ease(t,.29,.55));
    });
    thrownBoot(g.localToWorld(new THREE.Vector3(x,y,.14)));
  }
  timber(g,oak,x,y-.7,.11,1.4,.13,.31);
  for(const s of [-1,1]) {
    const leaf=group(g,x+s*.65,y,.14);
    leaf.rotation.y=-s*.32;
    timber(leaf,trim,0,0,0,.37,1.24,.088);
    for(const t of [-1,1]) box(leaf,heart,0,t*.43,.05,.38,.07,.055);
    box(leaf,brass,0,0,.06,.113,.113,.044).rotation.z=PI/4;
  }
}

// The lower, broad-eaved houses around the lanes have hipped roofs.
// Build each from its footprint so that the walk fits the returns too.
function cottage(x,z,w,d,turn,plaster,palette,height) {
  const g=group(scene,x,0,z);
  g.rotation.y=turn;
  const sideways=Math.abs(Math.sin(turn))>.5;
  const a=(sideways?d:w)/2, b=(sideways?w:d)/2;
  obstacle(x-a-.22,x+a+.22,z-b-.22,z+b+.22);
  const rise=2.2+dice()*2.2, lean=(dice()-.5)*1.24;
  const h=height-3, trim=pick([0x00686a,0x893750,0x35537f,0x963c2b]);
  box(g,plaster,0,1.47,0,w,3.06,d);
  box(g,0x995650,0,.22,0,w+.18,.45,d+.18);
  const top=group(g);
  top.matrixAutoUpdate=false;
  top.matrix.set(1,lean/h,0,0, 0,1,0,3, 0,.27/h,1,.17, 0,0,0,1);
  box(top,plaster,0,h/2,0,w+.43,h,d+.59);
  for(const y of [0,h]) {
    timber(top,heart,0,y,0,w+.71,.291,d+.87);
    box(top,copper,0,y+.11,0,w+.74,.083,d+.9);
  }
  for(let i=0;i<4;i++) {
    const side=group(g), loft=group(top);
    side.rotation.y=loft.rotation.y=i*PI/2;
    const span=i%2?d:w, back=i%2?w:d;
    const face=group(side,0,0,back/2), upper=group(loft,0,0,back/2+(i%2?.215:.295));
    const bays=Math.max(2,Math.round(span/2.75));
    for(let j=0;j<=bays;j++) {
      const u=(span-.15)*(j/bays-.5);
      timber(face,oak,u,1.5,.018,.18,3,.18);
      timber(upper,oak,u,h/2,.016,.18,h,.18);
      beam(face,heart,[u,2.25,.04],[u,2.95,i===0?.73:.38],.16);
      if(j===bays) break;
      const v=span*((j+.5)/bays-.5);
      if(i===0 && j===Math.floor(bays/2)) {
        door(face,v,trim);
        lantern(face,v-.94,2.04);
      } else if(!i || (i+j)%3) shutter(face,v,1.52,trim);
      else for(const s of [-1,1]) beam(face,oak,[v+s*span/bays*.46,.46,.03],[v-s*span/bays*.46,2.87,.03],.132);
      if(i===0 && j===0) casement(upper,v,.65,.05,1.16,1.57,oak,trim,true);
      else shutter(upper,v,h*.54,trim);
      for(const s of [-1,1]) beam(upper,oak,[v,.09,.04],[v+s*(span/bays*.45),h*.26,.04],.12);
    }
  }
  const cap=group(g,lean,height,.44);
  const eave=(i,t)=>[(i===0||i===3?-1:1)*(w/2+.76-t*Math.min(w*.38,2.19))+lean*t,
    rise*t-.36*Math.sin(PI*t), (i<2?1:-1)*(d/2+.77)*(1-t)];
  for(let j=0;j<9;j++) for(let i=0;i<4;i++) {
    const k=(i+1)%4;
    const a=eave(i,j/9), b=eave(k,j/9), c=eave(k,(j+1)/9), f=eave(i,(j+1)/9);
    panel(cap,pick(palette),[a,b,c,f]);
    beam(cap,palette[2],a,b,.071);
    beam(cap,palette[0],a,f,.17);
    if(!j) beam(cap,heart,a,b,.21);
  }
  beam(cap,palette[1],eave(0,1),eave(1,1),.31);
  chimney(cap,w*.26,rise*.71+.31,-.87,false);
  finish(g);
}

function tree(x,z,size=1) {
  const g=group(scene,x,0,z);
  g.scale.setScalar(size);
  const r=.93*size;
  obstacle(x-r,x+r,z-r,z+r);
  pole(g,0xa66556,0,.19,0,.88,.95,.4);
  pole(g,0xf5bd77,0,.42,0,.98,.98,.16);
  pole(g,heart,0,.51,0,.8,.83,.07);
  pole(g,oak,0,1.69,0,.19,.33,2.65);
  for(let i=0;i<9;i++) {
    const b=group(g);
    b.rotation.y=i*2.4;
    const y=2.77+i*.28, u=1.28-.11*i;
    beam(b,oak,[0,1.1+i*.16,0],[u,y,0],.17);
    ball(b,pick([0x469340,0x68a532,0x8bc139,0x8ab333]),u,y,0,1.13,1.23,1.05);
    ball(b,i%2?0xc0d53b:0x91bd27,u+.24,y+.55,.27,.87,.82,.86);
    ball(b,0x66962d,.65,.65,0,.31,.36,.33);
    for(let j=0;j<3;j++) ball(b,j%2?0xffbe28:0xff6435,u+.98,y-.07+j*.21,.48-j*.35,.129,.15,.129);
  }
  finish(g);
}

// Lantern Row is easiest to follow by looking up.
function lanternString(x,z,X,Z) {
  const g=group(scene,x,0,z);
  g.rotation.y=-Math.atan2(Z-z,X-x);
  const len=Math.hypot(X-x,Z-z), n=Math.ceil(len/.93);
  const at=t=>[len*t,5.3-4.9*t*(1-t),0];
  for(let i=0;i<n;i++) {
    beam(g,heart,at(i/n),at((i+1)/n),.036);
    const lamp=group(g,...at((i+.5)/n));
    const c=[0xff3f37,0xffaf14,0xd62161,0xffcb34][i%4];
    pole(lamp,heart,0,-.17,0,.02,.02,.34);
    pole(lamp,c,0,-.54,0,.21,.21,.49,8);
    for(const s of [-1,1]) {
      pole(lamp,brass,0,-.54+s*.2,0,.23,.23,.04,8);
      pole(lamp,heart,0,-.54+s*.27,0,.16,.16,.1,8);
    }
    pole(lamp,copper,0,-.92,0,.036,.064,.24);
  }
  finish(g);
}

// Small enamel plates high on the corner timbers. The pointing hand
// reappears at junctions where the next street is out of sight.
function streetNames() {
  const signs=group(scene);
  for(const [text,x,y,z,turn,way,scale=1] of [
    ['Market Lane',-4.54,2.62,15.9,1,0,.7],
    ['Clock Wynd',-1.64,2.73,-11.63,1],
    ['Crooked Lane',-11.92,2.63,-3.19,1,0,.79],
    ['Dye Yard',-27.72,2.65,-5.04,1,1],
    ['Pin Alley',-22.55,2.64,12.51,-1],
    ['Lantern Row',26.18,2.64,2.64,-1],
    ['The Cut',13.5,2.61,-22.47,0],
    ['Guild Court',23,4.49,-27.43,0,-1],
    ['Guild Steps',17.34,2.69,-9.57,0,1]
  ]) {
    const plaque=group(signs,x,y,z);
    plaque.rotation.y=turn*PI/2;
    plaque.scale.set(scale,scale,1);
    const w=2.28;
    box(plaque,honey,0,0,.1,w,.54,.16);
    box(plaque,0x114258,0,0,.18,w-.058,.48,.042);
    label(plaque,text,way?-.23*way:0,0,.207,way?1.56:1.93,.305,0xffefb8);
    if(way) pointingHand(plaque,.81*way,0,.21,.45,brass).rotation.y=way>0?0:PI;
    for(const s of [-1,1]) ball(plaque,brass,s*1.04,0,.21,.035,.035,.03);
  }
  finish(signs);
}
