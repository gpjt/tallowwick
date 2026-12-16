// The same manicule turns up on two notices and on the guild's coat
// of arms. Paint it with polygons so it doesn't depend on a symbol font.
function pointingHand(parent,x,y,z,size,ink) {
  const g=group(parent,x,y,z);
  g.scale.setScalar(size);
  const stroke=points=>panel(g,ink,points.map(([u,v])=>[u,v,0]));
  stroke([[-.5,-.21],[-.34,-.16],[-.34,.16],[-.5,.21]]);
  stroke([[-.29,-.13],[-.1,-.22],[.1,-.22],[.17,.09],[-.11,.16],[-.29,.12]]);
  stroke([[-.25,0],[-.04,.18],[.43,.18],[.5,.13],[.43,.08],[-.11,.05]]);
  stroke([[-.27,.1],[-.15,.22],[.01,.26],[.06,.21],[-.09,.16],[-.14,.11]]);
  for(let i=0;i<3;i++) {
    const u=.21-i*.042, v=.023-i*.096;
    stroke([[.01,v-.04],[u,v-.04],[u+.038,v],[u,v+.04],[.01,v+.04]]);
  }
  return g;
}

function guildHall() {
  const hall=group(scene,14.2,0,-10);
  const stone=0xffcf85, peach=0xc27854, ivory=0xffe6a8, ink=0x143956, teal=0x0b646d;
  const front=hall, rear=group(hall,0,0,-8), steps=group(hall,5,0,-4);
  rear.rotation.y=PI;
  steps.rotation.y=PI/2;
  box(hall,stone,0,3.54,-4,10,7.1,8);
  box(hall,peach,0,.24,-4,10.05,.5,8.07);
  box(hall,heart,0,7.07,-4,10.7,.32,8.7);
  box(hall,honey,0,7.22,-4,10.86,.098,8.78);

  // Giant order around the hall, with two little bands of gold leaf.
  for(const [wall,span] of [[front,9.3],[steps,7.3],[rear,9.3]]) {
    for(let i=0;i<4;i++) {
      const x=wall===rear && !i ? -4.85 : span*(i/3-.5);
      const height=7;
      box(wall,peach,x,height/2,.073,.5,height,.23);
      box(wall,ivory,x,height/2,.174,.32,height,.14);
      for(const y of [.37,6.66]) {
        box(wall,peach,x,y,.13,.61,.52,.36);
        box(wall,honey,x,y,.32,.61,.074,.035);
        for(const s of [-1,1]) box(wall,ivory,x,y+s*.23,.16,.68,.11,.41);
      }
    }
    for(let i=-1;i<=1;i++) {
      const x=i*span/3;
      if(wall===rear && i===-1) continue;
      casement(wall,x,4.52,.045,1.38,1.99,teal);
      if(wall===steps || (wall===front && i===-1)) continue;
      casement(wall,x,.98,.045,1.02,1.49,oak);
    }
  }

  // At street level the guild's grand arch is just over a metre high.
  const entrance=group(front,-3.1,0,.055);
  entrance.scale.setScalar(.52);
  door(entrance,0,0xa2223d);
  const notice=group(front,-3.1,1.89,.15);
  timber(notice,heart,0,0,0,2.4,.78,.2);
  box(notice,0xffe7a6,0,0,.115,2.27,.65,.065);
  label(notice,'Applicants',-.21,.148,.156,1.61,.28,0x651e35);
  label(notice,'Use Guild Steps',-.21,-.135,.156,1.71,.245,0x651e35);
  pointingHand(notice,.864,0,.16,.44,0x931339);
  // A second edition on the stairs, high enough to be seen over the rail.
  for(let i=-1;i<=1;i++) {
    const y=3+i*.85, x=i*7.3/3;
    box(steps,teal,x,y,.082,.86,.86,.14).rotation.z=PI/4;
    box(steps,ink,x,y,.154,.73,.73,.046).rotation.z=PI/4;
    pointingHand(steps,x,y,.19,.8,brass).rotation.z=.34;
  }
  const publicDoor=group(rear,-3.8,3,-.016);
  publicDoor.scale.z=.87;
  door(publicDoor,0,teal);
  timber(rear,ink,-3.8,5.81,.235,2.26,.55,.24);
  label(rear,'Public Entrance',-3.8,5.81,.363,2.07,.29,0xffe4a8);

  const board=group(front,0,3.47,.32);
  timber(board,heart,0,0,0,10.12,1.4,.48);
  box(board,0x084452,0,0,.25,9.91,1.22,.066);
  label(board,'Guild of Licensed Intermediaries',0,0,.3,8.39,.75,0xffedb2);
  for(const s of [-1,1]) {
    box(board,honey,0,s*.58,.283,10,.072,.076);
    box(board,brass,s*4.61,0,.3,.34,.34,.069).rotation.z=PI/4;
    // Two crimson streamers between the windows.
    const banner=group(front,s*1.55,6.42,.37);
    timber(banner,oak,0,0,0,1.02,.08,.113);
    panel(banner,0xb51d46,[[-.39,0,0],[-.39,-1.62,0],[0,-2.14,.06],[.39,-1.62,0],[.39,0,0]]);
    for(const t of [-1,1]) box(banner,honey,t*.32,-.79,.022,.035,1.57,.022);
    box(banner,brass,0,-.91,.039,.32,.32,.025).rotation.z=PI/4;
  }
  guildRoof(hall);
  finish(hall);
}

function guildRoof(hall) {
  // Overlapping courses flare out at the bottom of the hipped roof.
  const roof=group(hall,0,7.25,-4);
  const random=paintRandom(470);
  for(let row=0;row<8;row++) {
    const t=row/8, b=t+.135;
    const inset=k=>3.86*k+.32*Math.sin(k*PI);
    for(let side=0;side<4;side++) {
      const slope=group(roof);
      slope.rotation.y=side*PI/2;
      const u=side%2?4.56:5.56, v=10.12-u, n=Math.ceil((u-inset(t))*3);
      const at=(i,k,lip=0)=>[(u-inset(k))*(2*i/n-1),3.29*k+lip,v-inset(k)];
      for(let i=0;i<n;i++) {
        const c=sea[Math.floor(random()*4)];
        panel(slope,c,[at(i,t,.1),at(i+1,t,.1),at(i+1,b),at(i,b)]);
        panel(slope,0x184465,[at(i,t,.1),at(i,t,-.03),at(i+1,t,-.03),at(i+1,t,.1)]);
      }
      beam(slope,0x196371,at(0,t,.08),at(0,b,.08),.21);
    }
  }
  box(roof,0x12435a,0,3.27,0,3.57,.24,1.52);
  box(roof,honey,0,3.4,0,3.65,.084,1.59);
  for(const s of [-1,1]) {
    pole(roof,copper,s*1.55,3.72,0,.055,.16,.74,8);
    ball(roof,brass,s*1.55,4.09,0,.17,.23,.17);
  }

  // A projecting gable with a heraldic pair of conflicting instructions.
  const g=group(roof,0,0,4.66);
  panel(g,0xffcd76,[[-3.61,0,0],[3.61,0,0],[0,3.43,0]]);
  box(g,copper,0,0,0,7.51,.19,.42);
  for(const s of [-1,1]) {
    panel(g,0x146579,[[0,3.43,.17],[s*3.68,0,.17],[s*3.68,0,-3.97],[0,3.43,-3.97]]);
    beam(g,heart,[s*3.8,-.12,.15],[0,3.56,.15],.32,.39);
    beam(g,honey,[s*3.8,-.12,.36],[0,3.56,.36],.083);
    box(g,brass,s*2.08,.64,.087,.35,.35,.086).rotation.z=PI/4;
  }
  for(const [r,z,c] of [[1.14,.08,heart],[1.02,.19,honey],[.91,.29,0x0a4655]])
    pole(g,c,0,1.34,z,r,r,.16,20).rotation.x=PI/2;
  pointingHand(g,0,1.61,.383,1.12,brass);
  pointingHand(g,0,1.07,.383,1.12,brass).rotation.z=PI;
  pole(g,oak,0,4.07,0,.048,.077,1.42,8);
  ball(g,brass,0,4.83,0,.12,.143,.12);
  panel(g,0xc41542,[[0,4.66,0],[0,3.87,0],[.89,4.08,.22],[.89,4.73,.22]]);
  panel(g,0xea3548,[[.89,4.08,.22],[1.93,4.46,-.07],[.89,4.73,.22]]);
}
