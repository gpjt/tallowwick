// Look through the door for the sleeping sun and straight up for the moon.
// The shafts and wheels at the top are visible from below through open spokes.
function clockWorkshop(g,solid) {
  const midnight=0x152041, jade=0x15828a, vermilion=0xdb3937;
  const gold=0xffba39, light=0xffed96, bronze=0xce672b, plum=0x652440;
  const {sin,cos}=Math;
  function disc(parent,c,r,x,y,z,d,n=24) {
    pole(parent,c,x,y,z,r,r,d,n).rotation.x=PI/2;
  }
  function rim(parent,c,r,w,z,d,n=40) {
    const profile=[[r-w,-1],[r,-1],[r,1],[r-w,1],[r-w,-1]];
    const lathe=new THREE.LatheGeometry(profile.map(([u,v])=>new THREE.Vector2(u,v*d/2)),n);
    shape(parent,lathe,c,0,0,z).rotation.x=PI/2;
  }
  function radial(parent,c,a,r,z,length,width,d) {
    box(parent,c,r*cos(a),r*sin(a),z,length,width,d).rotation.z=a;
  }

  // Every tooth travels the same distance per second. Index each wheel
  // from its neighbour so a tooth meets a gap even at a diagonal mesh.
  function train(parent,x,y,wheels) {
    const pitch=.028;
    let previous=0, angle=0, rate=7.6;
    for(const [n,bearing,c] of wheels) {
      if(previous) {
        const distance=(previous+n)*pitch;
        x+=distance*cos(bearing);
        y+=distance*sin(bearing);
        angle=bearing+PI+(previous*(bearing-angle)-PI)/n;
        rate=-rate;
      }
      const wheel=group(parent,x,y), r=n*pitch;
      const speed=rate/n, start=angle;
      wheel.rotation.z=start;
      if(!REDUCED) {
        wheel.userData.moving=true;
        animated.push(t=>wheel.rotation.z=start+t*speed);
      }
      // A stepped lip on each side catches the light from below.
      rim(wheel,c,r-.034,.112,0,.115,n*2);
      for(const s of [-1,1]) rim(wheel,gold,r-.115,.025,s*.06,.014,n*2);
      for(let j=0;j<n;j++) radial(wheel,c,j*TAU/n,r-.008,0,.061,.071,.104);
      const arms=n>28?8:6;
      for(let j=0;j<arms;j++) {
        const a=j*TAU/arms;
        radial(wheel,c,a,r*.46,0,r-.127,.083,.086);
        radial(wheel,light,a,r*.46,.044,r-.22,.019,.012);
        disc(wheel,light,.029,(r-.078)*cos(a),(r-.078)*sin(a),.063,.021,6);
      }
      disc(wheel,gold,.171,0,0,0,.15,16);
      disc(wheel,bronze,.135,0,0,.081,.079,12);
      disc(wheel,midnight,.093,0,0,.127,.066,8);
      disc(wheel,light,.049,0,0,.158,.037,6);
      disc(parent,bronze,.075,x,y,-.211,.44,12);
      previous=n;
    }
  }

  solid(-1.705,1.705,-3.62,-2.62);
  const works=group(g,0,0,-3.21);
  box(works,midnight,0,2.77,-.302,3.35,5.48,.142);
  timber(works,heart,0,5.46,.086,3.34,.182,.71);
  train(works,-.76,1.54,[[26,0,gold],[24,0,bronze],[32,1.89,gold],[20,2.22,bronze],[24,.23,gold]]);
  for(const s of [-1,1]) {
    timber(works,oak,1.52*s,2.87,-.135,.19,5.6,.32);
    timber(works,copper,1.52*s,2.87,.043,.066,5.6,.05);
    for(const y of [.7,2.69,4.76]) box(works,gold,1.52*s,y,-.104,.263,.105,.39);
    // Fluted hanging weights in alternating lengths.
    const bottom=s<0?1.02:1.88;
    pole(works,bronze,s*1.25,5.34,.346,.131,.086,.084);
    pole(works,gold,s*1.25,5.29,.346,.08,.08,.036);
    pole(works,gold,s*1.25,2.73+bottom/2,.346,.016,.016,5.46-bottom,7);
    const weight=group(works,s*1.25,bottom,.346);
    pole(weight,bronze,0,.36,0,.141,.129,.69,12);
    for(let i=0;i<8;i++) {
      const a=i*TAU/8;
      box(weight,gold,.135*cos(a),.36,.135*sin(a),.046,.52,.046);
    }
    for(const y of [.05,.67]) pole(weight,light,0,y,0,.166,.166,.087,12);
    pole(weight,gold,0,.746,0,.06,.147,.105);
    ball(weight,gold,0,-.077,0,.081,.112,.081);
  }
  timber(works,heart,0,4.62,.16,3.26,.224,.19);
  for(const s of [-1,1]) {
    for(let i=0;i<4;i++) {
      disc(works,bronze,.083,s*(.42+.32*i),4.62,.254,.028,8);
      disc(works,light,.048,s*(.42+.32*i),4.62,.279,.039,6);
    }
  }
  const pendulum=group(works,0,4.62,.324);
  const amplitude=.154, length=3.14;
  pendulum.rotation.z=amplitude;
  if(!REDUCED) {
    pendulum.userData.moving=true;
    animated.push(t=>pendulum.rotation.z=amplitude*cos(t*Math.sqrt(9.81/length)));
  }
  disc(pendulum,gold,.172,0,0,0,.17);
  disc(pendulum,vermilion,.103,0,0,.09,.07,12);
  box(pendulum,bronze,0,-length/2,0,.112,length,.07);
  box(pendulum,light,0,-length/2,.041,.046,length,.02);
  for(const y of [-.3,-1.69,-2.57]) box(pendulum,gold,0,y,0,.19,.09,.106);
  const sun=group(pendulum,0,-length,0);
  disc(sun,bronze,.395,0,0,0,.115,40);
  disc(sun,light,.367,0,0,.063,.029,40);
  disc(sun,gold,.331,0,0,.089,.055,40);
  for(let i=0;i<16;i++) {
    const ray=group(sun);
    ray.rotation.z=i*TAU/16;
    const h=i%2?.485:.552;
    panel(ray,light,[[-.072,.373,.027],[0,.365,.096],[.023,h,.018]]);
    panel(ray,gold,[[.072,.373,.027],[0,.365,.096],[.023,h,.018]]);
  }
  for(const s of [-1,1]) {
    disc(sun,0xf26a38,.054,s*.214,-.05,.123,.009,12);
    beam(sun,plum,[s*.204,.056,.127],[s*.14,.021,.127],.022);
    beam(sun,plum,[s*.136,.021,.127],[s*.075,.051,.127],.022);
    beam(sun,plum,[s*.115,-.12,.127],[0,-.16,.127],.018);
  }
  ball(sun,0xf38926,0,-.005,.147,.044,.086,.055);

  timber(works,plum,0,.31,.06,3.32,.62,.81);
  for(const y of [.109,.58]) timber(works,copper,0,y,.07,3.36,.098,.91);
  box(works,gold,0,.345,.479,2.46,.356,.072);
  box(works,midnight,0,.345,.516,2.41,.304,.03);
  label(works,'Accurate to the nearest Thursday',0,.345,.535,2.21,.174,light);
  for(const x of [-1.4,1.4]) box(works,gold,x,.34,.47,.16,.16,.067).rotation.z=PI/4;

  // Horizontal wheels on the winding shafts. Leave the underside open.
  const winding=group(g,0,5.32,-1.72);
  winding.rotation.x=PI/2;
  train(winding,-.57,0,[[34,0,gold],[20,0,bronze]]);
  for(const x of [-.57,.942]) {
    pole(g,bronze,x,7.11,-1.72,.1,.1,3.52);
    for(const y of [5.67,7.34,8.48]) pole(g,gold,x,y,-1.72,.158,.158,.085);
  }
  for(const y of [5.78,7.42]) {
    timber(g,oak,0,y,-1.72,3.39,.166,.21);
    for(const s of [-1,1]) {
      timber(g,copper,1.57*s,y,-1.92,.166,.26,3.39);
      beam(g,oak,[s*1.61,y-.68,-.36],[s*1.61,y,-1.38],.138);
    }
  }
  const sky=group(g,0,8.51,-1.91);
  sky.rotation.x=PI/2;
  disc(sky,midnight,1.57,0,0,0,.156,48);
  rim(sky,gold,1.53,.1,.1,.113);
  for(let i=0;i<24;i++) {
    const a=TAU*i/24;
    radial(sky,light,a,1.295,.1,i%3?.14:.24,.049,.043);
    if(i%3) radial(sky,light,a,.92,.1,.081,.081,.044);
  }
  disc(sky,light,.654,0,0,.102,.069,40);
  disc(sky,midnight,.573,.206,.11,.15,.043,40);
  glow(g,0,7.88,-1.92,1.55,0x6daeff);

  // The keeper has painted constellations on the inside of the shaft.
  for(const s of [-1,1]) {
    const side=group(g,s*1.698,0,-1.92);
    side.rotation.y=-s*PI/2;
    for(let i=0;i<36;i++) {
      const x=1.48*sin(i*2.35+s), y=3+(i*17%36)*.13;
      const scale=i%3?.042:.112;
      for(let j=0;j<4;j++) {
        const a=j*PI/2;
        panel(side,i%3?brass:light,[[x+scale*cos(a),y+scale*sin(a),0],
          [x-.29*scale*sin(a),y+.29*scale*cos(a),0],[x+.29*scale*sin(a),y-.29*scale*cos(a),0]]);
      }
    }
  }

  // Around the keeper's bench, even the clocks under repair disagree.
  function dial(parent,x,y,z,r,hour,minute) {
    const clock=group(parent,x,y,z);
    clock.scale.setScalar(r);
    disc(clock,gold,1,0,0,0,.24);
    disc(clock,0xffefbf,.88,0,0,.128,.045);
    for(let i=0;i<12;i++)
      radial(clock,plum,i*TAU/12,.715,.156,i%3?.14:.24,i%3?.053:.083,.031);
    radial(clock,midnight,PI/2-hour*TAU/12,.197,.186,.52,.109,.043);
    radial(clock,midnight,PI/2-minute*TAU/60,.274,.221,.735,.076,.044);
    disc(clock,vermilion,.103,0,0,.245,.083,10);
  }
  solid(-1.705,-1.03,-2.54,-.54);
  const bench=group(g,-1.68,0,-1.54);
  bench.rotation.y=PI/2;
  timber(bench,oak,0,.45,.32,1.91,.86,.54);
  timber(bench,copper,0,.91,.32,2,.112,.66);
  for(const x of [-.61,0,.61]) for(const y of [.24,.657]) {
    timber(bench,0xa65031,x,y,.613,.568,.32,.067);
    ball(bench,gold,x,y,.68,.059,.046,.039);
  }
  candle(bench,-.69,.975,.345);
  const clock=group(bench,.57,.99,.31);
  timber(clock,plum,0,.215,0,.56,.47,.252);
  disc(clock,plum,.278,0,.45,0,.251);
  dial(clock,0,.42,.144,.231,10,9);
  timber(clock,bronze,0,.055,0,.68,.1,.326);
  // A timepiece in pieces, with the key still in it.
  const bits=group(bench,-.153,.989,.376);
  bits.rotation.x=-PI/2;
  dial(bits,0,0,0,.183,2,43);
  for(const x of [-.317,.276]) {
    const spare=group(bits,x,-.093,.012);
    rim(spare,gold,.086,.036,0,.024,16);
    for(let i=0;i<10;i++) radial(spare,bronze,i*TAU/10,.09,0,.024,.021,.022);
  }
  pole(bench,gold,-.15,1.117,.381,.021,.021,.21);
  const key=group(bench,-.15,1.235,.381);
  for(const x of [-.052,.052]) rim(group(key,x),gold,.059,.021,0,.027,12);
  timber(bench,heart,0,2.025,.062,1.78,.522,.116);
  box(bench,0x236070,0,2.025,.125,1.68,.431,.039);
  label(bench,'Borrowed time',0,2.11,.15,1.31,.186,light);
  label(bench,'Please return by noon',0,1.943,.15,1.33,.124,0xffe6c6);

  solid(1.28,1.705,-2.52,-.54);
  const cases=group(g,1.68,0,-1.53);
  cases.rotation.y=-PI/2;
  for(const s of [-1,1]) {
    dial(cases,s*.706,s<0?1.87:1.55,.085,.254,s<0?5:3,s<0?26:56);
    const x=s*.175;
    pole(cases,bronze,x,.958,.163,.012,.012,.81,6);
    ball(cases,gold,x,.56+s*.066,.163,.077,.135,.077);
  }
  timber(cases,0xa3472a,0,1.78,.136,.816,.93,.287);
  panel(cases,plum,[[-.447,2.235,.276],[.447,2.235,.276],[0,2.648,.276]]);
  for(const s of [-1,1]) {
    beam(cases,jade,[s*.562,2.145,.19],[0,2.66,.19],.105,.427);
    beam(cases,gold,[s*.562,2.145,.41],[0,2.66,.41],.052);
  }
  timber(cases,jade,0,1.297,.166,.977,.117,.354);
  dial(cases,0,1.703,.312,.336,7,8);
  disc(cases,midnight,.142,0,2.214,.289,.033);
  for(const s of [-1,1]) {
    const sprig=group(cases,s*.312,2.13,.296);
    sprig.rotation.z=-s*.51;
    for(let i=-1;i<=1;i++)
      ball(sprig,jade,i*.046,.055,0,.036,.089,.027).rotation.z=-i*.64;
    ball(sprig,vermilion,0,0,.029,.048,.048,.046);
  }
  const bird=group(cases,0,2.116,.3);
  ball(bird,vermilion,0,.04,.075,.104,.09,.116);
  ball(bird,0xffc343,0,.136,.109,.101,.091,.092);
  for(const s of [-1,1]) {
    ball(bird,midnight,s*.055,.154,.18,.016,.018,.02);
    ball(bird,0x285e78,s*.091,.052,.065,.038,.057,.089);
  }
  pole(bird,0xff782e,0,.106,.228,.004,.042,.105,7).rotation.x=PI/2;
  if(!REDUCED) {
    bird.userData.moving=true;
    animated.push(t=>{
      // Two little bows, then a long pause.
      const beat=t%7;
      bird.rotation.x=beat<1 ? .57*sin(TAU*beat)**2 : 0;
    });
  }
}
