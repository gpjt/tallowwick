// The players share the town's tailoring and faces. Each instrument is
// built in its own local frame, soundboard toward +Z, pegbox toward +X.
function buildLutenists(players) {
  const pattern=townsfolk();
  const cream=0xffe6ac, gilt=0xffb636, ebony=0x291329, walnut=0x81381e;
  const sphere=new THREE.SphereGeometry(1,12,8);
  function oval(g,c,x,y,z,w,h,d) {
    const m=shape(g,sphere,c,x,y,z);
    m.scale.set(w,h,d);
    return m;
  }
  function dress(g,pattern,dye=0xffffff) {
    const piece=pattern.clone();
    const tint=new THREE.Color(dye);
    if(dye!==0xffffff)piece.traverse(m=>{
      if(m.isMesh)m.material=paint(m.material.color.clone().multiply(tint).getHex());
    });
    g.add(piece);
    return piece;
  }
  function joint(g,...at) {
    const part=group(g,...at);
    part.userData.moving=true;
    return part;
  }
  function wire(g,c,a,b,r) {
    const v=new THREE.Vector3(...a),d=new THREE.Vector3(...b).sub(v);
    const m=pole(g,c,...v.addScaledVector(d,.5).toArray(),r,r,d.length(),7);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());
    return m;
  }
  function lute(g,wood) {
    // Half-ellipses along the belly make a rounded back of alternating
    // maple and rosewood ribs, and a flat, bound spruce soundboard.
    const ribs=[[-.264,.015],[-.252,.068],[-.218,.125],[-.163,.165],
      [-.096,.187],[-.036,.19],[.04,.174],[.118,.137],[.19,.084],[.25,.046]];
    const edge=(i,j)=>{
      const [x,r]=ribs[i],a=PI*j/13;
      return [x,r*Math.cos(a),-.91*r*Math.sin(a)-.014];
    };
    for(let i=1;i<ribs.length;i++) {
      for(let j=0;j<13;j++)
        panel(g,j%2?walnut:0xb45d29,[edge(i-1,j),edge(i,j),edge(i,j+1),edge(i-1,j+1)]);
      const [x,r]=ribs[i-1],[u,q]=ribs[i];
      panel(g,wood,[[x,-r,0],[u,-q,0],[u,q,0],[x,r,0]]);
      for(const sign of [-1,1]) {
        wire(g,ebony,[x,sign*r,-.008],[u,sign*q,-.008],.01);
        wire(g,cream,[x,sign*r*.949,.002],[u,sign*q*.949,.002],.0032);
      }
    }
    oval(g,walnut,-.26,0,-.013,.009,.019,.016);
    // Pierced rose with a twelve-petal knot and two rings of binding.
    for(const [z,r,c] of [[.003,.071,walnut],[.004,.066,cream],[.005,.061,ebony]])
      pole(g,c,.03,0,z,r,r,.002,32).rotation.x=PI/2;
    for(let i=0;i<12;i++){
      const a=i*PI/6, b=a+PI*5/6;
      wire(g,wood,[.03+.059*Math.cos(a),.059*Math.sin(a),.007],
        [.03+.059*Math.cos(b),.059*Math.sin(b),.007],.0026);
      oval(g,gilt,.03+.049*Math.cos(a),.049*Math.sin(a),.007,.004,.004,.003);
    }
    box(g,ebony,-.145,0,.009,.023,.163,.019);
    box(g,cream,-.137,0,.02,.005,.111,.008);
    box(g,walnut,.424,0,-.025,.376,.088,.058);
    box(g,ebony,.41,0,.006,.403,.083,.01);
    for(let i=0;i<11;i++)box(g,cream,.61-.78*(1-2**(-i/12)),0,.013,.0035,.087,.003);
    for(let i=-5;i<=5;i++)
      wire(g,i%2?0x914423:0xffeaba,[-.14,i*.009,.024],[.613,i*.0065,.017],.00115);
    const peg=group(g,.609,0,-.002);
    peg.rotation.y=1.2;
    box(peg,walnut,.089,0,0,.19,.085,.043);
    box(peg,ebony,.091,0,.021,.151,.048,.006);
    for(let i=0;i<11;i++) {
      const x=.017+i*.015,side=i%2?1:-1;
      pole(peg,cream,x,0,.012,.004,.004,.105,6);
      oval(peg,ebony,x,side*.059,.012,.009,.017,.013);
    }
  }

  function plume(head,colour,dir) {
    const quill=group(head,dir*.137,.126,.055);
    quill.rotation.z=-dir*.54;
    oval(quill,gilt,0,0,0,.03,.03,.017);
    for(let i=0;i<12;i++) {
      const a=i/11, x=dir*.119*a*a;
      const h=.294*a-.08*a*a;
      const m=oval(quill,i<8?colour:cream,x,h,0,.012+.03*Math.sin(a*PI),.037,.012);
      m.rotation.z=-dir*a*1.35;
      if(i)wire(quill,cream,[dir*.119*(a-1/11)**2,.294*(a-1/11)-.08*(a-1/11)**2,.013],[x,h,.013],.003);
    }
  }

  function musician(i,x,z,turn,height,style,hair,skin,coat,accent,wood) {
    const g=group(scene,x,.027,z);
    g.rotation.y=turn;
    g.scale.set(1,height,1);
    dress(g,pattern.cloth,coat);
    dress(g,pattern.trim);
    for(const s of [-1,1]) {
      const boot=dress(g,pattern.boots);
      boot.position.set(.13*s,0,.063*s);
      boot.rotation.y=.27*s;
    }
    const head=joint(g,0,1.636,.03);
    dress(head,pattern.face,skin);
    dress(head,pattern.features);
    dress(head,pattern.hair[style],hair);
    const eyes=joint(head);
    dress(eyes,pattern.eyes);
    if(i===2)dress(head,pattern.specs);
    dress(head,pattern.cap,coat);
    plume(head,accent,i%2?1:-1);

    const scale=.9+.07*i;
    const instrument=group(g,-.118,1.046,.408);
    instrument.rotation.set(-.18,0,[.48,.61,.41,.53][i]);
    instrument.scale.setScalar(scale);
    lute(instrument,wood);
    instrument.updateMatrix();
    const point=(x,y,z)=>new THREE.Vector3(x,y,z).applyMatrix4(instrument.matrix);

    // Puffed upper sleeves, with slashes showing a contrasting silk.
    function sleeve(side,elbow) {
      const shoulder=new THREE.Vector3(side*.225,1.308,0);
      const arm=group(g,...shoulder.toArray());
      const axis=elbow.clone().sub(shoulder);
      const len=axis.length();
      arm.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),axis.normalize());
      pole(arm,coat,0,len*.54,0,.078,.092,len*.94);
      oval(arm,accent,0,.108,0,.115,.185,.115);
      for(let j=0;j<9;j++) {
        const panel=group(arm);
        panel.rotation.y=j*TAU/9;
        oval(panel,coat,0,.106,.085,.038,.155,.037);
      }
      for(const h of [.236,.257])pole(arm,gilt,0,h,0,.095,.095,.012,16);
      oval(arm,coat,0,len,0,.079,.084,.079);
      const fore=joint(g,...elbow.toArray());
      pole(fore,coat,0,.47,0,.069,.076,1);
      pole(fore,ebony,0,.8,0,.082,.084,.26);
      for(const h of [.69,.905])pole(fore,gilt,0,h,0,.084,.084,.038);
      pole(fore,cream,0,.975,0,.068,.056,.136);
      const up=new THREE.Vector3(0,1,0),delta=up.clone();
      return wrist=>{
        delta.subVectors(wrist,elbow);
        fore.scale.y=delta.length();
        fore.quaternion.setFromUnitVectors(up,delta.normalize());
      };
    }
    const fretting=sleeve(1,new THREE.Vector3(.328,1.015,.15));
    const picking=sleeve(-1,new THREE.Vector3(-.413,1.108,.276));
    const left=joint(instrument),right=joint(instrument);
    oval(left,skin,0,-.041,-.052,.062,.048,.054);
    oval(left,skin,0,.006,-.066,.022,.061,.022).rotation.z=.22;
    oval(right,skin,0,0,0,.062,.046,.032).rotation.z=-.42;
    oval(right,skin,.035,.02,-.017,.043,.018,.02).rotation.z=-.32;
    for(let k=0;k<4;k++){
      const q=.021*(k-1.5);
      oval(left,skin,q,-.051,-.012,.013,.018,.04);
      oval(left,skin,q,-.024,.029,.012,.037-k*.002,.014).rotation.z=.07*k;
      oval(right,skin,.024+q,-.028,-.016,.013,.035,.018).rotation.z=.52;
      oval(right,skin,.04+q,-.049,-.031,.011,.014,.017);
    }
    const fret=midi=>.42-.013*((midi+2*i)%8-3.5);
    function pose(t,age,midi,previous=midi) {
      const beat=Math.sin(t*2.9+.68*i);
      const strike=age<.29 ? Math.sin(age*20)*Math.exp(-age*10) : 0;
      const active=age<1.6;
      head.rotation.set(.136+.051*beat+(active ? .12 : 0),.24+.17*Math.sin(t*.73+i),.066*beat);
      eyes.scale.y=clamp(Math.abs((t+i*1.7)%4.8-2.4)*12,.07,1);
      const position=THREE.MathUtils.lerp(fret(previous),fret(midi),1-Math.exp(-25*age));
      left.position.set(position,0,0);
      fretting(point(position-.045,-.061,-.092));
      const y=.046+.008*beat-.072*strike;
      right.position.set(-.098,y,.084);
      right.rotation.z=-.21-.25*strike;
      picking(point(-.154,y+.024,.092));
    }
    pose(i,1,60);
    finish(g);
    // Preserve the actual soundboard position for the spatial mixer.
    const source=instrument.localToWorld(new THREE.Vector3(.03,0,.008));
    players.push({pose,source});
    colliders.push({cx:x,cz:z,r:.36,y0:0,y1:2.1});
    const shadow=new THREE.Mesh(new THREE.PlaneGeometry(1.46,1.18),
      new THREE.MeshBasicMaterial({map:haloTexture,color:0x301629,transparent:true,opacity:.94,depthWrite:false}));
    shadow.position.set(x,.054,z);shadow.rotation.x=-PI/2;scene.add(shadow);
  }

  // The leftmost musician faces down Market Lane. The others curve round
  // towards the first, leaving the central north-south route open.
  musician(0,1.27,5.08,.14,.95,2,0x542523,0xc57750,0x078880,0xffcb43,0xf5c160);
  musician(1,2.65,5.45,-.36,1.055,0,0x492436,0xffbf89,0xb51c45,0x41d6ae,0xe68c37);
  musician(2,3.8,6.27,-.88,.97,1,0xd7b18b,0x9b5039,0x563697,0xfcae26,0xf2bb68);
  musician(3,4.52,7.53,-1.34,1.09,3,0x7d3118,0xf8a970,0x18619a,0xff5844,0xde8f38);
  const rug=group(scene,3.06,0,6.14);
  rug.rotation.y=-.59;
  box(rug,0x90263b,0,.019,0,5.23,.019,1.91);
  for(const s of [-1,1]) {
    for(const z of [.716,.88])box(rug,0xffae43,0,.03,s*z,5.23,.004,.036);
    box(rug,0x207c74,0,.03,s*.8,5.23,.004,.12);
    for(let i=-10;i<=10;i++)box(rug,cream,i*.243,.034,s*.804,.073,.003,.073).rotation.y=.785;
    for(let j=-15;j<=15;j++)box(rug,cream,s*2.65,.022,j*.061,.13,.012,.028);
  }
  for(let j=-3;j<=3;j++) {
    const tile=group(rug,j*.725,.031,0);
    tile.rotation.y=.785;
    for(const [i,c] of [0xe6772b,0x6d1838,0xffb34d].entries())
      box(tile,c,0,i*.003,0,.47-.18*i,.003,.47-.18*i);
  }
  // Optimistic hat, with a handful of coins.
  const hat=group(rug,0,.049,.52);
  pole(hat,ebony,0,.025,0,.124,.084,.073,20);
  pole(hat,0x3e2340,0,.092,0,.171,.124,.064,20);
  pole(hat,gilt,0,.09,0,.171,.16,.017,20);
  pole(hat,0x552240,0,.125,0,.218,.221,.018,24);
  pole(hat,0x291125,0,.136,0,.148,.148,.01,24);
  for(let j=0;j<7;j++)pole(hat,j%2?gilt:0xee8444,.082*Math.cos(j*2.3),.145+.002*j,.093*Math.sin(j),.025,.025,.009);
  finish(rug);
  return programme();

  function programme() {
    const stand=group(scene,4.38,0,9.12);
    stand.rotation.y=-.93;
    for(const s of [-1,1]) {
      beam(stand,oak,[.41*s,0,.065],[.27*s,1.35,-.145],.073);
      beam(stand,walnut,[.35*s,0,-.37],[.27*s,1.21,-.135],.072);
    }
    timber(stand,oak,0,.29,-.012,.736,.082,.08);
    timber(stand,oak,0,.96,0,1.23,.843,.105);
    box(stand,gilt,0,.96,.058,1.161,.766,.018);
    const map=paintedMap(888,568,(c,w,h)=>{
      c.fillStyle='#153e40';c.fillRect(0,0,w,h);
      c.textAlign='center'; c.fillStyle='#ffcb68';
      c.strokeStyle='#e49a4a'; c.lineWidth=5;
      c.strokeRect(17,17,w-34,h-34); c.lineWidth=2; c.strokeRect(29,29,w-58,h-58);
      c.font='bold 43px Georgia, serif'; c.fillText('✦   THE FOUR LUTES   ✦',w/2,104);
      c.fillStyle='#fff0c1'; c.font='italic bold 118px Georgia, serif';c.fillText('Fantasie VIII',w/2,246,w-116);
      c.font='bold 63px Georgia, serif'; c.fillText('Eustache du Caurroy',w/2,333,w-98);
      c.fillStyle='#ffc86b'; c.fillRect(184,379,w-368,4);
      c.font='italic 46px Georgia, serif'; c.fillText('Edition by Pierre Gouin',w/2,451);
      c.font='bold 34px Georgia, serif';c.fillText('1610     ✦     CC BY-SA 4.0',w/2,512);
    });
    const face=new THREE.Mesh(new THREE.PlaneGeometry(1.13,.732),
      new THREE.MeshBasicMaterial({map,side:THREE.FrontSide}));
    face.position.set(0,.96,.071); stand.add(face);
    for(const side of [-1,1])oval(stand,gilt,side*.54,1.371,0,.046,.071,.046);
    finish(stand);
    obstacle(3.96,4.8,8.63,9.61,1.42);
    return face;
  }
}
