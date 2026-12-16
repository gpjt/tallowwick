// Paint the setts, their bevels, the curving gutters and soft contact
// shadows together. One texel covers about two centimetres.
function paving() {
  const map=paintedMap(3584,3584,(ctx,w,h)=>{
    ctx.scale(w/70,h/70); ctx.translate(35,35);
    ctx.fillStyle='#ab7867'; ctx.fillRect(-35,-35,70,70);
    function stone(x,z,w,d,palette) {
      ctx.beginPath();
      ctx.roundRect(x,z,w,d,[.035+dice()*.05,.039,.043,.072]);
      ctx.fillStyle=pick(palette); ctx.fill();
      ctx.lineWidth=.014;
      ctx.strokeStyle='#7d4d5342'; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x+.04,z+d-.028); ctx.lineTo(x+w-.04,z+d-.028);
      ctx.strokeStyle='#ffedb278'; ctx.stroke();
    }
    const colors=['#dab087','#d4a47d','#cf9874','#dfb18a','#deae87','#d8a47f','#cf9d83'];
    for(let j=0;j<220;j++){
      const d=.32,z=-35+j*d;
      for(let x=-36+dice();x<35;){
        const width=.31+dice()*.42;
        ctx.save(); ctx.translate(x,z); ctx.rotate((dice()-.5)*.045);
        stone(0,0,width-.006,d-.009,colors);
        ctx.restore();
        x+=width;
      }
    }
    for(const s of [-1,1]) {
      const curve=z=>s*(1.55+1.39*Math.exp(-((z-2)**2)/24))+.48*Math.sin(z*.43);
      for(let z=-23;z<34;z+=.55) {
        const a=curve(z), b=curve(z+.55);
        ctx.save(); ctx.translate(a,z); ctx.rotate(-Math.atan2(b-a,.55));
        ctx.fillStyle='#916259'; ctx.fillRect(-.14,-.013,.28,.59);
        stone(-.116,0,.232,Math.hypot(.55,b-a)-.004,['#efc68e','#e7b487','#e1b385']);
        ctx.restore();
      }
    }
    for(let i=0;i<225000;i++){
      ctx.fillStyle=i%2?'#86423b1e':'#ffedd827';
      ctx.fillRect(dice()*70-35,dice()*70-35,.012+dice()*.082,.01+dice()*.035);
    }
    for(const {x0,x1,z0,z1,y0} of colliders) {
      if(y0>0) continue;
      for(let j=0;j<24;j++){
        const d=.018+j*j*(x1-x0<1?.00058:.002);
        ctx.fillStyle='#3910300b';
        ctx.beginPath(); ctx.roundRect(x0-d,z0-d,x1-x0+2*d,z1-z0+2*d,d);
        ctx.fill();
      }
    }
  });
  // Cut holes exactly where lower paving, landings or steps take over.
  const breaks=(a,b)=>[...new Set([-35,35,...cutouts.flatMap(c=>[c[a],c[b]])])].sort((a,b)=>a-b);
  const xs=breaks('x0','x1'), zs=breaks('z0','z1'), vertices=[], uv=[], indices=[];
  for(const z of zs) for(const x of xs) {
    vertices.push(x,0,z);
    uv.push(.5+x/70,.5-z/70);
  }
  for(let i=1;i<xs.length;i++) for(let j=1;j<zs.length;j++) {
    if(!streetAt((xs[i]+xs[i-1])/2,(zs[j]+zs[j-1])/2)) continue;
    const k=j*xs.length+i, l=k-xs.length;
    indices.push(l-1,k-1,k,l-1,k,l);
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geo.setIndex(indices); geo.computeVertexNormals();
  const floor=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({map}));
  floor.receiveShadow=true;
  scene.add(floor);
}

function smoke(flue) {
  const puff=paintedMap(64,64,ctx=>{
    const tint=ctx.createRadialGradient(32,32,0,32,32,32);
    tint.addColorStop(0,'#fff5cd'); tint.addColorStop(.54,'#fff1d294'); tint.addColorStop(1,'#fff0d000');
    ctx.fillStyle=tint;ctx.fillRect(0,0,64,64);
  });
  for(let i=0;i<7;i++){
    const m=new THREE.Sprite(new THREE.SpriteMaterial({map:puff,depthWrite:false,transparent:true}));
    flue.add(m);
    function drift(t) {
      const p=(t*.15+i/7)%1;
      m.position.set(-p*p*3+.19*Math.sin(9*p),1.85+4.4*p,-p*.42);
      m.scale.setScalar(.41+2.6*p);
      m.material.opacity=.52*(1-p);
    }
    drift(0);
    if(!REDUCED) animated.push(drift);
  }
}

// Sew the stars into the pennants so that both sides read from the lane.
function garland(a,b,sag,n) {
  const flags=group(scene,...a);
  flags.rotation.y=-Math.atan2(b[2]-a[2],b[0]-a[0]);
  const span=Math.hypot(b[0]-a[0],b[2]-a[2]), step=span/n;
  const cord=t=>[span*t,(b[1]-a[1])*t-4*sag*t*(1-t),0];
  const cloth=group(flags);
  cloth.userData.moving=true;
  for(let i=0;i<n;i++) {
    beam(flags,heart,cord(i/n),cord((i+1)/n),.028);
    const [x,y]=cord((i+.5)/n), h=Math.min(.74,step*1.25);
    const l=cord((i+.056)/n), r=cord((i+.944)/n);
    panel(cloth,[0x991a80,0xc41562,0x552289][i%3],[l,r,[x+.042,y-h,.11]]);
    // Place the embroidery relative to the sloping top edge on each side.
    for(const side of [-1,1]) {
      const slope=(r[1]-l[1])/(r[0]-l[0]);
      const at=(u,rad)=>{
        const dx=Math.cos(u)*h*rad, dy=h*(.31-Math.sin(u)*rad);
        const drop=((l[1]+r[1])/2-y+slope*dx+dy)/((l[1]+r[1])/2-y+slope*.042+h);
        return [x+dx,y-dy,.11*drop+side*.004];
      };
      for(let j=0;j<8;j++)
        panel(cloth,0xffdb28,[at(0,0),at((j-.5)*PI/4,.09),at(j*PI/4,.208),at((j+.5)*PI/4,.09)]);
    }
  }
  finish(flags);
  if(!REDUCED) {
    const geo=cloth.children[0].geometry, attr=geo.attributes.position, initial=attr.array.slice();
    const drop=new Float32Array(attr.count), wave=new Float32Array(n);
    for(let i=0;i<attr.count;i++) {
      const x=initial[i*3], flag=Math.floor(x/step);
      const l=cord((flag+.056)/n), r=cord((flag+.944)/n);
      drop[i]=l[1]+(r[1]-l[1])*(x-l[0])/(r[0]-l[0])-initial[i*3+1];
    }
    animated.push(t=>{
      for(let k=0;k<n;k++)
        wave[k]=.29*Math.sin(t*2.7+k*1.8)+.12*Math.cos(k*3-t*4.6);
      for(let i=0;i<attr.count;i++)
        attr.setZ(i,initial[i*3+2]+drop[i]*wave[Math.floor(initial[i*3]/step)]);
      attr.needsUpdate=true;
    });
  }
}
