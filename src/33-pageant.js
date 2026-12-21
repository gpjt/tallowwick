// The boot takes the same ride as the councillors after it lands.
const bandExtension=t=>ease(t,1,3)-ease(t,19,21);
function bandAngle(t) {
  // Bow, back up to reveal both dials, then try twice to get past the jam.
  return PI*(ease(t,2.7,9.5)-1)-1.04*ease(t,10.55,12.35)
    +.15*Math.sin(5.4*(t-12.35))*ease(t,12.35,12.7)*(1-ease(t,14.7,15))
    +.04*recoil(t-CRASH,17)+(PI+1.04)*ease(t,15.2,19);
}

// The town council in miniature. A toothed band slides out of the cornice
// and carries five painted wooden figures right round the clock chamber.
function clockParade(tower) {
  const gilt=0xffbd30, edge=0xffe491, ink=0x291832, blue=0x13435e;
  const red=0xd51b37, cream=0xffedc4, green=0x008782, iron=0x7898ae;
  const {sin,cos}=Math;
  function joint(parent,x=0,y=0,z=0) {
    const g=group(parent,x,y,z);
    g.userData.moving=true;
    return g;
  }
  const band=joint(tower,0,9.23,0), radius=3.63;
  band.visible=false;
  pole(band,blue,0,0,0,3.54,3.54,.12,48);
  for(let i=0;i<48;i++) {
    const a=TAU*i/48, link=group(band,radius*sin(a),0,radius*cos(a));
    link.rotation.y=a;
    box(link,blue,0,0,0,.49,.21,.56);
    for(const s of [-1,1]) box(link,gilt,0,s*.094,.005,.52,.034,.59);
    box(link,i%2?edge:red,0,0,.284,.096,.096,.024).rotation.z=PI/4;
    box(link,ink,.235,0,.282,.022,.16,.03);
    box(link,gilt,0,-.132,.12,.19,.075,.22);
    if(i%2===0) box(link,gilt,0,-.071,-1,.064,.043,1.56);
  }

  function councillor(i) {
    const mayor=i===0, guard=Math.abs(i)===2, side=i<0?-1:1;
    const coat=mayor?red:guard?0x2764a1:green;
    const skin=[0xffac69,0xb85c35,0xf5a166,0xf4965c,0x96402e][i+2];
    const a=i*.247, plinth=group(band,radius*sin(a),.106,radius*cos(a));
    plinth.rotation.y=a;
    pole(plinth,ink,0,.043,0,.274,.32,.086,16);
    pole(plinth,gilt,0,.096,0,.265,.27,.039,16);
    const body=joint(plinth,0,.116,0);
    for(const s of [-1,1]) {
      pole(body,cream,s*.097,.16,0,.069,.056,.25);
      ball(body,ink,s*.097,.065,.037,.091,.077,.136);
      box(body,gilt,s*.097,.089,.147,.072,.054,.028);
    }
    pole(body,coat,0,.52,0,.204,.279,.56,12);
    pole(body,gilt,0,.26,0,.28,.287,.049,12);
    pole(body,ink,0,.46,0,.253,.255,.075,12);
    box(body,gilt,0,.459,.252,.117,.086,.035);
    for(const s of [-1,1]) {
      beam(body,gilt,[s*.157,.777,.144],[0,.592,.24],.032);
      ball(body,coat,s*.216,.753,0,.11,.113,.124);
    }
    ball(body,edge,0,.576,.243,.058,.068,.025);
    // Scalloped ruffs, turned wooden noses and waxed moustaches.
    for(let n=0;n<12;n++)
      ball(body,cream,.202*sin(n*PI/6),.827,.202*cos(n*PI/6),.079,.07,.078);
    const head=joint(body,0,.87,0);
    ball(head,skin,0,.194,0,.242,.261,.232);
    ball(head,0xe56436,0,.155,.237,.066,.059,.079);
    for(const s of [-1,1]) {
      ball(head,ink,s*.091,.22,.202,.024,.044,.026);
      ball(head,skin,s*.234,.159,0,.052,.065,.041);
      ball(head,mayor?cream:ink,s*.066,.097,.221,.095,.032,.039).rotation.z=s*.31;
    }
    if(mayor) {
      pole(head,red,0,.414,0,.236,.253,.118);
      pole(head,gilt,0,.365,0,.265,.262,.064);
      for(let n=0;n<8;n++) {
        const ray=group(head); ray.rotation.y=n*PI/4;
        panel(ray,gilt,[[-.108,.38,.237],[.108,.38,.237],[0,.583,.276]]);
        ball(ray,edge,0,.572,.274,.036,.036,.036);
        ball(ray,green,0,.41,.243,.037,.055,.021);
      }
    } else {
      ball(head,guard?iron:coat,0,.344,0,.263,.173,.244);
      pole(head,guard?gilt:ink,0,.328,0,.287,.293,.051,14);
      ball(head,red,side*.098,.551,0,.084,.173,.059).rotation.z=-side*.85;
      ball(head,gilt,0,.483,0,.057,.058,.06);
    }
    const arm=joint(body,side*.251,.745,.021);
    pole(arm,coat,0,-.136,0,.075,.096,.267);
    pole(arm,gilt,0,-.237,0,.112,.103,.071);
    ball(arm,skin,0,-.31,0,.078,.099,.085);
    beam(body,coat,[-side*.25,.75,.041],[-side*.3,.47,.121],.122);
    ball(body,skin,-side*.3,.442,.128,.077,.087,.078);
    const tool=joint(arm,0,-.31,0);
    if(guard || mayor) {
      pole(tool,gilt,0,.269,0,.025,.025,1.05);
      if(guard) {
        pole(tool,iron,0,.863,0,.005,.092,.287,6);
        box(tool,gilt,0,.725,0,.196,.042,.044);
        panel(tool,red,[[0,.698,0],[side*.26,.643,0],[side*.19,.55,0],[side*.26,.463,0],[0,.497,0]]);
      } else {
        ball(tool,gilt,0,.773,0,.1,.111,.1);
        pole(tool,edge,0,.888,0,.013,.055,.126,6);
      }
    } else {
      pole(tool,ink,0,-.064,0,.022,.023,.24);
      pole(tool,gilt,0,-.212,0,.069,.142,.199,12);
      pole(tool,edge,0,-.311,0,.159,.162,.042,12);
      ball(tool,ink,0,-.343,0,.048,.052,.048);
    }
    return (t,strike,shock)=>{
      const step=sin(9*t+i)*(.075+.09*ease(t,12,15));
      body.rotation.z=step+side*.48*shock;
      body.rotation.x=.14*strike+.46*shock;
      head.rotation.y=.27*sin(t*3+i)-.29*side;
      head.rotation.x=.26*strike+.53*shock;
      arm.rotation.x=-.48-.28*sin(9*t+i)-.72*strike-.8*shock;
      arm.rotation.z=side*.29;
      tool.rotation.x=-arm.rotation.x+(guard||mayor ? 0 : .91*strike);
      tool.rotation.z=-arm.rotation.z;
    };
  }
  const troupe=[-2,-1,0,1,2].map(councillor);
  animated.push(()=>{
    const t=incidentTime();
    band.visible=t>1 && t<21;
    if(!band.visible)return;
    const out=bandExtension(t);
    band.scale.set(.4+.6*out,out,.4+.6*out);
    const shock=recoil(t-CRASH,17);
    const strike=CLOCK_BLOWS.reduce((sum,cue)=>sum+recoil(t-cue,12),0);
    band.rotation.y=bandAngle(t);
    for(const wind of troupe)wind(t,strike,shock);
  });
}

// A complaint from the first floor of the Arms, aimed at the spindle.
function thrownBoot(windowCentre) {
  const effects=group(scene), boot=group(effects), arm=group(effects);
  const leather=0xa23b22, sole=0x291729, edge=0xdc692b;
  boot.name='Clock Wynd boot';
  boot.userData.moving=arm.userData.moving=true;
  arm.position.copy(windowCentre);
  pole(arm,0x297363,-.415,0,0,.128,.18,.91).rotation.z=PI/2;
  pole(arm,0xffe6ad,-.82,0,0,.161,.161,.13).rotation.z=PI/2;
  ball(arm,0xe68c53,-.966,0,0,.16,.12,.12);
  ball(arm,0xe68c53,-1.03,.095,.07,.092,.057,.068);
  boot.scale.setScalar(1.2);
  boot.visible=false;
  pole(boot,leather,0,0,0,.151,.117,.45);
  pole(boot,edge,0,.192,0,.202,.16,.13);
  pole(boot,sole,0,.258,0,.163,.163,.009);
  pole(boot,sole,0,-.076,0,.146,.146,.077);
  ball(boot,leather,-.114,-.168,0,.24,.113,.135);
  ball(boot,sole,-.119,-.24,0,.255,.052,.144);
  box(boot,sole,.032,-.27,0,.169,.086,.213);
  for(const s of [-1,1]) {
    box(boot,brass,0,-.076,s*.144,.11,.102,.016);
    box(boot,sole,0,-.076,s*.157,.064,.052,.018);
    for(let i=0;i<5;i++)ball(boot,brass,-.266+i*.07,-.24,s*.123,.014,.014,.014);
  }
  finish(effects);
  animated.push(()=>{
    const t=incidentTime();
    const reach=ease(t,THROW-.4,THROW)-ease(t,THROW+.05,THROW+.27);
    arm.visible=reach>0;
    arm.scale.x=reach;
    arm.rotation.z=.31*(1-reach)-.51*ease(t,THROW,THROW+.13);
    boot.visible=t>THROW-.4 && t<21;
    if(!boot.visible)return;
    if(t<IMPACT) {
      // Extend the arm before release so the arc clears the pub eaves.
      const u=Math.max(0,(t-THROW)/(IMPACT-THROW));
      const extension=t<THROW ? 1.18*reach : 1.18;
      const x=windowCentre.x-extension;
      const y=windowCentre.y-(t<THROW ? extension*Math.sin(arm.rotation.z) : 0);
      boot.position.set(x*(1-u),THREE.MathUtils.lerp(y,13.37,u)
        +4.905*(IMPACT-THROW)**2*u*(1-u),THREE.MathUtils.lerp(windowCentre.z,-21.57,u));
      boot.rotation.set(-TAU*2*u,.23,.22*Math.sin(TAU*u));
    } else {
      const v=clamp((t-IMPACT)/(LAND-IMPACT),0,1);
      const turn=bandAngle(Math.max(t,LAND))-bandAngle(LAND);
      const r=(3.43+.2*v)*(.4+.6*bandExtension(t));
      boot.position.set(r*Math.sin(turn),13.37-1.79*v*v+.19*recoil(t-LAND),-25+r*Math.cos(turn));
      boot.rotation.set(0,.23+turn,TAU*v+.48*recoil(t-LAND));
    }
  });
}
