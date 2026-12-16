// The guild office faces the court. Its local +X is west.
// Everything past the counter is staff only, even the filing system.
function guildOffice(g,solid) {
  const jade=0x10676b, ink=0x143550, red=0xad1742, wax=0xed3836;
  const parchment=0xffe6aa, ivory=0xfff0cc, walnut=0x8c4334, bronze=0xbe7028;
  const rand=paintRandom(1908);
  solid(-4.79,4.79,-7.79,-5.80);
  solid(4.05,4.79,-5.8,-.21);
  solid(-2.2,3.55,-.92,-.21);
  solid(.34,2.50,-3.87,-2.53);

  function stack(parent,x,y,z,n) {
    // Paper tied in bundles, each a little askew. Red tape.
    for(let i=0;i<n;i++) {
      const file=group(parent,x+Math.sin(i)*.047,y+.047+i*.094,z);
      file.rotation.y=(rand()-.5)*.51;
      box(file,i%2?parchment:ivory,0,0,0,.433,.094,.315);
      box(file,i%3?0xcf9057:jade,.006,.02,0,.452,.008,.328);
      box(file,i%3?red:ink,0,0,0,.051,.097,.322);
    }
  }

  function quill(parent,x,y,z,lean) {
    const pot=group(parent,x,y,z);
    pole(pot,ink,0,.064,0,.077,.102,.127,8);
    pole(pot,brass,0,.123,0,.089,.089,.038,8);
    pole(pot,heart,0,.145,0,.061,.061,.021,8);
    const pen=group(pot,0,.136,0);
    pen.rotation.z=lean;
    beam(pen,brass,[0,0,0],[.015,.54,0],.014);
    for(const s of [-1,1]) {
      const edge=i=>[s*.092*Math.sin(i*PI/6)+.012*i,.138+i*.061,-.024];
      for(let i=0;i<6;i++) panel(pen,s>0?ivory:0xffbd72,
        [[0,.09+i*.067,0],edge(i),edge(i+1),[0,.145+i*.067,0]]);
    }
  }

  // Gilt pilasters separate three grilled wickets. The first and last
  // have been referring applicants to one another for generations.
  const bank=group(g,0,0,-6.27);
  timber(bank,heart,0,.5,-.06,9.52,1,.75);
  timber(bank,walnut,0,1.015,0,9.53,.145,.94);
  for(const y of [.13,.88,.997]) box(bank,honey,0,y,.411,9.5,.04,.16);
  timber(bank,oak,0,2.97,-.12,9.54,.66,.42);
  for(const y of [2.66,3.28]) {
    timber(bank,copper,0,y,-.09,9.5,.108,.54);
    box(bank,brass,0,y,.2,9.5,.028,.034);
  }
  for(const x of [-4.47,-1.49,1.49,4.47]) {
    timber(bank,walnut,x,1.78,-.045,.22,3.56,.31);
    box(bank,honey,x,1.83,.12,.038,1.49,.044);
    for(const y of [1.18,2.56]) {
      box(bank,bronze,x,y,-.01,.36,.19,.4);
      box(bank,brass,x,y,.019,.41,.054,.43);
    }
    box(bank,brass,x,2.97,.168,.24,.24,.1).rotation.z=PI/4;
  }
  for(const i of [-1,0,1]) {
    const bay=group(bank,i*2.98);
    box(bay,jade,0,.51,.324,2.76,.63,.054);
    box(bay,ink,0,.51,.355,2.65,.53,.03);
    for(let j=-2;j<=2;j++) {
      box(bay,jade,j*.52,.51,.385,.31,.31,.034).rotation.z=PI/4;
      box(bay,honey,j*.52,.51,.413,.094,.094,.03).rotation.z=PI/4;
    }
    box(bay,i?jade:red,0,2.97,.11,2.64,.52,.085);
    label(bay,['Applications','Decisions','Referrals'][i+1],0,2.97,.162,2.32,.39,ivory);
    // Warm glass behind the clerks and brass sunburst grilles.
    box(bay,ink,0,1.94,-1.37,2.92,2.61,.12);
    for(let j=-2;j<=2;j++)
      box(bay,j%2?0xffb042:0xffde80,j*.49,1.97,-1.291,.44,1.95,.064);
    for(const y of [1.43,2.37,2.86]) timber(bay,oak,0,y,-1.21,2.85,.064,.11);
    for(const s of [-1,1]) {
      timber(bay,oak,s*1.14,1.91,-.165,.41,1.64,.095);
      beam(bay,honey,[s*1.31,1.78,-.08],[s*.55,2.66,-.08],.082);
      for(let k=0;k<4;k++) {
        const a=k*PI/8;
        beam(bay,bronze,[0,1.87,-.2],[s*1.08*Math.cos(a),1.87+.82*Math.sin(a),-.2],.038);
      }
      for(const x of [.61,.81,1.01])
        pole(bay,brass,s*x,1.504,-.16,.024,.024,.86,6);
      stack(bay,s*1.096,1.09,-.038,4+Math.floor(rand()*6));
    }
    box(bay,bronze,0,1.905,-.16,2.2,.085,.11);
    if(!i) continue;
    const sign=group(bay,0,1.59,.05);
    sign.rotation.z=i*.049;
    for(const x of [-.56,.56]) beam(sign,heart,[x,.16,0],[x,.38,-.2],.025);
    timber(sign,ink,0,0,0,1.66,.443,.081);
    box(sign,parchment,0,0,.056,1.57,.367,.046);
    label(sign,i<0?'See Referrals':'Apply first',i*.171,0,.084,1.11,.202,ink);
    pointingHand(sign,-i*.594,0,.087,.313,red).rotation.y=i<0?0:PI;
    candle(bay,-i*.716,1.09,.244);
    quill(bay,i*.719,1.09,.241,-i*.42);
  }

  // A spring-loaded decision. The brass yoke stays put while the die
  // drops to the paper, rebounds, pauses, then slowly winds back up.
  box(bank,ink,0,1.12,.13,1.58,.067,.65);
  box(bank,ivory,0,1.16,.17,1.02,.022,.49);
  for(const s of [-1,1]) {
    pole(bank,bronze,s*.685,1.84,.12,.067,.067,1.41);
    for(const y of [1.22,2.38]) pole(bank,brass,s*.685,y,.12,.114,.114,.127);
    ball(bank,brass,s*.685,2.55,.12,.098,.107,.098);
  }
  box(bank,jade,0,2.405,.12,1.62,.147,.38);
  pole(bank,brass,0,2.336,.12,.208,.199,.39);
  pole(bank,bronze,0,2.168,.12,.217,.217,.073);
  const stamp=group(bank,0,1.682,.12);
  box(stamp,wax,0,.024,0,.862,.048,.335);
  box(stamp,heart,0,.158,0,1,.226,.444);
  box(stamp,parchment,0,.158,.226,.95,.196,.016);
  label(stamp,'REFUSED',0,.161,.242,.844,.163,red);
  box(stamp,honey,0,.296,0,1.07,.062,.479);
  pole(stamp,red,0,.399,0,.124,.296,.169);
  pole(stamp,bronze,0,.745,0,.095,.095,.588);
  if(!REDUCED) {
    stamp.userData.moving=true;
    animated.push(t=>{
      const a=t%3.5;
      const lift=a<1?1:a<1.17?1-((a-1)/.17)**2:a<1.5?.15*Math.sin(PI*(a-1.17)/.33)
        :a<2?0:a<3?.5-.5*Math.cos((a-2)*PI):1;
      stamp.position.y=1.171+.511*lift;
    });
  }

  // Cabinet of pending business. Some drawers no longer close.
  const archive=group(g,4.73,0,-3.18);
  archive.rotation.y=-PI/2;
  timber(archive,heart,0,1.58,.15,5.1,3.16,.33);
  for(const y of [.15,3.06]) timber(archive,walnut,0,y,.27,5.22,.19,.59);
  for(let i=0;i<7;i++) {
    for(let j=0;j<7;j++) {
      const x=.704*(i-3), y=.452+j*.386;
      const open=(i*4+7*j)%12===1?.19:0;
      timber(archive,(i+j)%3?walnut:copper,x,y,.32+open/2,.67,.359,.137+open);
      box(archive,brass,x,y+.015,.39+open,.315,.143,.024);
      box(archive,parchment,x,y+.015,.406+open,.24,.085,.015);
      box(archive,heart,x,y-.079,.42+open,.144,.04,.064);
      if(open) {
        box(archive,ivory,x,y+.189,.5,.5,.038,.187).rotation.x=.29;
        box(archive,ivory,x,y+.119,.59,.5,.166,.024);
      }
    }
  }
  for(const x of [-2.34,-1.2,.53,1.84]) stack(archive,x,3.16,.253,3);
  const title=group(archive,0,2.77,.691);
  timber(title,jade,0,0,0,2.48,.46,.064);
  label(title,'Still Pending',0,0,.042,2.12,.311,ivory);

  // The reading desk. Several revisions of an enormous application
  // form, an official seal and one particularly formidable inkwell.
  const desk=group(g,1.42,0,-3.2);
  for(const s of [-1,1]) {
    timber(desk,walnut,s*.866,.53,0,.147,.98,.897);
    timber(desk,oak,s*.866,.121,0,.254,.186,1.27);
    box(desk,honey,s*.866,.282,0,.188,.064,.926);
  }
  timber(desk,heart,0,.43,0,1.93,.137,.159);
  timber(desk,walnut,0,.974,0,2.16,.159,1.34);
  box(desk,jade,0,1.058,0,2,.022,1.19);
  for(const s of [-1,1]) {
    stack(desk,s*.679,1.07,s*.297,s<0?5:3);
    quill(desk,s*.792,1.07,-s*.348,s*.41);
    candle(desk,s*.914,1.07,s*.1);
  }
  const form=group(desk,0,1.084,0);
  form.rotation.y=.19;
  box(form,parchment,0,0,0,.773,.016,1.07);
  for(let i=0;i<14;i++) {
    const w=rand()*.31+.24;
    box(form,oak,w/2-.301,.011,-.277+i*.049,w,.006,.013);
  }
  const heading=group(form,0,.014,-.397);
  heading.rotation.x=-PI/2;
  label(heading,'Request for a Form',0,0,0,.67,.09,ink);
  for(const s of [-1,1])
    box(form,s===1?red:ink,.138+s*.062,.027,.342,.065,.016,.379).rotation.y=-s*.284;
  pole(form,wax,.141,.04,.227,.112,.103,.057,12);
  pole(form,red,.141,.072,.227,.078,.078,.012,12);

  const bench=group(g,.675,0,-.214);
  bench.rotation.y=PI;
  timber(bench,heart,0,.724,.139,5.75,.941,.144);
  timber(bench,walnut,0,.457,.354,5.75,.161,.699);
  timber(bench,copper,0,1.201,.151,5.75,.109,.183);
  for(let i=-2;i<=2;i++) {
    const x=i*1.12;
    timber(bench,walnut,x,.261,.345,.19,.52,.569);
    box(bench,red,x,.614,.449,1.047,.149,.452);
    box(bench,jade,x,.923,.233,1,.329,.066);
    box(bench,honey,x,.92,.278,.156,.156,.028).rotation.z=PI/4;
    if(i===1 || i===-2) stack(bench,x,.694,.432,i>0?6:9);
  }
  // Opposite the counter a small wheel dispenses queue numbers.
  timber(bench,oak,0,2.226,.112,2.49,1.15,.188);
  box(bench,ink,0,2.226,.22,2.36,1.03,.099);
  label(bench,'Now serving',0,2.465,.279,1.985,.322,parchment);
  for(let i=-1;i<=1;i++) {
    box(bench,parchment,i*.44,2.025,.291,.388,.427,.051);
    label(bench,i===1?'1':'0',i*.44,2.024,.329,.255,.376,ink);
  }
  for(const s of [-1,1]) {
    const reel=group(bench,s*1.815,2.186,.272);
    pole(reel,bronze,0,0,0,.359,.359,.32,16).rotation.x=PI/2;
    pole(reel,red,0,0,.197,.316,.316,.105,16).rotation.x=PI/2;
    ball(reel,brass,0,0,.26,.092,.092,.083);
    box(reel,parchment,0,-.541,.115,.41,.656,.021);
    label(reel,'999',0,-.766,.133,.336,.226,ink);
    box(reel,bronze,0,-.559,.131,.41,.022,.021);
  }

  // Banners repeat the hand from the entrance notices. The carpet
  // leads directly to the first of the three windows.
  const wall=group(g,-4.731,0,-3.646);
  wall.rotation.y=PI/2;
  for(let i=-1;i<=1;i++) {
    const flag=group(wall,i*1.52,3.032,.142);
    timber(flag,heart,0,.04,.02,1.47,.077,.081);
    box(flag,i?red:jade,0,-.889,0,1.129,1.82,.043);
    panel(flag,i?red:jade,[[-.56,-1.79,.02],[.56,-1.79,.02],[0,-2.373,.09]]);
    for(const s of [-1,1]) {
      box(flag,brass,s*.498,-.898,.034,.033,1.796,.021);
      beam(flag,brass,[s*.498,-1.787,.034],[0,-2.294,.099],.03);
      ball(flag,brass,s*.702,.042,.016,.066,.066,.066);
    }
    pointingHand(flag,0,-.853,.061,.803,brass);
    box(flag,brass,0,-1.603,.052,.194,.194,.036).rotation.z=PI/4;
  }
  const rug=group(g,-3.375,.049,-3.233);
  box(rug,red,0,0,0,1.681,.018,5.056);
  for(const s of [-1,1]) {
    box(rug,honey,s*.744,.012,0,.05,.011,4.94);
    box(rug,honey,0,.012,s*2.424,1.493,.011,.05);
    for(let j=-5;j<=5;j++)
      box(rug,brass,s*.62,.018,j*.433,.11,.013,.11).rotation.y=PI/4;
  }
}
