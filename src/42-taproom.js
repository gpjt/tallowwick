// The Alchemist's Arms. Guests come in facing the hearth. The long
// counter and the window seat leave the middle free for conversation.
function taproom(g,solid) {
  const iron=0x302135, wine=0x9b143a, pine=0x15555b, gold=0xffbc41;
  const rand=paintRandom(4814);
  const cask=0x9d4624, lip=0xea9345, cream=0xffdfa0;
  function tankard(p,x,y,z,turn=0) {
    const mug=group(p,x,y,z);
    mug.rotation.y=turn;
    pole(mug,cask,0,.117,0,.111,.126,.217);
    for(const h of [.027,.194]) pole(mug,0xedab56,0,h,0,.127,.13,.033);
    for(let i=0;i<5;i++){
      const a=i*PI/5;
      box(mug,heart,.117*Math.cos(a),.11,.117*Math.sin(a),.009,.143,.011);
    }
    const handle=i=>[.102+.099*Math.sin(i*PI/6),.113+.074*Math.cos(i*PI/6),0];
    for(let i=0;i<6;i++) beam(mug,brass,handle(i),handle(i+1),.027);
    for(let i=0;i<7;i++)
      ball(mug,0xffefb5,.077*Math.sin(i),.225+.02*rand(),.071*Math.cos(i),.066,.054,.072);
    ball(mug,cream,.033,.171,.123,.02,.062,.025);
  }

  function hearth() {
    solid(-3.33,-.77,-5.7,-4.41);
    const fireplace=group(g,-2.05,0,-5);
    const stones=[0x963c36,0xb6492f,0xab5541,0x91413d,0xc96a49];
    const brick=()=>stones[Math.floor(rand()*stones.length)];
    box(fireplace,iron,0,.94,-.46,2.4,1.88,.41);
    box(fireplace,heart,0,.1,.047,2.59,.18,1.15);
    for(let i=-3;i<=3;i++)
      box(fireplace,brick(),i*.368,.19,.04,.356,.124,1.15);
    for(const s of [-1,1]) {
      for(let j=0;j<5;j++)
        box(fireplace,brick(),1.017*s,.34+j*.189,.013,.47,.18,.79+rand()*.07);
      for(let j=0;j<3;j++)
        box(fireplace,brick(),s*1.168,1.287+j*.166,.01,.154,.156,.79);
    }
    const arch=(i,r,z)=>[.82*r*Math.cos(i*PI/13),1.079+.492*r*Math.sin(i*PI/13),z];
    for(let i=0;i<13;i++) {
      const c=brick(), d=i===6?.49:.425;
      const a=arch(i,.92,d), b=arch(i+1,.92,d);
      panel(fireplace,c,[a,b,arch(i+1,1.345,d),arch(i,1.345,d)]);
      panel(fireplace,c,[a,b,arch(i+1,.92,-.31),arch(i,.92,-.31)]);
      panel(fireplace,oak,[a,arch(i,1.345,d),arch(i,1.345,-.31),arch(i,.92,-.31)]);
    }
    box(fireplace,brick(),0,2.38,-.24,2.29,1.38,.74);
    timber(fireplace,oak,0,1.785,.028,2.64,.225,.891);
    timber(fireplace,lip,0,1.855,.47,2.68,.083,.086);
    for(const s of [-1,1]) {
      candle(fireplace,s*.93,1.9,.315);
      pole(fireplace,iron,s*.59,.391,.265,.042,.049,.385);
      ball(fireplace,brass,s*.59,.61,.265,.077,.082,.077);
    }
    for(const s of [-1,1]) {
      // Stone infill above the shoulders of the arch.
      const infill=group(fireplace);
      infill.scale.x=s;
      panel(infill,brick(),[[0,1.72,.38],[1.22,1.72,.38],[1.22,1.12,.38],[.875,1.12,.38],[.68,1.44,.38]]);
    }
    // A row of logs, each split to a glowing heart.
    for(let i=0;i<4;i++) {
      const log=group(fireplace,0,.354+.049*i,.19-.071*i);
      log.rotation.set(.16,.33*(i%2?1:-1),PI/2-.078+i*.049);
      pole(log,0x38161e,0,0,0,.102,.107,1.32,8);
      for(const s of [-1,1]) pole(log,0xe7501a,0,s*.668,0,.071,.071,.018,8);
      for(let k=0;k<8;k++) box(log,0xff5715,0,rand()*1.14-.57,.101,.019,.081+rand()*.22,.013);
    }
    const fire=group(fireplace,0,.366,.066);
    for(let i=-4;i<=4;i++) {
      const tongue=group(fire,i*.128,.01,.068*Math.sin(i*2.71));
      const h=.51+rand()*.45-.045*Math.abs(i);
      if(!REDUCED) {
        tongue.userData.moving=true;
        animated.push(t=>{
          tongue.scale.y=.98+.14*Math.sin(t*7.9+i*3)+.11*Math.sin(t*12.7-i*4);
          tongue.rotation.z=.14*Math.sin(t*4.4+i*2)+.052*Math.cos(t*9);
        });
      }
      for(const [z,s,c] of [[0,1,0xff3f0e],[.059,.78,0xff9521],[.107,.51,0xffed61]]) {
        const flame=group(tongue,0,0,z);
        flame.scale.set(s,h*s,s);
        ball(flame,c,0,.24,0,.147,.324,.117);
        pole(flame,c,0,.537,0,.001,.118,.673,7).rotation.z=.184*Math.cos(i);
      }
    }
    const blaze=glow(fireplace,0,.79,.34,1.44,0xff8024);
    glow(fireplace,0,.612,.23,.88,0xffbd36);
    if(!REDUCED) animated.push(t=>blaze.material.opacity=.58+.063*Math.sin(t*13.8)+.072*Math.cos(t*7.87));
    // The founder, in full regalia. Family resemblance to the birds outside.
    const cameo=group(fireplace,0,2.452,.155);
    for(const [r,z,c] of [[.511,0,heart],[.477,.024,gold],[.437,.05,0x254872]])
      pole(cameo,c,0,0,z,r,r,.06,32).rotation.x=PI/2;
    ball(cameo,wine,0,-.214,.085,.325,.154,.089);
    ball(cameo,cream,-.016,.005,.127,.169,.233,.123);
    for(let i=-2;i<=2;i++) ball(cameo,0xffecba,i*.063,-.149+.011*i*i,.191,.054,.062,.044);
    ball(cameo,0xe53226,.103,.015,.243,.047,.09,.055);
    ball(cameo,brass,.156,.101,.22,.123,.061,.071);
    ball(cameo,heart,.041,.132,.229,.034,.034,.023);
    for(let i=-1;i<=1;i++) ball(cameo,0xe92d31,i*.071-.054,.233,.125,.061,.101,.054);
    ball(cameo,brass,0,-.218,.183,.042,.061,.037);
    box(cameo,heart,0,-.441,.14,1.036,.185,.092);
    label(cameo,'Our Founder',0,-.44,.192,.914,.135,cream);
  }

  function bar() {
    solid(-.54,3.38,-5.68,-3.39);
    const bar=group(g,1.42,0,-3.72);
    timber(bar,heart,0,.526,0,3.71,1.04,.55);
    timber(bar,cask,0,1.014,0,3.91,.158,.736);
    timber(bar,lip,0,1.079,.368,3.93,.042,.052);
    for(let j=0;j<5;j++) {
      const x=(j-2)*.718;
      timber(bar,wine,x,.56,.29,.663,.702,.061);
      timber(bar,cask,x,.56,.333,.571,.59,.071);
      box(bar,oak,x,.567,.378,.333,.333,.036).rotation.z=PI/4;
      box(bar,brass,x,.566,.398,.147,.147,.031).rotation.z=PI/4;
      pole(bar,brass,x,.161,.44,.035,.038,.29);
    }
    beam(bar,brass,[-1.85,.238,.44],[1.85,.238,.44],.057);
    const shelves=group(g,1.4,0,-5.58);
    box(shelves,0x28182a,0,1.6,0,3.81,2.57,.14);
    for(const x of [-1.87,-.62,.62,1.87]) timber(shelves,oak,x,1.63,.19,.095,2.4,.43);
    for(const y of [.942,1.42,1.905,2.79]) {
      timber(shelves,cask,0,y,.19,3.92,.1,.57);
      box(shelves,honey,0,y,.486,3.92,.029,.045);
    }
    for(const x of [-1.247,1.247]) {
      for(const y of [.997,1.47]) for(let i=-2;i<=2;i++)
        bottle(shelves,x+.205*i,y,.293,.59+rand()*.3,
          [0x118672,0xb83152,0xff8826,0x418fa2,0x6a8e3d][i+2]);
      for(const t of [-1,1]) {
        const keg=group(shelves,x+.293*t,2.299,.32);
        keg.rotation.x=PI/2;
        pole(keg,oak,0,0,0,.258,.28,.52,16);
        pole(keg,copper,0,.281,0,.241,.247,.06,16);
        pole(keg,0x572331,0,.314,0,.203,.203,.039,16);
        pole(keg,brass,0,.36,.076,.044,.05,.123);
        pole(keg,brass,0,.422,.11,.041,.038,.117).rotation.x=PI/2;
        label(shelves,['I','II','III','IV'][(x>0?2:0)+(t>0?1:0)],x+.293*t,2.34,.66,.28,.145,cream);
      }
    }
    const board=group(shelves,0,2.127,.548);
    board.rotation.z=-.037;
    timber(board,lip,0,0,0,1.31,1.42,.09);
    box(board,0x122637,0,0,.054,1.237,1.342,.037);
    label(board,'ON DRAUGHT',0,.47,.079,1.07,.154,brass);
    for(const [i,name] of ['Small Beer','Larger Beer','Antidote'].entries()){
      const y=.18-i*.245;
      label(board,name,-.121,y,.079,.806,.136,cream);
      label(board,['2d','4d','1s'][i],.431,y,.079,.163,.136,cream);
    }
    box(board,honey,0,.323,.082,1.06,.018,.012);
    for(const x of [-1.28,-1.01,-.74]){
      pole(bar,brass,x,1.26,0,.052,.082,.335);
      pole(bar,iron,x,1.443,0,.026,.038,.159);
      ball(bar,x<-.9?wine:x<-.86?pine:brass,x,1.53,0,.069,.093,.067);
      pole(bar,honey,x,1.37,.091,.031,.034,.19).rotation.x=PI/2;
    }
    candle(bar,-1.676,1.1,0);
    tankard(bar,.46,1.096,.18,.48);
    tankard(bar,.711,1.096,-.091,1.92);
    bottle(bar,1.425,1.09,-.03,1.11,0x12907a);
    for(const x of [1.32,2.66]) {
      const stool=group(g,x,0,-2.933);
      solid(x-.32,x+.32,-3.25,-2.61);
      for(let i=0;i<4;i++) {
        const leg=group(stool); leg.rotation.y=i*PI/2;
        beam(leg,cask,[.26,.025,0],[.168,.715,0],.084);
        beam(leg,brass,[.23,.241,0],[0,.241,.23],.038);
      }
      pole(stool,oak,0,.704,0,.314,.332,.112,14);
      pole(stool,wine,0,.785,0,.27,.325,.101,14);
      for(let i=0;i<12;i++) ball(stool,brass,.316*Math.sin(i*PI/6),.731,.316*Math.cos(i*PI/6),.025,.025,.025);
    }
  }

  function snug() {
    solid(.137,3.35,-1.59,-.2);
    const table=group(g,1.67,0,-1.177);
    for(const s of [-1,1]) {
      timber(table,oak,s*.934,.414,0,.137,.8,.641);
      timber(table,copper,s*.934,.12,0,.167,.18,.81);
    }
    for(let i=-1;i<=1;i++) timber(table,cask,0,.807,i*.276,2.966,.126,.269);
    timber(table,honey,0,.805,-.424,2.91,.039,.037);
    // A game interrupted mid-throw, and the house speciality.
    candle(table,.36,.874,.1);
    tankard(table,-1.07,.874,.2,2.64);
    tankard(table,.99,.874,-.218,-.38);
    for(let i=0;i<3;i++) {
      const card=group(table,-.92+i*.101,.876+i*.003,-.17);
      card.rotation.y=.34-i*.371;
      box(card,cream,0,0,0,.136,.004,.217);
      box(card,i===1?heart:wine,0,.004,0,.057,.003,.057).rotation.y=PI/4;
    }
    for(let i=0;i<2;i++){
      const die=group(table,-.488+i*.22,.925,-.054+i*.16);
      die.rotation.y=.52-i*.69;
      box(die,cream,0,0,0,.105,.105,.105);
      for(const s of [-1,1]) for(const u of [-1,1]) ball(die,heart,s*.026,.053,.026*u,.012,.006,.012);
      ball(die,heart,0,0,-.053,.014,.014,.007);
      if(i) ball(die,heart,0,.054,0,.012,.006,.012);
    }
    pole(table,pine,.695,.9,.097,.238,.174,.059,14);
    pole(table,lip,.695,.98,.097,.178,.134,.112,12);
    ball(table,honey,.695,1.026,.097,.194,.081,.187);
    for(let i=-1;i<=1;i++) box(table,cask,.695+.062*i,1.101-.012*Math.abs(i),.097,.016,.008,.062).rotation.y=.3;
    const window=group(g,1.05,0,-.3);
    window.rotation.y=PI;
    timber(window,oak,0,1.56,0,3.48,1.86,.105);
    for(let i=-1;i<=1;i++) {
      const pane=group(window,i*1.04,1.62,.063);
      box(pane,0xffd954,0,0,0,.95,1.49,.067);
      for(let j=0;j<4;j++) for(const s of [-1,1]) for(const t of [-1,1])
        beam(pane,oak,[t*.47,(j-1.5)*.37,.054],[0,(j-1.5)*.37+s*.185,.054],.028);
    }
    for(const s of [-1,1]) {
      timber(window,copper,0,1.61+s*.815,.128,3.54,.12,.19);
      for(let j=0;j<5;j++) {
        const fold=group(window,s*(1.32+j*.103),2.52,.187+.045*Math.cos(j*2.7));
        fold.rotation.z=s*.094;
        box(fold,j%2?wine:0x711437,0,-.818,0,.134,1.645,.133);
        box(fold,honey,0,-1.041,.014,.151,.078,.152);
      }
    }
    timber(window,oak,-.6,.366,.15,4.21,.66,.42);
    box(window,wine,-.6,.667,.223,4.19,.126,.43);
    // Shield hung on the east wall above the seat.
    const shield=group(g,3.224,1.795,-2.62);
    shield.rotation.y=-PI/2;
    for(const [z,s,c] of [[0,1,brass],[.02,.92,wine]]) {
      const edge=[[0,.717],[-.632,.52],[-.524,-.21],[0,-.66],[.524,-.21],[.632,.52]];
      panel(shield,c,edge.map(([x,y])=>[x*s,y*s,z]));
    }
    for(const i of [-1,1]) {
      const toast=group(shield,i*.176,.01,.065);
      toast.rotation.z=i*.42;
      tankard(toast,0,-.1,0,i===1?0:PI);
    }
  }

  function furnishings() {
    // Suspended iron candle crown.
    const ring=group(g,-.21,2.39,-2.52);
    const at=i=>[.58*Math.sin(i*PI/6),0,.58*Math.cos(i*PI/6)];
    for(let i=0;i<12;i++){
      const [x,y,z]=at(i);
      beam(ring,iron,at(i),at(i+1),.093);
      ball(ring,brass,x,y,z,.061,.071,.061);
      if(i%3===0) beam(ring,iron,[x,.04,z],[0,.66,0],.035);
      if(i%2) candle(ring,x,.046,z);
    }
    const floor=group(g,-1.27,.033,-2.6);
    floor.rotation.y=.08;
    for(const [y,w,d,c] of [[0,2.46,2.87,wine],[.004,2.31,2.72,honey],[.008,2.23,2.64,pine]]) {
      box(floor,c,0,y,0,w,.006,d);
    }
    for(let i=-5;i<=5;i++) for(const s of [-1,1]) {
      box(floor,brass,s*.96,.015,i*.222,.089,.006,.089).rotation.y=PI/4;
      box(floor,cream,i*.211,.006,s*1.485,.078,.007,.102);
    }
    for(const [i,c] of [honey,wine,pine,brass].entries()){
      const w=1.095-i*.255;
      box(floor,c,0,.016+i*.005,0,w,.005,w).rotation.y=PI/4;
    }
    // Local honours board above the left-hand row of coat pegs.
    const board=group(g,-3.255,1.94,-2.656);
    board.rotation.y=PI/2;
    timber(board,lip,0,0,.029,2.18,.939,.11);
    box(board,0x263344,0,0,.091,2.06,.83,.03);
    label(board,'Darts League',0,.155,.112,1.78,.287,cream);
    label(board,'Postponed until the wall heals',0,-.182,.112,1.856,.135,cream);
    timber(board,oak,0,-.654,0,2.36,.171,.171);
    for(let i=-3;i<=3;i++) {
      pole(board,brass,i*.311,-.643,.134,.041,.028,.132,8).rotation.x=PI/2;
      for(let j=0;j<5;j++) ball(board,heart,i*.325+rand()*.21-.1,.49+.41*rand(),.013,.018,.021,.027);
    }
    const hat=group(board,-.623,-.612,.17);
    hat.rotation.x=1.28;
    pole(hat,pine,0,0,0,.293,.311,.054,12);
    pole(hat,0x23626b,0,.137,0,.157,.211,.255,12);
    pole(hat,honey,0,.081,0,.204,.221,.067,12);
  }
  hearth();
  bar();
  snug();
  furnishings();
}
