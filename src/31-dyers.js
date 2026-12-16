// The old fulling mill. Work at yard level, 1.5 m below the street.
// The two flights of steps land at (0,5) and (7,-2) in this frame.
function dyeYard() {
  const yard=group(scene,-25,-1.5,-15);
  const rand=paintRandom(712);
  const indigo=0x5946e9, madder=0xef2054, saffron=0xff9f0e;
  const dyes=[indigo,madder,saffron,0x0ba796,0xa32770,0xff653b];
  // x, z, colour of the bath and of the wet cloth, angle of the drape
  const vats=[[-2.8,-2,indigo,0xb7afff,2],[-2.1,.5,madder,0xff8397,1.12],[-3,3,saffron,0xffdf62,1.6]];
  obstacle(-32,-29.4,-20,-10,1);
  obstacle(-32,-18,-20,-19.5,4);
  obstacle(-18.4,-18,-15,-10,0);
  obstacle(-32,-27,-10.4,-10,0);
  obstacle(-23,-18,-10.4,-10,0);

  // The colours have escaped onto the flags. Bake the splashes and
  // contact shadows into the same map as the stone.
  const flags=paintedMap(1024,896,(ctx,w,h)=>{
    ctx.scale(w/12,h/10); ctx.translate(5,5);
    ctx.fillStyle='#885659'; ctx.fillRect(-5,-5,12,10);
    const stones=['#c59179','#b89180','#d29d80','#ce9885','#b3877a'];
    for(let i=0;i<24;i++) {
      for(let x=-6+rand();x<7;) {
        const d=.54+rand()*.41, z=i*10/24-5;
        ctx.beginPath(); ctx.roundRect(x,z,d-.012,.405,[.04,.025,.05,.06]);
        ctx.fillStyle=stones[Math.floor(rand()*stones.length)]; ctx.fill();
        ctx.beginPath(); ctx.moveTo(x+.045,z+.38); ctx.lineTo(x+d-.056,z+.38);
        ctx.strokeStyle='#ffecbc72'; ctx.lineWidth=.019; ctx.stroke();
        x+=d;
      }
    }
    for(let i=0;i<20000;i++) {
      ctx.fillStyle=i%2?'#5e324020':'#fffad522';
      ctx.fillRect(rand()*12-5,rand()*10-5,.015+rand()*.076,.012+rand()*.028);
    }
    for(const [x,z,c] of vats) {
      ctx.fillStyle='#'+c.toString(16)+'91';
      for(let i=0;i<55;i++) {
        const r=.012+rand()**3*.134;
        ctx.beginPath();
        ctx.ellipse(x+.85+rand()**2*.91,z+rand()-.5,r*.86,r*.55,rand(),0,TAU);
        ctx.fill();
      }
      const shade=ctx.createRadialGradient(x,z,.74,x,z,1.34);
      shade.addColorStop(0,'#2b1539bd'); shade.addColorStop(1,'#37103600');
      ctx.fillStyle=shade; ctx.fillRect(x-1.4,z-1.4,2.8,2.8);
    }
    for(let i=0;i<20;i++) {
      ctx.lineWidth=.04+i*.054; ctx.strokeStyle='#2e16330b';
      ctx.strokeRect(-4.56,-4.8,11.44,9.7);
    }
  });
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(12,10),new THREE.MeshLambertMaterial({map:flags}));
  floor.rotation.x=-PI/2; floor.position.x=1; floor.receiveShadow=true;
  yard.add(floor);

  function quay(x,z,angle) {
    const wall=group(yard,x,0,z);
    wall.rotation.y=angle;
    box(wall,0x774357,0,.68,0,5,1.54,.33);
    for(let row=0;row<5;row++) {
      const n=row%2?7:6;
      for(let i=0;i<n;i++)
        box(wall,row===4?0xdb9065:pick([0x975754,0xa96156,0xbe7866]),5*((i+.5)/n-.5),
          .16+row*.315,.02,5/n-.014,.302,row===4?.43:.37+rand()*.04);
    }
    for(let i=0;i<3;i++) flowerBox(wall,(i-1)*1.47,1.65,.03,1.43);
  }
  quay(-4.5,4.81,PI);
  quay(4.5,4.81,PI);
  quay(6.81,2.5,-PI/2);

  // The north workshop and the projecting drying loft over the water.
  const mill=group(yard,0,0,-5);
  box(mill,0xeba35b,0,2.22,-2.97,14,4.52,6);
  for(const s of [-1,1]) {
    const wing=group(mill,5.1*s);
    casement(wing,0,.86,.06,1.42,1.66,oak,0x11666a,true);
    timber(wing,heart,0,2.89,.1,3.8,.22,.26);
    for(const end of [-1,1]) {
      timber(wing,oak,end*1.72,2.25,.12,.19,4.51,.22);
      beam(wing,oak,[end*1.7,2.94,.1],[0,4.37,.1],.17);
    }
    for(let i=0;i<7;i++) {
      const x=(i-3)*.51;
      timber(wing,dyes[(i+2)%6],x,.49,.24,.47,.68,.13);
      box(wing,brass,x,.33,.32,.47,.055,.022);
    }
  }
  // One continuous tiled roof behind the front gable.
  for(let i=0;i<12;i++)
    box(mill,sea[i%4],0,4.49+i*.167,.5-i*.55,14.18,.18,.69).rotation.x=.26;
  timber(mill,heart,0,4.38,.69,14.2,.22,.27);
  chimney(mill,4.59,6,-3,false);

  box(mill,0x69c4bb,0,1.67,-.23,6.45,3.38,.68);
  door(mill,0,0x872250);
  lantern(mill,1.08,1.93);
  for(const s of [-1,1]) {
    casement(mill,2.07*s,.77,.15,1.1,1.48,oak,0,true);
    timber(mill,oak,s*3.1,1.68,.22,.25,3.4,.28);
    beam(mill,heart,[s*3.09,2.57,.14],[s*3.09,3.39,.89],.21);
  }
  timber(mill,heart,0,2.9,.26,6.03,.86,.26);
  box(mill,0x432255,0,2.9,.4,5.89,.72,.05);
  label(mill,'The Bleeding Rainbow',0,2.91,.44,4.87,.56,0xffeda4);
  for(let i=0;i<6;i++) for(const s of [-1,1])
    box(mill,dyes[i],s*(2.5+i*.067),2.9,.44,.067,.72,.028);
  const notice=group(mill,2.09,.49,.42);
  notice.rotation.z=.05;
  timber(notice,heart,0,0,0,1.8,.39,.09);
  box(notice,0xffdf90,0,0,.05,1.73,.34,.024);
  label(notice,'Whites washed at own risk',0,0,.068,1.61,.166,0x4e1b4a);

  const loft=group(mill,0,3.43,.71);
  box(loft,0xffd183,0,1.27,-2.96,6.77,2.64,5.92);
  for(const y of [0,2.55]) timber(loft,heart,0,y,.07,6.99,.23,.27);
  for(const x of [-3.24,-1.1,1.1,3.24]) timber(loft,oak,x,1.28,.05,.21,2.54,.23);
  for(const x of [-2.15,0,2.15]) casement(loft,x,.54,.07,1.09,1.56,oak,0x11666a,false);
  const attic=group(loft,0,2.56);
  roof(attic,6.75,0,3.56,straw,.38,0xffca79);
  atticEye(attic);

  const west=group(yard,-7,0,0);
  west.rotation.y=PI/2;
  box(west,0x9d665b,0,2,-2.41,10,4.6,4.9);
  box(west,0xf08556,0,5.43,-2.15,10,2.7,5.48);
  for(const x of [-4.84,-2.49,0,2.49,4.84]) {
    timber(west,heart,x,5.47,.65,.22,2.78,.23);
    beam(west,oak,[x,3.22,.04],[x,4.2,.77],.22);
  }
  for(const y of [4.18,6.75]) timber(west,heart,0,y,.63,10,.26,.27);
  for(const x of [-3.67,-1.28,1.28,3.67]) {
    casement(west,x,4.82,.64,1.27,1.45,oak,0,false);
    if(Math.abs(x)>2) casement(west,x,1,.04,1.37,1.88,heart,0x296672,false);
  }
  for(let i=0;i<11;i++) box(west,tile[i%4],0,6.87+i*.24,1-i*.55,10,.24,.71).rotation.x=.37;

  // Low coping leaves the reflections visible over the edge.
  box(west,0x11858e,0,-.26,1.39,10,.28,2.72);
  for(let i=0;i<15;i++) box(west,0xe29b6b,i*.666-4.66,.018,2.49,.653,.23,.23);
  const glints=group(west);
  glints.userData.moving=true;
  for(let i=0;i<100;i++)
    box(glints,pick([0x68e4d7,0x186c86,0x51bdcc,0xffe6ae]),9.2*rand()-4.6,-.114,
      .23+2*rand(),.064+.36*rand(),.009,.018+rand()*.054);
  const wheel=group(west,0,1.76,1);
  wheel.userData.moving=true;
  for(let i=0;i<20;i++) {
    const arm=group(wheel);
    arm.rotation.z=TAU*i/20;
    timber(arm,0xab572b,0,1.87,0,.09,.38,1.13);
    for(const s of [-1,1]) {
      timber(arm,heart,0,1.78,s*.46,.599,.25,.13);
      box(arm,copper,0,1.81,s*.54,.59,.109,.052);
    }
    if(i%2===0) {
      timber(arm,oak,0,.89,.41,.19,1.78,.184);
      ball(arm,brass,0,1.76,.574,.062,.062,.046);
    }
  }
  for(const [c,z,r,h] of [[heart,0,.282,2.16],[copper,.52,.52,.22],[oak,.7,.41,.17],[brass,1.04,.19,.16]])
    pole(wheel,c,0,0,z,r,r,h,12).rotation.x=PI/2;
  if(!REDUCED) animated.push(t=>{
    wheel.rotation.z=-t*.17;
    glints.position.x=.12*Math.sin(2*t);
    glints.position.z=.06*Math.cos(3*t);
  });

  // Long lengths of cloth, gathered on the rail and striped at the hems.
  const rack=group(west,0,5.48,2.17);
  for(const x of [-4.72,-2.34,2.34,4.72])
    beam(rack,oak,[x,0,-1.6],[x,0,.2],.155);
  timber(rack,heart,0,0,0,9.78,.135,.137);
  const silk=group(rack);
  silk.userData.moving=true;
  for(let i=-4;i<=4;i++) {
    const x=i*1.06, length=Math.abs(i)<2?1.18+rand()*.42:2.29+rand()*1.14;
    const edge=(u,v)=>[x+.95*(u-.5),-length*v+.047*Math.sin(u*11)*v,
      .085+.063*Math.sin(u*14+i)+.22*Math.sin(v*4+i)*v];
    for(const dx of [-.39,.39]) box(rack,honey,x+dx,0,.14,.061,.23,.078);
    const rows=[0,.51,.84,.868,.91,.923,1];
    for(let j=0;j<rows.length-1;j++) for(let k=0;k<10;k++) {
      const a=k/10,b=(k+1)/10,v=rows[j],w=rows[j+1];
      panel(silk,j===2||j===4?0xffef99:dyes[(i+6)%6],[edge(a,v),edge(b,v),edge(b,w),edge(a,w)]);
    }
  }
  if(!REDUCED) animated.push(t=>silk.rotation.x=-.063-.052*Math.sin(1.63*t));

  for(const [x,z,dye,cloth,turn] of vats) {
    obstacle(x-25.9,x-24.1,z-15.9,z-14.1,-.46);
    const vat=group(yard,x,0,z);
    vat.rotation.y=turn;
    pole(vat,dye,0,.9,0,.858,.84,.1,24);
    for(let i=0;i<24;i++) {
      const stave=group(vat);
      stave.rotation.y=TAU*i/24;
      timber(stave,pick([0xa35530,0x914127,0xbd6932]),0,.52,.85,.222,1.04+rand()*.04,.109);
      if(i%3===0) box(stave,brass,0,.83,.937,.056,.055,.038);
      if(i%2===0) ball(stave,cloth,0,.953,.4+rand()*.35,.063,.029,.03);
    }
    for(const y of [.23,.83]) pole(vat,0x34304b,0,y,0,.927,.927,.103,24);
    beam(vat,honey,[0,.86,-.14],[-.57,1.97,-.55],.089);
    ball(vat,oak,-.57,1.97,-.55,.082,.128,.081);
    const fold=[[.92,.47],[1.09,.74],[1.12,.93],[1.05,1],[.58,1],[.53,1],[.44,1]];
    const at=(u,j)=>[(u-.5)*.51,fold[j][0]+.022*Math.cos(11*u),fold[j][1]+.027*Math.sin(13*u)];
    for(let j=0;j<fold.length-1;j++) for(let i=0;i<8;i++) {
      const a=i/8,b=(i+1)/8;
      panel(vat,j===4?0xffecb3:cloth,[at(a,j),at(b,j),at(b,j+1),at(a,j+1)]);
    }
  }

  // All three plumes share a single draw call.
  const mist=paintedMap(64,64,ctx=>{
    const tint=ctx.createRadialGradient(32,32,0,32,32,32);
    tint.addColorStop(0,'#fff6dd'); tint.addColorStop(1,'#fff6dd00');
    ctx.fillStyle=tint; ctx.fillRect(0,0,64,64);
  });
  const steam=new THREE.BufferGeometry(), n=vats.length*18;
  const pos=new THREE.BufferAttribute(new Float32Array(n*3),3);
  const col=new THREE.BufferAttribute(new Float32Array(n*4),4);
  steam.setAttribute('position',pos); steam.setAttribute('color',col);
  yard.add(new THREE.Points(steam,new THREE.PointsMaterial({
    map:mist,transparent:true,vertexColors:true,depthWrite:false,size:.67
  })));
  function drift(t) {
    for(let i=0;i<n;i++) {
      const [x,z]=vats[i%3], p=(i*.618+t*.44)%1;
      pos.setXYZ(i,x+.33*Math.sin(i)+.133*Math.sin(8*p+i)-.44*p*p,.96+1.79*p,z+.4*Math.cos(i));
      col.setXYZW(i,1,1,1,.34*(1-p));
    }
    pos.needsUpdate=col.needsUpdate=true;
  }
  drift(0);
  if(!REDUCED) animated.push(drift);
  finish(yard);
}
