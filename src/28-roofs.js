// A curved gable with a crooked peak. Ridges sag in the middle and turn up
// over the street. Each strip has its own lap, casting a fine line of shade.
function roof(parent,w,h,rise,palette,lean,plaster) {
  const peak=lean*1.35;
  const point=(s,t,z)=>[peak*(1-t)+s*(w*.5+.52)*t,
    h+rise*(1-t)-.53*Math.sin(PI*t)+.042*(z+2.6)**2,z];
  const front=1.02;
  for(const s of [-1,1]) {
    const n=10, thatch=palette===straw;
    for(let i=0;i<n;i++) {
      const t=i/n, b=(i+1)/n;
      const a=point(s,t,.02), e=point(s,b,.02);
      panel(parent,plaster,[a,e,[e[0],h-.1,.02],[a[0],h-.1,.02]]);
      const back=point(s,t,-5.98), endBack=point(s,b,-5.98);
      panel(parent,plaster,[back,endBack,[endBack[0],h-.1,-5.98],[back[0],h-.1,-5.98]]);
      beam(parent,oak,point(s,t,.14),point(s,b,.14),.21,.26);
      const f=point(s,t,front), g=point(s,b,front);
      beam(parent,heart,f,g,thatch?.41:.26,.24);
      beam(parent,thatch?0xbc6222:copper,point(s,t,front+.12),point(s,b,front+.12),thatch?.33:.15,.07);
      // The boards beneath the tiles are visible from the street.
      for(let j=0;j<7;j++){
        const z=front-j;
        panel(parent,oak,[point(s,t,z),point(s,b,z),point(s,b,z-1.01),point(s,t,z-1.01)]);
      }
      const step=thatch?.36:.62;
      for(let j=0;j*step<7.2;j++) {
        const z=front+.18-j*step;
        const lip=thatch?.21:.12, off=dice()*.048;
        const p=(u,v,y)=>{
          const a=point(s,u,v);
          a[1]+=y;
          return a;
        };
        const end=b+off*.4;
        const r=p(end,z,lip), l=p(end,z-step-.008,lip);
        const color=pick(palette);
        panel(parent,color,[p(t,z,.04),r,l,p(t,z-step-.008,.04)]);
        if(!thatch) panel(parent,palette[0],[r,l,p(end,z-step-.008,-.02),p(end,z,-.02)]);
        if(!j) panel(parent,color,[r,p(t,z,.04),p(t,z,-lip),p(end,z,-lip)]);
      }
    }
    for(let i=0;i<7;i++) {
      beam(parent,heart,point(s,1,front-i),point(s,1,front-i-1),.21,.24);
    }
    if(thatch) {
      // The combed ends follow the pitch of the gable.
      for(let i=0;i<94;i++){
        const t=i/94, a=point(s,t,1.22), b=point(s,t+.015,1.22);
        panel(parent,pick(straw),[[a[0],a[1]+.1,a[2]],[b[0],b[1]+.1,b[2]],[a[0]+s*.08,a[1]-.14-dice()*.23,1.26]]);
      }
    }
  }
  for(let i=0;i<11;i++) {
    const z=1.18-i*.65;
    beam(parent,palette[2],point(1,0,z),point(1,0,z-.7),.38,.38);
  }
  const cap=point(1,0,1.06);
  pole(parent,copper,cap[0],cap[1]+.22,cap[2],.058,.136,.66);
  ball(parent,brass,cap[0],cap[1]+.59,cap[2],.118,.16,.118);
}

function chimney(parent,x,y,z,smoking) {
  const flue=group(parent,x,y,z);
  flue.rotation.z=.29*(dice()-.5);
  box(flue,0xad5251,0,0,0,.61,2.7,.64);
  for(let i=0;i<9;i++){
    box(flue,i%2?0xe58155:0x903947,dice()*.35-.17,i*.24-1.08,.32,.26,.12,.034);
  }
  for(const y of [1,1.33]) timber(flue,oak,0,y,0,.81,.145,.83);
  pole(flue,0xd66a48,0,1.58,0,.22,.29,.43);
  pole(flue,heart,0,1.8,0,.265,.265,.1);
  if(smoking) smoke(flue);
}

function house(x,z,turn,width,plaster,palette,rise,lean,kind='') {
  const base=group(scene,x,0,z);
  base.rotation.y=turn;
  const shopfront=kind==='mildred'||kind==='pub';
  const trim=kind==='mildred'?0x0c606a:pick([0x71304a,0x236267,0x8e3932]);
  const height=kind==='pub'?3.58:kind==='mildred'?2.43:2.32+dice()*1.42;
  if(!shopfront) box(base,plaster,0,1.61,-2.95,width,3.26,5.9);
  // Footings, cut in irregular blocks.
  const n=Math.ceil(width/.69);
  for(let i=0;i<n;i++) for(let j=0;j<2;j++) {
    const c=pick([0x9b6664,0xba7c65,0xac775e]), depth=.177+dice()*.05;
    const u=(i+.5-n/2)*width/n;
    if(shopfront && Math.abs(u-(kind==='pub'?-1.87:1.87))<.8+width/n/2) continue;
    box(base,c,u,.125+j*.246,.041,width/n-.013,.234,depth);
  }
  for(const s of [-1,1]) {
    timber(base,oak,s*(width/2-.117),1.64,.07,.29,3.28,.25);
    for(const y of [.42,2.82]) timber(base,copper,s*(width/2-.117),y,.08,.37,.156,.35);
  }
  if(shopfront) shop(base,width,kind==='mildred');
  else {
    if(kind==='return' || kind==='window') casement(base,0,.62,.082,1.27,1.7,oak,trim,false);
    else door(base,0,trim);
    if(width>4) for(const s of [-1,1]) casement(base,s*width*.3,.8,.09,1.04,1.42,trim,0,true);
  }

  if(shopfront) lantern(base,kind==='mildred'?.78:-.82,1.92);
  else if(width>4.65 && kind!=='return') lantern(base,1.02,2.1);
  const upper=group(base,0,3.24,.47);
  // Shear the storey, including its windows and studs.
  upper.matrixAutoUpdate=false;
  upper.matrix.set(1,lean/height,0,0, 0,1,0,3.24, 0,.22/height,1,.47, 0,0,0,1);
  upper.matrixWorldNeedsUpdate=true; // the pub window needs its world position before finish()
  const w=width+.28;
  box(upper,plaster,0,height*.5,-3,w,height,6);
  for(const y of [0,height]) {
    timber(upper,heart,0,y,-2.86,w+.32,.284,6.3);
    timber(upper,copper,0,y+.105,.286,w+.32,.077,.054);
    box(upper,honey,0,y+.145,.308,w+.33,.022,.035);
  }
  const bays=kind==='mildred'?2:w>5.6?3:2;
  for(let j=0;j<=bays;j++) {
    const a=(w-.19)*(j/bays-.5);
    timber(upper,oak,a,height*.5,.046,.179,height,.199);
    if(!shopfront) beam(base,oak,[a*.91,2.51,.03],[a,3.14,.704],.199);
    timber(base,copper,a,3.11,.65,.26,.162,.26);
  }
  for(let j=0;j<bays;j++) {
    const a=(w-.19)*((j+.5)/bays-.5);
    const bottom=height*.29;
    if(kind==='mildred' && j===1) turret(upper,a);
    else casement(upper,a,bottom,.065,kind==='mildred'?1.56:1.04,1.61,oak,trim,j%2===0||shopfront,
      shopfront ? (kind==='pub' ? .12+j*.14 : .56) : undefined);
    for(const s of [-1,1]) {
      beam(upper,oak,[a,.16,.073],[a+s*(w/bays-.27)/2,bottom,.073],.104,.13);
    }
    if(height>3.25) timber(upper,oak,a,height-.56,.076,w/bays,.109,.114);
  }
  // The return walls are seen down the narrow lanes.
  for(const s of [-1,1]) {
    const wall=group(base,s*width/2,0,-2.95);
    wall.rotation.y=s*PI/2;
    for(const u of [-1.4,1.4]){
      if(shopfront) casement(wall,u,.95,.04,1.05,1.43,trim,0,false);
      else shutter(wall,u,1.54,trim);
      timber(wall,oak,u+.94,1.6,.02,.15,3.2,.15);
    }
    const back=group(upper,s*w/2,0,-3);
    back.rotation.y=s*PI/2;
    for(const u of [-1.6,1.6]) {
      const throwingWindow=kind==='pub' && s===-1 && u<0 && !REDUCED;
      shutter(back,u,height*.52,trim,throwingWindow);
    }
    timber(back,oak,0,height*.5,0,.17,height,.18);
  }
  const rear=group(base,0,0,-5.9), loft=group(upper,0,0,-6);
  rear.rotation.y=loft.rotation.y=PI;
  for(const s of [-1,1]) {
    shutter(rear,s*w*.23,1.61,trim);
    shutter(loft,s*w*.23,height*.53,trim);
    timber(rear,oak,s*(width/2-.14),1.6,0,.22,3.2,.22);
  }
  timber(loft,oak,0,height*.5,0,.17,height,.18);
  timber(rear,oak,0,.32,0,width,.46,.18);
  const attic=group(base,lean,3.24+height,.69);
  roof(attic,w,0,rise,palette,lean,plaster);
  timber(attic,oak,lean*.28,rise*.46,.094,.164,rise*.97,.16).rotation.z=-lean*.5/rise;
  for(const s of [-1,1]) beam(attic,oak,[s*w*.342,.12,.085],[lean*.63,rise*.61,.085],.14,.14);
  if(kind==='mildred') atticEye(attic);
  else if(rise>2.65) casement(attic,lean*.43,.33,.174,.82,1.31,trim,0,false);
  chimney(attic,-w*.31,rise*.5+(shopfront?1.5:.55),-1.33,shopfront);
  finish(base);
  return base;
}
