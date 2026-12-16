function ramparts() {
  for(let i=0;i<4;i++) {
    const wall=group(scene);
    wall.rotation.y=i*PI/2;
    box(wall,0xc17b60,0,2.52,34.4,70,5.25,1.14);
    box(wall,0x96454a,0,4.92,34.4,70,.36,1.59);
    box(wall,0xffbb73,0,5.1,34.4,70,.14,1.66);
    box(wall,0x944951,0,.53,34.4,70,1.12,1.34);
    for(let j=-14;j<=14;j++) {
      const x=j*2.35;
      box(wall,0xce8360,x,5.56,34.4,1.35,.86,1.16);
      box(wall,0xffb272,x,6.01,34.4,1.46,.16,1.37);
      if(j%3===0) box(wall,0xae594c,x,2.48,34,.81,4.96,1.26);
      for(let k=0;k<6;k++) box(wall,k%2?0xe59565:0xad594d,x+dice()-.5,1.28+dice()*3.26,33.81,.44,.21,.08);
    }
    // A second skyline. These little stacks only show above the parapet.
    for(let j=-8;j<=8;j++) {
      const x=5.6*j, z=40+6*dice(), h=7+dice()*6;
      box(wall,pick([0xe5a06c,0xfaab52,0xc36853]),x,h/2,z,6.2,h,7);
      const c=pick([sea,tile,slate,straw]), drop=j%5?5:12;
      pole(wall,c[0],x,h+drop/2,z,.17,5.24,drop,4).rotation.y=PI/4;
      if(j%5) box(wall,0x954450,x-1.6,h+2,z,1,6,.86);
      else {
        pole(wall,copper,x,h+drop,z,.08,.19,2);
        ball(wall,brass,x,h+drop+1,z,.38,.59,.38);
      }
    }
    finish(wall);
  }
  for(const s of [-1,1]) {
    const a=33.38*s;
    obstacle(a-.32,a+.32,-34,34);
    obstacle(-34,34,a-.32,a+.32);
  }

  const gate=group(scene,0,0,32.4);
  gate.rotation.y=PI;
  box(gate,0xd18a62,0,4,-.92,8,8,2.42);
  box(gate,heart,0,2.42,.32,5,4.9,.26);
  for(let i=0;i<16;i++)
    timber(gate,i%2?0xb85d32:0x9a492b,(i-7.5)*.29,2.32,.48,.276,4.65,.18);
  for(const s of [-1,1]) {
    for(const y of [.5,2.3,4.28]) {
      timber(gate,oak,s*1.16,y,.59,2.27,.25,.13);
      for(let j=0;j<5;j++) ball(gate,brass,s*(.32+.41*j),y,.67,.06,.06,.05);
    }
    beam(gate,heart,[s*2.18,.58,.6],[s*.12,4.17,.6],.15);
    const drum=group(gate,4*s,0,0);
    for(const [y,h,r,c] of [[4,8,1.93,0xe29d64],[.5,1,2.07,0xa9574d],[6.61,.3,2.08,oak],
      [7,.72,2.21,copper],[7.94,1.5,2.27,0xffbf6c],[8.65,.32,2.44,oak]])
      pole(drum,c,0,y,0,r,r,h,12);
    for(let j=0;j<9;j++) {
      const f=group(drum);
      f.rotation.y=j*TAU/9;
      box(f,heart,0,7.92,2.18,.36,1,.13);
      box(f,0x854041,0,4,1.87,.23,1.14,.11);
      box(f,heart,0,4,1.95,.51,.18,.1);
    }
    for(let j=0;j<10;j++)
      pole(drum,slate[j%4],0,9+j*.56,0,2.46-j*.25,2.83-j*.25,.62,12);
    ball(drum,brass,0,14.45,0,.29,.45,.29);
    obstacle(4*s-1.91,4*s+1.91,30.46,34);
  }
  obstacle(-2.2,2.2,31.72,34);
  timber(gate,oak,0,5.73,.54,5.72,1.24,.4);
  label(gate,'TALLOWWICK',0,5.74,.75,4.62,.76,0xffdf87);
  box(gate,0xffe6a0,0,1.69,.75,2.74,.61,.082);
  label(gate,'Please shut the city',0,1.7,.8,2.46,.32,heart);
  finish(gate);
}
