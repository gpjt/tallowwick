// The front wall of a house is at z=0. Woodwork and shop displays project
// into the street. Upper floors lean independently of the foundations.
const oak=0x663042, heart=0x472238, copper=0xb75a32, honey=0xf3a744, brass=0xffcc53;
const slate=[0x474079,0x64528c,0x433974,0x7365a0];
const tile=[0xb32c36,0xcb3932,0xdf5331,0xa2273d];
const straw=[0xe79a28,0xffc64a,0xd58424,0xf2ab27];
const sea=[0x126774,0x188582,0x205274,0x379f91];
const pick=a=>a[Math.floor(dice()*a.length)];

function flowerBox(parent,x,y,z,w) {
  timber(parent,heart,x,y,z,w,.26,.34);
  timber(parent,copper,x,y+.09,z,w+.09,.08,.39);
  for(const s of [-1,1]) box(parent,brass,x+s*w*.38,y,z+.18,.05,.22,.03);
  for(let i=0;i<10;i++) {
    const u=x+w*(i/10-.45), v=y+.16+dice()*.15;
    ball(parent,pick([0x477522,0x84b623,0x306345]),u,v,z+.08,.19,.16,.17);
    ball(parent,pick([0xff314c,0xff7c82,0xffbf22,0xfff0a8]),u,v+.07,z+.21,.087,.084,.085);
  }
}

// Arched panes with a fanlight, timber surround and deep sill.
function casement(parent,x,y,z,w,h,trim,shutters,flowers,rattle) {
  const g=group(parent,x,y,z), r=w/2, level=h-r*.76;
  const glass=pick([0x245066,0x214662,0x30395e,0x387078]);
  timber(g,heart,0,level/2,0,w+.19,level,.12);
  box(g,glass,0,level/2,.067,w,level,.04);
  const arc=(i,d)=>[r*Math.cos(i*PI/8), level+.76*r*Math.sin(i*PI/8),d];
  for(let j=0;j<8;j++){
    panel(g,0x367687,[[0,level-.02,.086],arc(j,.086),arc(j+1,.086)]);
    beam(g,trim,arc(j,.1),arc(j+1,.1),.115,.16);
    if(j%2===0 && j>0) beam(g,0xffd18a,[0,level,.101],arc(j,.101),.037);
  }
  for(const side of [-1,1]){
    timber(g,trim,side*r,level/2,.1,.11,level+.09,.15);
    if(shutters) {
      const leaf=group(g,side*(r+.09),level/2,.1);
      leaf.rotation.y=-side*(.2+dice()*.45);
      if(!REDUCED && rattle!==undefined) {
        leaf.userData.moving=true;
        const rest=leaf.rotation.y;
        animated.push(()=>{
          const t=incidentTime()-CRASH-rattle;
          leaf.rotation.y=rest-side*(1.41*(ease(t,0,.24)-ease(t,3,3.5))
            +.48*recoil(t-.24)-.4*recoil(t-3.5));
        });
      }
      timber(leaf,shutters,side*r*.42,0,0,r*.84,level,.1);
      for(const s of [-1,1]) timber(leaf,heart,side*r*.42,s*level*.36,.061,r*.91,.06,.055);
      box(leaf,brass,side*r*.42,0,.052,.125,.125,.027).rotation.z=PI/4;
    }
  }
  box(g,0xffcd86,0,level/2,.108,.054,level,.05);
  for(const v of [.52,1]) box(g,0xffcd86,0,level*v,.107,w,.05,.05);
  timber(g,trim,0,0,.11,w+.37,.12,.32);
  if(flowers) flowerBox(g,0,.055,.32,w+.16);
}

function door(parent,x,color) {
  const g=group(parent,x,0,.129);
  const arc=i=>[.73*Math.cos(i*PI/10),1.64+.73*Math.sin(i*PI/10),.12];
  timber(g,heart,0,.84,0,1.56,1.72,.1);
  pole(g,heart,0,1.63,.02,.78,.78,.1,24).rotation.x=PI/2;
  for(let i=-4;i<=4;i++) {
    const h=1.62+Math.sqrt(.69**2-(i*.15)**2);
    timber(g,color,i*.15,h/2,.07,.143,h,.084);
  }
  for(let i=0;i<10;i++) beam(g,i===4?copper:oak,arc(i),arc(i+1),.21,.23);
  for(const s of [-1,1]) {
    timber(g,oak,s*.73,.82,.13,.21,1.69,.22);
    timber(g,copper,s*.73,1.6,.14,.27,.12,.26);
    timber(g,heart,0,.53+s*.29,.14,1.31,.09,.07);
  }
  box(g,brass,0,1.58,.14,.52,.52,.07).rotation.z=PI/4;
  timber(g,heart,0,1.58,.19,.43,.43,.06).rotation.z=PI/4;
  for(const a of [-1,1]) box(g,honey,0,1.58,.23,.55,.033,.03).rotation.z=PI*a/4;
  ball(g,brass,.46,1.06,.22,.09,.09,.1);
  box(g,0xd69b72,0,.065,.185,1.9,.13,.37);
}

function bottle(parent,x,y,z,s,c) {
  const g=group(parent,x,y,z);
  g.scale.setScalar(s);
  pole(g,c,0,.15,0,.113,.126,.25,8);
  pole(g,c,0,.309,0,.045,.113,.08,8);
  pole(g,c,0,.392,0,.046,.046,.1,8);
  pole(g,honey,0,.456,0,.041,.039,.045,7);
  box(g,0xffefb5,0,.15,.122,.116,.107,.008);
  box(g,0xfff6bf,-.069,.237,.099,.022,.061,.024);
}

function shopWindow(parent,x) {
  const g=group(parent,x,.54,.04);
  const trim=0x146269;
  timber(g,heart,0,.83,0,3.04,1.82,.14);
  for(const s of [-1,1]) timber(g,trim,s*1.52,.83,.09,.17,1.91,.24);
  for(let j=0;j<3;j++){
    const y=.53*j;
    timber(g,trim,0,y,.19,3.16,.104,.39);
    box(g,honey,0,y+.031,.392,3.14,.026,.015);
    for(let i=-4;i<=4;i++) {
      if(dice()<.13) continue;
      const color=pick([0x34ffc5,0xc96bff,0xfb3b66,0x33bced,0xf79339]);
      bottle(g,i*.32,y+.04,.246,.61+.39*dice(),color);
    }
  }
  for(const s of [-1,1]) timber(g,oak,s*.81,.82,.387,.08,1.67,.071);
  timber(g,copper,0,1.68,.17,3.43,.14,.54);
  timber(g,oak,0,-.17,.16,3.17,.25,.35);
  for(let i=-4;i<=4;i++) box(g,honey,i*.337,-.164,.34,.083,.083,.025).rotation.z=PI/4;
}

function shop(parent,w,alchemy) {
  const bg=alchemy?0x104859:0x742137;
  const sign=group(parent,0,2.77,.22);
  timber(sign,heart,0,0,0,w-.39,.76,.28);
  box(sign,bg,0,0,.146,w-.62,.63,.035);
  for(const s of [-1,1]) {
    box(sign,honey,0,s*.318,.181,w-.59,.038,.045);
    box(sign,brass,s*(w/2-.59),0,.19,.178,.178,.035).rotation.z=PI/4;
  }
  label(sign,alchemy?'Mildred’s Practical Alchemy':'The Alchemist’s Arms',0,0,.18,w-1.65,.53,0xffeb9a);
  const side=alchemy?1:-1;

  if(alchemy) shopWindow(parent,-1.01);
  else pubWindow(parent);
  const note=group(parent,alchemy?-.8:1.05,.49,.5);
  note.rotation.z=alchemy?-.06:.025;
  const width=alchemy?2.26:2.84;
  timber(note,heart,0,0,0,width,.43,.06);
  box(note,0xffe6a1,0,0,.034,width-.08,.36,.025);
  if(alchemy) label(note,'Under New Management (Again)',0,.01,.054,2.1,.19,0x491629);
  else label(note,'No affiliation with next door',0,.01,.054,2.56,.23,0x491629);
  hangingSign(parent,side*3.06,alchemy);
}

function hangingSign(parent,x,alchemy) {
  const bracket=group(parent,x,4.06,.47);
  beam(bracket,heart,[0,0,0],[0,0,1.85],.09);
  beam(bracket,heart,[0,.65,0],[0,0,1.05],.065);
  ball(bracket,brass,0,0,1.86,.105,.105,.105);
  const pivot=group(bracket,0,0,1.19);
  pivot.userData.moving=true;
  pivot.rotation.y=alchemy?.44:-.36;
  if(!REDUCED) animated.push(t=>pivot.rotation.x=.14*Math.sin(t*1.97+x)+.04*Math.sin(t*4.1));
  for(const s of [-1,1]) beam(pivot,brass,[s*.22,0,0],[s*.22,-.47,0],.035);
  const g=group(pivot,0,-.85,0);
  pole(g,brass,0,0,0,.56,.56,.105,16).rotation.x=PI/2;
  pole(g,alchemy?0x30204d:0x681b39,0,0,0,.5,.5,.13,16).rotation.x=PI/2;
  for(const a of [0,PI]) {
    const face=group(g); face.rotation.y=a;
    if(alchemy) {
      pole(face,0x67ffc2,0,-.09,.076,.052,.285,.35,8);
      pole(face,0xd6fff2,0,.14,.08,.061,.061,.205);
      box(face,honey,0,.25,.094,.186,.06,.126);
      for(const [u,v] of [[-.19,.18],[.16,.12],[.23,.23]]) ball(face,0xb8ff65,u,v,.094,.043,.043,.043);
    } else {
      pole(face,0xe68c22,0,-.04,.096,.21,.17,.42);
      for(let j=-1;j<2;j++) ball(face,0xffefb4,j*.151,.18,.15,.135,.11,.14);
      for(const s of [-1,1]) box(face,brass,.236,s*.107,.09,.18,.052,.05);
      box(face,brass,.32,0,.09,.05,.25,.05);
    }
  }
}

// Honey-coloured leaded lights above the disclaimer about Mildred's.
function pubWindow(parent) {
  const g=group(parent,1.05,.48,.12);
  timber(g,oak,0,.81,.035,3.21,1.86,.24);
  for(let i=-1;i<=1;i++) {
    const pane=group(g,i*.99,.88,.167);
    box(pane,0xff9832,0,0,0,.852,1.47,.05);
    for(let j=0;j<4;j++) {
      const y=(j-1.5)*.36;
      box(pane,[0xffb232,0xffcd48,0xffdb71,0xffb232][j],0,y,.031,.84,.35,.01);
      for(const s of [-1,1]) {
        for(const t of [-1,1]) beam(pane,oak,[t*.42,y,.045],[0,y+s*.18,.045],.027);
      }
    }
    for(const s of [-1,1]) timber(pane,copper,s*.46,0,.012,.06,1.58,.11);
  }
  timber(g,heart,0,0,.135,3.45,.19,.42);
  box(g,honey,0,.076,.335,3.45,.039,.037);
  timber(g,copper,0,1.72,.13,3.52,.144,.45);
  for(let i=0;i<9;i++){
    const x=(i-4)*.374;
    const c=i%2?0xffdda1:0xb8213e;
    panel(g,c,[[x-.187,1.94,.04],[x+.187,1.94,.04],[x+.187,1.79,.65],[x-.187,1.79,.65]]);
    panel(g,c,[[x-.187,1.79,.65],[x+.187,1.79,.65],[x+.154,1.64,.65],[x,1.58,.65],[x-.154,1.64,.65]]);
  }
}

function turret(parent,x) {
  const g=group(parent,x,0,.07);
  pole(g,heart,0,.2,0,.81,.23,.69,12);
  pole(g,copper,0,.71,0,.88,.78,.4,12);
  pole(g,0x183f59,0,1.54,0,.76,.76,1.48,12);
  for(let i=-3;i<=3;i++) {
    const mullion=group(g);
    mullion.rotation.y=i*PI/6;
    box(mullion,brass,0,1.48,.76,.062,1.38,.064);
    for(const a of [-1,1]) {
      for(const y of [1.32,1.86]) beam(mullion,0xf6cb83,[0,y-a*.26,.767],[.38,y+a*.26,.67],.023);
    }
  }
  for(const y of [.5,.94,2.18])
    pole(g,honey,0,y,0,.9,.91,.082,12);
  for(let i=0;i<6;i++) {
    const r=1-i*.159;
    pole(g,tile[i%4],0,2.36+i*.255,0,r-.194,r,.31,12);
  }
  ball(g,brass,0,3.91,0,.144,.25,.144);
}
function atticEye(g) {
  for(const [z,r,c] of [[.158,.86,oak],[.23,.68,brass],[.31,.61,0x14375d]])
    pole(g,c,0,1.28,z,r,r,.162,24).rotation.x=PI/2;
  for(const a of [-1,1]) box(g,brass,0,1.28,.405,1.28,.046,.054).rotation.z=a*PI/4;
  ball(g,brass,0,1.28,.46,.165,.165,.074);
}
