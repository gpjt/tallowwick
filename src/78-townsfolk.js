// Street dust on the wool. The lowest 20 cm pick up most of the mud,
// with a few splashes higher up. Keep the dye visible through the wear.
function dustyWool() {
  const wool=townPaint.clone();
  wool.map=paintedMap(256,512,(ctx,w,h)=>{
    const rand=paintRandom(1812);
    for(const y of [0,256]) ctx.drawImage(townPaint.map.image,0,y);
    const dust=ctx.createLinearGradient(0,h,0,h-156);
    dust.addColorStop(0,'#80533caa');
    dust.addColorStop(.52,'#94614252');
    dust.addColorStop(1,'#94614200');
    ctx.fillStyle=dust;
    ctx.fillRect(0,h-156,w,156);
    for(let i=0;i<1200;i++) {
      const x=rand()*w,y=h-46-rand()**2*101;
      const r=i<240?3+rand()*9:.5+rand()*1.7;
      ctx.fillStyle=i<240?'#754c360e':'#53382c31';
      ctx.beginPath();
      ctx.ellipse(x,y,r,r*(.3+rand()),rand()*PI,0,TAU);
      ctx.fill();
    }
  });
  return wool;
}

// A travelling outfit for the market. Each group becomes one instanced
// mesh, so an entire crowd shares its tailoring. The white cloth, skin
// and hair are dyed separately. The figure faces +Z, with feet at y=0.
function townsfolk() {
  const cloth=new THREE.Group(), trim=new THREE.Group(), boots=new THREE.Group();
  const sleeves=new THREE.Group(), cuffs=new THREE.Group(), hands=new THREE.Group();
  const face=new THREE.Group(), features=new THREE.Group(), eyes=new THREE.Group();
  const cap=new THREE.Group(), specs=new THREE.Group(), hair=Array.from({length:4},()=>new THREE.Group());
  const gold=0xc3863b, light=0xe6bf7a, hide=0x633122, edge=0x351b2a;
  const ink=0x261423, white=0xffffff, plum=0x342739, cream=0xe4cba3;
  const sphere=new THREE.SphereGeometry(1,10,7);
  function oval(g,c,x,y,z,w,h,d,tilt=0) {
    const m=shape(g,sphere,c,x,y,z);
    m.scale.set(w,h,d);
    m.rotation.z=tilt;
    return m;
  }
  function line(g,c,r,points) {
    const path=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));
    shape(g,new THREE.TubeGeometry(path,points.length*2,r,6,false),c,0,0,0);
  }
  // Sew elliptical rings together from hem to neckline. A fold can
  // displace a whole seam, so the braid follows the pleats exactly.
  function sew(g,c,rings,fold=null,n=32) {
    const p=[], idx=[];
    for(const [y,w,d,x=0,z=0] of rings) {
      for(let j=0;j<n;j++) {
        const a=j*TAU/n, i=p.length/3, k=j===n-1?i+1-n:i+1;
        const [r,h]=fold ? fold(a,y) : [1,0];
        p.push(x+w*r*Math.sin(a),y+h,z+d*r*Math.cos(a));
        if(i>=n) idx.push(i-n,k-n,i,i,k-n,k);
      }
    }
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    shape(g,geo,c,0,0,0);
  }

  // Overlapping wool coat with a long skirt and an uneven, bound hem.
  const fold=(a,y)=>[1+.052*Math.cos(8*a)*clamp((.9-y)*2,0,1),
    .018*Math.cos(3*a+.7)+Math.max(0,.39-y)*.051*Math.sin(11*a)];
  sew(cloth,white,[[.17,.251,.211],[.23,.263,.222],[.56,.225,.194],[.84,.184,.146],
    [.986,.156,.124],[1.11,.184,.143],[1.26,.209,.151],[1.347,.21,.122],[1.418,.085,.081]],fold);
  sew(trim,plum,[[.163,.255,.216],[.225,.266,.227]],fold);
  sew(trim,gold,[[.214,.266,.227],[.228,.267,.228]],fold);
  sew(trim,light,[[.251,.265,.225],[.257,.264,.224]],fold);
  const front=[[.184,-.065,.214],[.234,-.057,.225],[.55,-.024,.207],[.83,.012,.16],[.976,.021,.131]];
  for(let i=1;i<front.length;i++){
    const [y,x,z]=front[i-1],[h,u,v]=front[i];
    panel(trim,plum,[[x,y,z],[x+.037,y,z],[u+.037,h,v],[u,h,v]]);
  }
  line(trim,gold,.005,front.map(([y,x,z])=>[x,y,z+.004]));

  // The mantle hangs low between the shoulders. Both folds meet at a
  // brass pin worn to one side to leave room for the satchel strap.
  const mantle=(a,y)=>[1,(y-1.42)*(.3*Math.cos(2*a)-.19*Math.cos(a))];
  sew(cloth,0xc0adbc,[[1.212,.331,.19],[1.314,.308,.187],[1.395,.167,.137],[1.446,.106,.114]],mantle);
  sew(trim,plum,[[1.209,.334,.194],[1.241,.329,.197]],mantle);
  sew(trim,gold,[[1.232,.332,.198],[1.24,.331,.198]],mantle);
  sew(trim,cream,[[1.355,.183,.143],[1.418,.146,.132],[1.47,.112,.103],[1.477,.064,.061]],mantle);
  pole(face,0xf6dcca,0,-.157,-.022,.08,.072,.16,16);
  for(const s of [-1,1]) {
    for(let i=0;i<2;i++) oval(trim,gold,s*.032,1.06+.06*i,.143+i*.008,.009,.009,.009);
  }
  oval(trim,hide,-.088,1.319,.171,.047,.048,.024);
  oval(trim,gold,-.088,1.321,.183,.041,.041,.024);
  ball(trim,0x126678,-.088,1.321,.207,.027,.027,.014);
  const strap=[[.189,1.381,.045],[.163,1.356,.155],[.096,1.292,.188],[.015,1.199,.206],
    [-.045,1.161,.179],[-.083,1.087,.143],[-.143,.999,.093],[-.18,.938,.075]];
  for(let i=1;i<strap.length;i++) {
    const [x,y,z]=strap[i-1],[u,v,w]=strap[i];
    panel(trim,hide,[[x-.026,y,z],[x+.026,y,z],[u+.026,v,w],[u-.026,v,w]]);
  }
  for(const s of [-1,1]) line(trim,0x9b5434,.004,strap.map(([x,y,z])=>[x+s*.024,y,z]));
  box(trim,gold,.087,1.279,.196,.065,.016,.018).rotation.z=-.66;
  sew(trim,hide,[[.928,.18,.146],[1.009,.177,.146]]);
  sew(trim,edge,[[.927,.182,.148],[.941,.184,.149]]);
  box(trim,gold,0,.973,.148,.106,.075,.026);
  box(trim,hide,0,.973,.165,.075,.047,.013);
  box(trim,light,.026,.973,.176,.043,.01,.012);
  const pouch=group(trim,-.172,.847,.085);
  pouch.rotation.set(0,-.68,-.08);
  box(pouch,hide,0,.084,0,.062,.141,.04);
  oval(pouch,edge,0,-.016,.019,.087,.108,.052);
  oval(pouch,0x8c4126,0,-.01,.028,.086,.099,.055);
  oval(pouch,0xa65730,0,.041,.056,.09,.052,.041);
  oval(pouch,gold,0,.017,.092,.012,.012,.007);
  for(let i=0;i<3;i++)
    box(pouch,0xd3a164,.037-i*.019,-.054-i*.006,.077+i*.002,.004,.018,.006).rotation.z=-.29;

  // The sleeve pivots at the shoulder and the boot at its sole.
  oval(sleeves,white,0,-.123,0,.09,.203,.093);
  sew(sleeves,0xede6f5,[[-.472,.081,.081],[-.412,.089,.092],[-.293,.077,.081],[-.15,.082,.092]],null,16);
  pole(cuffs,plum,0,-.496,0,.095,.086,.087,16);
  for(const y of [-.462,-.525]) pole(cuffs,gold,0,y,0,.096,.095,.009,16);
  pole(cuffs,cream,0,-.548,0,.067,.062,.035,16);
  oval(hands,white,0,-.602,.005,.046,.078,.058);
  oval(hands,0xf3d3cc,0,-.595,.056,.022,.047,.021);
  for(let i=0;i<4;i++) oval(hands,0xfbe9de,0,-.654+.005*i,.041-.024*i,.039,.045,.016);
  pole(boots,hide,0,.213,-.026,.069,.061,.274);
  pole(boots,0x90472c,0,.183,-.026,.083,.073,.058);
  oval(boots,edge,0,.032,.05,.083,.037,.164);
  oval(boots,0x713421,0,.079,.011,.078,.085,.116);
  oval(boots,hide,0,.068,.107,.079,.053,.107);
  oval(boots,0x885335,-.026,.082,.198,.025,.006,.004,.34);
  oval(boots,0x9a6547,-.018,.092,.195,.014,.003,.004,.26);
  box(boots,gold,0,.124,.082,.047,.03,.012).rotation.x=-.58;

  // Model the jaw, cheeks, sockets and temples in profile. The eye line
  // is the pivot for looking up and down and for closing the eyelids.
  sew(face,white,[[-.184,.02,.026,0,.074],[-.175,.058,.061,0,.063],
    [-.142,.092,.094,0,.032],[-.104,.108,.113,0,.018],[-.042,.125,.131,0,.002],
    [.002,.122,.127,0,-.004],[.038,.124,.136,0,-.002],[.092,.12,.124,0,-.011],
    [.135,.092,.106,0,-.012],[.153,.033,.044,0,-.018],[.155,0,0]],null,24);
  sew(face,0xffdbca,[[-.078,.012,.008,0,.14],[-.065,.027,.027,0,.145],
    [-.051,.023,.029,0,.145],[.014,.016,.021,0,.125],[.037,.021,.012,0,.116]],null,12);
  for(const s of [-1,1]) {
    oval(face,white,s*.126,-.035,-.009,.027,.048,.022,-s*.29);
    oval(face,0xe29b80,s*.135,-.034,.006,.012,.028,.009,-s*.29);
    oval(face,0xffd9c1,s*.019,-.063,.144,.012,.011,.014);
    oval(face,0x9e5947,s*.015,-.07,.157,.006,.003,.004);
    const eye=group(eyes,s*.051,0,.111);
    eye.rotation.y=.34*s;
    oval(eye,0xfff0d7,0,0,0,.032,.018,.012);
    oval(eye,ink,-s*.004,0,.009,.012,.015,.006);
    oval(eye,white,-s*.004-.003,.005,.015,.003,.003,.002);
    line(eye,0x432628,.003,[[s*-.029,-.001,.005],[0,.016,.006],[s*.032,.005,.003]]);
    line(features,0x432528,.0055,[[s*.023,.031,.136],[s*.056,.034,.122],[s*.09,.026,.095]]);
    oval(features,0x432528,s*.023,.031,.136,.006,.006,.006);
    oval(features,0x432528,s*.09,.026,.095,.005,.005,.005);
    shape(specs,new THREE.TorusGeometry(.042,.004,5,20),0xca8b39,s*.054,-.009,.148).rotation.y=s*.15;
    line(specs,hide,.003,[[s*.095,.002,.142],[s*.125,.009,.058],[s*.128,.012,-.015]]);
  }
  line(specs,gold,.004,[[-.014,-.001,.154],[0,.005,.157],[.014,-.001,.154]]);
  oval(face,0xefb69e,0,-.115,.128,.028,.006,.006);
  line(features,0x74312b,.0035,[[-.041,-.109,.123],[-.02,-.108,.131],[0,-.109,.133],[.02,-.108,.131],[.041,-.109,.123]]);

  // Hair is swept back from the temples. The crown of the hat folds
  // over one ear. Some travellers wear their hair uncovered.
  hair.forEach((g,style)=>{
    oval(g,0xe5ccbb,0,.048,-.061,.144,.13,.129);
    oval(g,0xf6e4d8,0,.091,.004,.137,.085,.122);
    for(const s of [-1,1]) {
      oval(g,white,s*.111,.054,.03,.032,.075,.069,-s*.14);
      oval(g,0xe6d4c8,s*.107,-.015,-.082,.041,.097,.063,-s*.21);
      line(g,white,.005,[[s*.122,.069,.04],[s*.153,.029,.052],[s*.15,-.012,.07]]);
      if(style===0 || style===3) {
        oval(g,white,s*.041,-.093,.138,.049,.014,.017,-s*.29);
        oval(g,0xe5ccbe,s*.092,-.113,.069,.024,.073,.051,-s*.52);
      }
    }
    if(style===0 || style===3) {
      // Short boxed beard or a longer tapered one.
      const tip=style===0?-.211:-.284;
      sew(g,0xf6e1d3,[[tip,.012,.016,0,.117],[tip+.031,.069,.049,0,.095],
        [-.16,.093,.08,0,.068],[-.122,.097,.065,0,.065]],null,16);
      oval(g,white,0,-.15,.14,.026,.03,.009);
      for(const s of [-1,1]) {
        line(g,white,.005,[[s*.049,-.098,.14],[s*.083,-.113,.13],[s*.102,-.111,.131]]);
        line(g,0xe6c6b6,.004,[[s*.051,tip+.05,.124],[s*.044,tip+.018,.136],[s*.028,tip-.008,.119]]);
      }
    } else {
      for(let j=-3;j<=3;j++) {
        const a=j*.427;
        oval(g,j%2?white:0xe9d5c9,.119*Math.sin(a),-.096,-.123*Math.cos(a)-.049,
          .045,style===2?.138:.073,.044,-a*.1);
      }
    }
    const fringe=style===0||style===3;
    oval(g,white,-.043,.107,fringe?.069:.088,.106,.041,fringe?.046:.059,.37);
    oval(g,0xebd2bc,.091,.084,.067,.061,.037,.052,-.76);
    if(style===1) {
      oval(g,white,0,.078,-.195,.091,.087,.081);
      oval(g,0xdac6bc,0,.081,-.232,.072,.071,.061);
      line(g,white,.006,[[-.034,.112,-.21],[-.09,.135,-.2],[-.119,.09,-.193]]);
    }
    if(style===2) {
      oval(g,white,-.066,.146,.053,.103,.059,.083,.18);
      oval(g,white,.049,.146,.071,.09,.043,.065,-.35);
      line(g,white,.009,[[.013,.126,.118],[-.037,.085,.136],[-.044,.048,.123]]);
      line(g,white,.007,[[.02,.16,.054],[.055,.202,.045],[.105,.206,.032]]);
    }
  });
  const tilt=(a,y)=>[1,.021*Math.sin(a)+.008*Math.cos(a*2)];
  sew(cap,0xa59aa2,[[.083,.16,.17,0,-.016],[.092,.166,.175,0,-.016],[.128,.169,.18,0,-.02]],tilt);
  sew(cap,0x594650,[[.088,.167,.176,0,-.016],[.117,.172,.181,0,-.02]],tilt);
  sew(cap,0xddd0c8,[[.121,.16,.179,0,-.02],[.146,.21,.19,-.031,-.018],
    [.189,.202,.176,-.04,-.023],[.224,.134,.125,-.036,-.02],[.243,0,0,-.023,-.023]],tilt);
  return {cloth,trim,boots,sleeves,cuffs,hands,face,features,eyes,cap,hair,specs};
}
