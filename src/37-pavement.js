// Wheel-hooped oak casks outside the pub and tubs of herbs by Mildred's.
function tub(g,h,r,herbs) {
  const shape=[[.02,.82],[.28,.96],[.5,1],[.72,.96],[1,.82]];
  const stave=(i,j)=>[Math.cos(i*TAU/14)*r*shape[j][1],h*shape[j][0],Math.sin(i*TAU/14)*r*shape[j][1]];
  for(let i=0;i<14;i++){
    const c=pick([0x8e4625,0xa2542c,0x743733,0xb56631]);
    for(let j=0;j<4;j++) panel(g,c,[stave(i,j),stave(i+1,j),stave(i+1,j+1),stave(i,j+1)]);
  }
  for(const [y,b] of [[.11,.9],[.31,.99],[.71,.98],[.91,.9]])
    pole(g,0x363449,0,h*y,0,r*b+.01,r*b+.01,.064,14);
  pole(g,herbs?heart:copper,0,h,0,r*.82,r*.82,.054,14);
  if(!herbs) {
    pole(g,honey,.15,h+.044,0,.048,.045,.04,9);
    return;
  }
  const leaves=[0x539427,0x8bbf31,0xb9d830,0x247044,0x589924];
  for(let i=0;i<26;i++) {
    const sprig=group(g,0,h,0);
    sprig.rotation.y=i*2.4;
    const length=.41+dice()*.29, distance=.48*dice(), y=length-distance*.72;
    const c=pick(leaves);
    ball(sprig,c,distance*.68,y*.56,0,.13,length*.66,.17).rotation.z=-distance*2.1;
    const tip=[distance,y,0], base=[0,0,0];
    for(const s of [-1,1]) panel(sprig,c,[base,[distance*.63,y*.84,s*.13],tip,[distance*.6,y*.5,0]]);
    if(i%3===0) {
      for(let j=0;j<5;j++) ball(sprig,i%2?0xff455d:0xffe1b0,distance+.07*Math.sin(j*TAU/5),y+.06*Math.cos(j*TAU/5),.03,.057,.063,.048);
      ball(sprig,brass,distance,y,.076,.057,.054,.042);
    }
  }
}

function lantern(parent,x,y) {
  const g=group(parent,x,y,.35);
  box(g,heart,0,.45,.09,.07,.07,.93);
  beam(g,heart,[0,.24,-.26],[0,.45,.31],.055);
  pole(g,heart,0,.389,.49,.022,.022,.15);
  pole(g,0xffcb49,0,0,.49,.215,.148,.42,6);
  pole(g,0x17404d,0,.29,.49,.05,.297,.2,6);
  pole(g,brass,0,.187,.49,.26,.26,.038,6);
  for(let i=0;i<6;i++) {
    const a=TAU*i/6;
    beam(g,heart,[.148*Math.sin(a),-.21,.49+.148*Math.cos(a)],[.215*Math.sin(a),.21,.49+.215*Math.cos(a)],.023);
  }
  pole(g,heart,0,-.24,.49,.183,.16,.085,6);
  ball(g,brass,0,-.33,.49,.064,.089,.064);
}

function washing(x,z,turn,span) {
  const rail=group(scene,x,0,z);
  rail.rotation.y=turn;
  rail.scale.x=span/10;
  const peg=x=>[x,4.35+.042*x*x,.06*x];
  for(let i=-5;i<5;i++) beam(rail,heart,peg(i),peg(i+1),.027);
  for(let i=-4;i<=4;i++) {
    if(i===2) continue;
    const g=group(rail,...peg(i));
    g.rotation.z=.082*i;
    const c=pick([0x37a3b7,0xffeca3,0xff7c51,0xffdca9,0xc3576c]);
    if(i%2) {
      // Nightshirt.
      box(g,c,0,-.44,0,.63,.89,.036);
      for(const s of [-1,1]) box(g,c,s*.354,-.181,0,.23,.29,.037).rotation.z=s*.48;
      box(g,0xffeab7,0,-.76,0,.635,.067,.042);
    } else {
      for(const s of [-1,1]) {
        box(g,c,s*.211,-.33,0,.231,.66,.033);
        box(g,c,s*.211+.06,-.67,0,.357,.22,.036);
      }
    }
    for(const s of [-1,1]) box(g,copper,s*.23,0,0,.049,.18,.084);
  }
  finish(rail);
}

function pavement() {
  const props=group(scene);
  for(const [x,z,r,h,herbs] of [
    [-7.68,-8.95,.36,.53,true],[-7.91,-8.21,.26,.36,true],[-2.15,-8.87,.36,.55,true],
    [2.67,-8.93,.39,1,false],[2.19,-8.13,.32,.88,false],[2.98,-8.21,.31,.71,false],
    [-11.92,4.8,.4,.76,true],[3.92,11.62,.39,.66,true],[4.15,12.35,.312,.52,true],
    [-3.88,25.86,.36,.64,true],[4.1,26.88,.42,1,false]
  ]) {
    tub(group(props,x,0,z),h,r,herbs);
    obstacle(x-r,x+r,z-r,z+r,h);
  }
  finish(props);
  washing(-24.6,15,0,4.35);
  washing(-19,2,PI/2,8);
}
