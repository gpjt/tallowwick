// Mildred's. At the end of all those pipes, a single cup of tea.
function alchemyRoom(g,solid) {
  const rand=paintRandom(1908);
  const gold=0xffb435, metal=0xc55d2d, dark=0x311a3b, jade=0x106575;
  const cream=0xffedb5, plum=0x80337c, green=0x8cfc34;
  const draughts=[0x35ffc7,0xf74589,0xe687ff,0xffff5b,0x1de4ff,green,0xff9632];
  const ring=(p,x,y,z,r,w,c)=>shape(p,new THREE.TorusGeometry(r,w,5,16),c,x,y,z);
  function card(p,x,y,z,w,h,text) {
    timber(p,heart,x,y,z,w,h,.053);
    box(p,cream,x,y,z+.03,w-.038,h-.033,.024);
    label(p,text,x,y,z+.045,w-.1,h*.65,0x582442);
  }

  // Oak apothecary cabinets with a bewildering number of little drawers.
  function cabinet(x,z,w,d,n) {
    const rack=group(g,x,0,z);
    box(rack,dark,0,.49,0,w-.06,.88,d-.12);
    timber(rack,oak,0,.12,0,w,.17,d);
    for(let i=0;i<n;i++) for(let j=0;j<3;j++) {
      const u=w*((i+.5)/n-.5), y=.33+j*.23;
      timber(rack,(i+j)%3?0x9c4344:0xad5942,u,y,d/2-.044,w/n-.018,.211,.075);
      box(rack,heart,u,y,d/2,.165,.099,.022);
      ball(rack,gold,u,y,d/2+.033,.056,.046,.039);
    }
    timber(rack,copper,0,.946,0,w,.108,d);
    box(rack,honey,0,.965,d/2,w,.032,.019);
  }
  cabinet(-.015,-5.03,6.43,1.22,13);
  solid(-3.23,3.2,-5.64,-4.42);
  cabinet(-1.51,-2.8,3.42,.82,7);
  solid(-3.22,.2,-3.21,-2.39);
  solid(2.88,3.26,-4.24,-1.66);
  solid(-2.72,.7,-.65,-.21);

  // Faded stars woven around the rim of a midnight-blue rug.
  const rug=group(g,1.52,0,-2.62);
  for(const [r,y,c] of [[1.21,.029,plum],[1.16,.031,honey],[1.14,.033,0x522d84],
    [.92,.035,honey],[.895,.037,0x35336b],[.56,.039,0x71418a]]) {
    pole(rug,c,0,y,0,r,r,.01,36);
  }
  for(let i=0;i<24;i++) {
    const point=group(rug);
    point.rotation.y=i*TAU/24;
    box(point,i%2?0xe56491:cream,0,.044,1.029,.11,.008,.11).rotation.y=PI/4;
    if(i%3===0) {
      panel(point,i%6?0xff9272:gold,[[-.15,.048,.22],[.15,.048,.22],[0,.048,i%6?.61:.82]]);
    }
  }
  pole(rug,cream,0,.046,0,.279,.279,.011,24);
  pole(rug,0x823775,0,.05,0,.241,.241,.012,24);
  ball(rug,brass,0,.052,0,.118,.007,.118);

  // A beam of drying herbs, suspended upside down beside the counter.
  const herbs=group(g,-3.04,2.52,-2.84);
  herbs.rotation.y=PI/2;
  for(const s of [-1,1]) beam(herbs,heart,[s*1.52,.46,0],[s*1.52,0,0],.048);
  timber(herbs,copper,0,0,0,3.54,.065,.065);
  for(let i=-3;i<=3;i++) {
    const posy=group(herbs,i*.48,0,0);
    posy.rotation.z=(rand()-.5)*.49;
    pole(posy,honey,0,-.078,0,.021,.036,.185,7);
    for(let j=0;j<9;j++) {
      const stem=group(posy);
      stem.rotation.y=j*2.4;
      const tip=[.055+.112*rand(),-.39-.26*rand(),0];
      beam(stem,0x739835,[0,-.149,0],tip,.021);
      for(const s of [-1,1]) {
        panel(stem,j%2?0x9aca35:0x429651,[[.025,-.199,0],[.13,-.31,.04*s],
          [.16,-.433,s*.079],[.055,-.344,0]]);
      }
      ball(stem,i%2?0xc571ff:cream,...tip,.045,i%2?.105:.054,.043);
    }
    pole(posy,0xc33638,0,-.182,0,.041,.067,.06,7);
  }

  // The shelves list at different angles. A few old medicine jars
  // have been pressed into service alongside the stoppered glass.
  function shelving(x,z,w,bottom,count,turn) {
    const rack=group(g,x,0,z);
    rack.rotation.y=turn;
    const h=count*.565;
    timber(rack,dark,0,bottom+h/2,-.08,w,h,.107);
    for(const s of [-1,1]) timber(rack,oak,s*w/2,bottom+h/2,.03,.096,h,.37);
    for(let j=0;j<=count;j++) {
      const shelf=group(rack,0,bottom+.565*j,.028);
      shelf.rotation.z=.017*Math.cos(j*2.7);
      timber(shelf,j===count?copper:oak,0,0,0,w+.12,.086,.36);
      box(shelf,honey,0,.027,.184,w+.13,.023,.02);
      if(j===count) break;
      const n=Math.floor(w/.31);
      for(let i=0;i<n;i++) {
        const u=(i+.5-n/2)*(w-.13)/n;
        if(rand()<.04) continue;
        if((i+2*j)%5===0) {
          pole(shelf,cream,u,.193,.018,.112,.102,.3,8);
          pole(shelf,plum,u,.364,.018,.11,.128,.057,8);
          box(shelf,jade,u,.202,.125,.095,.095,.02).rotation.z=PI/4;
        } else {
          bottle(shelf,u,.04,.019,.55+rand()*.45,draughts[(i+3*j)%7]);
        }
      }
    }
  }
  shelving(-1.79,-5.43,2.69,1.05,3,0);
  shelving(3.12,-2.95,2.47,.46,4,-PI/2);
  glow(g,-1.39,1.71,-5.02,1.26,0x83a6ff);
  glow(g,2.72,1.19,-3.15,.88,0xff638e);

  // Two glass boilers. Give each band of glass its own tint, catch
  // the light on the left shoulder, and bind the cracks with gold.
  function boiler(x,scale,body,rim) {
    const b=group(g,x,1,-5.02);
    b.scale.set(scale,scale,scale);
    const profile=[
      [.02,.34,dark],[.14,.36,metal],[.17,.37,gold],
      [.25,.38,body],[.43,.47,body],[.64,.49,rim],
      [.68,.49,0x1e8797],[.88,.42,0x57c5c6],[1.02,.27,0x298591],
      [1.12,.13,0x34758c],[1.26,.13,metal],[1.29,.19,gold],
      [1.37,.19,metal],[1.45,.09,gold],[1.52,.083]
    ];
    for(let i=1;i<profile.length;i++) {
      const [y0,r0,c]=profile[i-1], [y1,r1]=profile[i];
      pole(b,c,0,(y0+y1)/2,0,r1,r0,y1-y0+.002,16);
    }
    for(const [x,y,z,rx,ry] of [[-.19,.94,.299,.045,.086],[-.275,.813,.358,.048,.052],
      [-.318,.54,.367,.037,.081],[.193,.48,.443,.022,.032]]) {
      ball(b,cream,x,y,z,rx,ry,.036).rotation.z=-.42;
    }
    const patch=group(b,.152,.642,.46);
    patch.rotation.y=.35;
    patch.rotation.z=.31;
    for(const s of [-1,1]) {
      box(patch,0xffd18c,0,s*.081,0,.26,.058,.027);
      for(const u of [-.09,.09]) ball(patch,metal,u,s*.081,.016,.018,.018,.011);
    }
    const seam=[[.18,.88,.388],[.102,.74,.46],[.18,.61,.465],[.115,.49,.468],[.242,.32,.352]];
    for(let i=1;i<seam.length;i++) beam(b,gold,seam[i-1],seam[i],.023);
    for(let i=0;i<8;i++) {
      const a=i*TAU/8;
      ball(b,gold,.376*Math.sin(a),.218,.376*Math.cos(a),.027,.029,.026);
    }
    glow(g,x,1+.51*scale,-4.54,1.21*scale,rim);
  }
  boiler(.26,.88,0xe83491,0xff9fef);
  boiler(2.31,1,0x0adeae,0xadff5b);

  // The copper condenser and its over-optimistic pressure gauge.
  const tube=(points,w)=>{
    const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));
    shape(g,new THREE.TubeGeometry(curve,points.length*3,w,7,false),0xe57634,0,0,0);
  };
  tube([[.26,2.29,-5.02],[.26,2.55,-5.02],[.63,2.68,-5.02],
    [1.26,2.53,-5.02],[1.85,2.72,-5.02],[2.25,2.64,-5.02],[2.31,2.44,-5.02]],.052);
  const coil=[[1.26,2.54,-5.02],[1.26,2.27,-5.02]];
  for(let i=0;i<=36;i++) {
    const a=TAU*i/12;
    coil.push([1.26+.26*Math.cos(a),2.21-.015*i,-5.02+.26*Math.sin(a)]);
  }
  coil.push([1.26,1.62,-5.02],[1.26,1.56,-4.8],[1.26,1.47,-4.74]);
  tube(coil,.043);
  pole(g,gold,1.26,1.51,-4.74,.076,.093,.092);
  const gauge=group(g,1.26,2.39,-4.91);
  pole(gauge,cream,0,0,0,.268,.268,.098,20).rotation.x=PI/2;
  ring(gauge,0,0,.04,.264,.039,metal);
  for(let i=-5;i<=5;i++) {
    const tick=group(gauge);
    tick.rotation.z=i*.41;
    box(tick,i<-2?0xe43727:dark,0,.203,.055,.022,.055,.012);
  }
  beam(gauge,0xc41c34,[0,0,.067],[.205,.014,.067],.026);
  ball(gauge,dark,0,0,.069,.043,.043,.021);

  pole(g,cream,1.26,1.022,-4.74,.245,.201,.044,16);
  pole(g,cream,1.26,1.135,-4.74,.163,.077,.186,16);
  pole(g,gold,1.26,1.219,-4.74,.168,.162,.024,16);
  pole(g,green,1.26,1.234,-4.74,.144,.144,.009,16);
  ring(g,1.43,1.15,-4.74,.065,.016,cream);
  box(g,jade,1.26,1.143,-4.617,.058,.058,.018).rotation.z=PI/4;
  glow(g,1.26,1.27,-4.7,.35,green);
  card(g,1.26,.831,-4.357,1.32,.224,'Tea for one');
  card(g,1.26,.622,-4.357,1.54,.192,'Allow three weeks');

  // Effervescence leaks past the brass collars. One point batch
  // for all bubbles, with a bright edge and a glint on each.
  const bubbles=new THREE.BufferGeometry();
  const pos=new THREE.BufferAttribute(new Float32Array(24*3),3);
  const tint=new THREE.BufferAttribute(new Float32Array(24*4),4);
  bubbles.setAttribute('position',pos);
  bubbles.setAttribute('color',tint);
  const skin=paintedMap(64,64,ctx=>{
    ctx.strokeStyle='#e2ffff'; ctx.lineWidth=3.5;
    ctx.beginPath(); ctx.arc(32,32,28,0,TAU); ctx.stroke();
    ctx.fillStyle='#feffff';
    ctx.beginPath(); ctx.arc(22,18,6,0,TAU); ctx.fill();
  });
  g.add(new THREE.Points(bubbles,new THREE.PointsMaterial({
    map:skin,transparent:true,vertexColors:true,depthWrite:false,size:.084
  })));
  function fizz(t) {
    for(let i=0;i<24;i++) {
      const p=(i*.618+t*.44)%1, left=i%2;
      const x=left?.26:2.31, angle=i*2.1+t*1.8, r=.14+.46*p;
      pos.setXYZ(i,x+r*Math.cos(angle),(left?2.16:2.32)+p*.65,-5.02+r*Math.sin(angle));
      tint.setXYZW(i,left?1:.7,left?.62:1,left?1:.85,Math.sin(p*PI));
    }
    pos.needsUpdate=tint.needsUpdate=true;
  }
  fizz(0);
  if(!REDUCED) animated.push(fizz);

  // The former proprietor is still on the premises. A frog in a
  // violet hat sits under a bell glass on the counter.
  const owner=group(g,-.45,1,-2.76);
  owner.rotation.y=.56;
  pole(owner,dark,0,.06,0,.355,.395,.12,16);
  pole(owner,gold,0,.117,0,.369,.369,.035,16);
  pole(owner,plum,0,.14,0,.355,.355,.025,16);
  ball(owner,0x68b532,0,.29,0,.209,.191,.17);
  ball(owner,0xd4e531,0,.264,.05,.157,.137,.157);
  ball(owner,0x90d432,0,.417,.027,.265,.132,.209);
  for(const s of [-1,1]) {
    ball(owner,0x539622,s*.166,.223,.015,.091,.102,.107);
    ball(owner,green,s*.132,.166,.14,.088,.033,.074);
    ball(owner,0x86c632,s*.128,.507,.088,.105,.112,.103);
    ball(owner,cream,s*.128,.513,.126,.082,.08,.092);
    ball(owner,dark,s*.128,.513,.21,.062,.032,.022);
    ball(owner,0xffffff,s*.102,.519,.23,.012,.012,.009);
  }
  beam(owner,heart,[-.073,.398,.227],[.073,.398,.227],.013);
  const hat=group(owner,-.051,.574,-.01);
  hat.rotation.z=.33;
  pole(hat,0x462069,0,0,0,.196,.214,.037,12);
  pole(hat,plum,0,.103,0,.036,.146,.202,10);
  pole(hat,metal,0,.042,0,.125,.139,.043,10);
  box(hat,gold,0,.045,.133,.049,.048,.019).rotation.z=PI/4;
  ball(hat,brass,0,.205,0,.038,.045,.038);
  const glass=new THREE.Mesh(new THREE.LatheGeometry(
    [[.343,.157],[.343,.689],[.32,.803],[.26,.898],[.17,.958],[0,.986]]
      .map(([r,y])=>new THREE.Vector2(r,y)),20),
    new THREE.MeshBasicMaterial({color:0xbafaff,transparent:true,opacity:.185,depthWrite:false}));
  owner.add(glass);
  ring(owner,0,.687,0,.343,.009,brass).rotation.x=PI/2;
  for(const s of [-1,1]) {
    const rib=[[s*.33,.147,-.092],[s*.33,.689,-.092],[s*.307,.803,-.082],
      [s*.249,.898,-.071],[s*.164,.958,-.046],[0,.986,0]];
    for(let i=1;i<rib.length;i++) beam(owner,gold,rib[i-1],rib[i],.018);
  }
  pole(owner,gold,0,.974,0,.058,.099,.063);
  ball(owner,honey,0,1.043,0,.061,.071,.061);
  ball(owner,cream,-.197,.791,.258,.026,.057,.014).rotation.z=-.42;
  box(owner,cream,-.226,.659,.259,.017,.089,.015);
  card(g,-.55,.878,-2.336,1.31,.205,'Previous management');

  // Books and a mortar, left out in the middle of a recipe.
  for(let i=0;i<3;i++) {
    const book=group(g,-2.25,1.074+i*.148,-2.78);
    book.rotation.y=i%2?.13:-.09;
    box(book,cream,0,0,0,.707,.108,.45);
    const c=[jade,0xbc2352,plum][i];
    for(const s of [-1,1]) box(book,c,0,s*.063,0,.731,.022,.49);
    box(book,c,0,0,.229,.73,.147,.059);
    for(const s of [-1,1]) box(book,gold,s*.256,0,.262,.037,.13,.017);
  }
  candle(g,-2.3,1.444,-2.75);
  pole(g,0x457786,-1.34,1.12,-2.68,.207,.12,.231,10);
  pole(g,brass,-1.34,1.231,-2.68,.218,.221,.042,10);
  pole(g,dark,-1.34,1.253,-2.68,.181,.181,.015,10);
  pole(g,cream,-1.44,1.36,-2.68,.049,.043,.48,8).rotation.z=.62;
  bottle(g,-2.9,1,-2.59,.77,0x21debc);

  // The latest replacement panes. One is already boarded up.
  const window=group(g,-1.01,0,-.32);
  window.rotation.y=PI;
  timber(window,oak,0,1.39,0,3.2,1.87,.11);
  for(let i=-1;i<=1;i++) {
    const pane=group(window,i*.97,1.39,.071);
    for(let j=0;j<4;j++) {
      box(pane,[0xff9a47,0xffc258,0xffdf8a,cream][j],0,(j-1.5)*.381,0,.88,.376,.052);
    }
    for(const s of [-1,1]) timber(pane,copper,s*.46,0,.026,.066,1.62,.08);
    if(!i) {
      for(const s of [-1,1]) {
        const board=timber(pane,0xba6538,0,s*.055,.126+s*.042,1.62,.252,.071);
        board.rotation.z=s*.937;
        for(const t of [-1,1]) ball(pane,heart,t*.38,s*(.055+t*.519),.166+s*.042,.029,.029,.021);
      }
    } else {
      box(pane,jade,0,0,.038,.068,1.58,.068);
      box(pane,jade,0,.014,.038,.88,.068,.068);
    }
  }
  timber(window,copper,0,.53,.069,3.37,.113,.481);
  for(let i=-4;i<=4;i++) bottle(window,i*.337,.586,.182,.58+.39*rand(),draughts[(i+5)%7]);
  card(window,0,2.38,.1,2.56,.31,'Days since last incident     0');
  glow(g,-1,1.5,-.51,1.75,0xffab32);
}
