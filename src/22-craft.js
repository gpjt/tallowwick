// Build each prop in local coordinates. Its +Z axis points into the street.
let townSeed = 6383;
function dice() {
  townSeed = Math.imul(1664525,townSeed) + 1013904223 >>> 0;
  return townSeed / 4294967296;
}
function group(parent,x=0,y=0,z=0) {
  const g = new THREE.Group();
  g.position.set(x,y,z);
  parent.add(g);
  return g;
}
function shape(parent,geo,color,x,y,z) {
  const m = new THREE.Mesh(geo,paint(color));
  m.position.set(x,y,z);
  m.userData.painted=true;
  parent.add(m);
  return m;
}
const cube = new THREE.BoxGeometry(), orb = new THREE.IcosahedronGeometry(1,0);
function box(parent,c,x,y,z,w,h,d) {
  const m = shape(parent,cube,c,x,y,z);
  m.scale.set(w,h,d);
  return m;
}
function ball(parent,c,x,y,z,rx,ry,rz) {
  const m = shape(parent,orb,c,x,y,z);
  m.scale.set(rx,ry,rz);
  return m;
}
function pole(parent,c,x,y,z,rt,rb,h,n=10) {
  return shape(parent,new THREE.CylinderGeometry(rt,rb,h,n),c,x,y,z);
}
function beam(parent,c,a,b,w,d=w) {
  const delta = new THREE.Vector3().fromArray(b).sub(new THREE.Vector3().fromArray(a));
  const m = box(parent,c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,w,delta.length(),d);
  // Structural braces have grain. Thin stiles, ropes and wires keep their paint.
  m.userData.wood = w >= .09;
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());
  return m;
}
function panel(parent,c,points) {
  const g = new THREE.BufferGeometry(), indices = [];
  for(let i=2;i<points.length;i++) indices.push(0,i-1,i);
  g.setAttribute('position',new THREE.Float32BufferAttribute(points.flat(),3));
  g.setIndex(indices);
  g.computeVertexNormals();
  return shape(parent,g,c,0,0,0);
}
function paintedMap(w,h,draw) {
  const canvas = document.createElement('canvas');
  canvas.width=w; canvas.height=h;
  // The paving contains thousands of tiny brush strokes. Rasterise
  // those on the CPU instead of queueing a GPU command for each one.
  draw(canvas.getContext('2d',{willReadFrequently:w>3000}),w,h);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}
// Only fixed shop lettering goes on these boards.
function label(parent,text,x,y,z,w,h,ink,font='bold 80px Georgia') {
  const map = paintedMap(Math.ceil(w/h*100),100,(ctx,width)=>{
    ctx.font=font;
    ctx.fillStyle=typeof ink==='number' ? '#'+ink.toString(16).padStart(6,'0') : ink;
    ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillText(text,width/2,53,width-4);
  });
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(w,h),
    new THREE.MeshBasicMaterial({map,transparent:true,depthWrite:false}));
  sign.position.set(x,y,z);
  parent.add(sign);
  return sign;
}

// A small mottled wash tiled over the paint. The UVs are projected in metres.
function wash() {
  const map = paintedMap(256,256,(ctx)=>{
    ctx.fillStyle='#f6f2ef'; ctx.fillRect(0,0,256,256);
    for(let i=0;i<6200;i++) {
      const r = i<400 ? 18 : i<1400 ? 6 : 1;
      ctx.fillStyle = dice()<.6 ? '#fff9dc27' : '#6826460b';
      ctx.fillRect(dice()*256,dice()*256,r*(.5+dice()),r*(.3+dice()));
    }
    stipple(ctx);
  });
  map.wrapS=map.wrapT=THREE.RepeatWrapping;
  return map;
}
const townPaint = new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide,map:wash()});


// Separate random stream for surface details so adding another brushstroke
// doesn't change the shutters, roof colours or flowers drawn later.
function paintRandom(seed) {
  return () => {
    seed = (Math.imul(seed,1664525)+1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function stipple(ctx) {
  const rand=paintRandom(382);
  for(let i=0;i<7200;i++) {
    const radius=i<160 ? 4+rand()*12 : i<1400 ? 1+rand()*4 : .3+rand();
    ctx.fillStyle=rand()<.48 ? '#86463a14' : '#fffbe998';
    ctx.beginPath();
    ctx.ellipse(rand()*256,rand()*256,radius,radius*(.18+rand()*.63),rand()-.5,0,TAU);
    ctx.fill();
  }
}

// Four lengths of timber. Lines part around the knots and rejoin at the
// ends of the tile. The thin pale edges catch the light like worn bevels.
function woodGrain(ctx,w,h) {
  const rand=paintRandom(903), plank=h/4;
  ctx.fillStyle='#efe4d9';
  ctx.fillRect(0,0,w,h);
  for(let i=0;i<4;i++) {
    const y=i*plank;
    const kx=(.17+rand()*.66)*w, ky=y+plank*(.28+rand()*.44);
    const r=8+rand()*7;
    ctx.save();
    ctx.beginPath(); ctx.rect(0,y,w,plank); ctx.clip();
    for(let j=0;j<90;j++) {
      const row=y+plank*rand(), phase=rand()*TAU;
      ctx.beginPath();
      for(let x=0;x<=w;x+=4) {
        const a=x*TAU/w;
        const grain=3*Math.sin(a*2+i)+1.4*Math.cos(a*4+row*.08)+.8*Math.sin(a*7+phase);
        const bend=1.27*r*Math.exp(-(((x-kx)/(4*r))**2)-(((row-ky)/(1.7*r))**2));
        ctx.lineTo(x,row+grain+Math.sign(row-ky)*bend);
      }
      ctx.strokeStyle=rand()<.48?'#6c2b255e':'#fffcdb94';
      ctx.lineWidth=.6+rand()*2.2;
      ctx.stroke();
    }
    for(const scale of [1,.75,.38]) {
      ctx.beginPath();
      ctx.ellipse(kx,ky,2.4*r*scale,r*scale,.035,0,TAU);
      ctx.strokeStyle='#57221c80'; ctx.lineWidth=1.6; ctx.stroke();
    }
    for(let j=0;j<50;j++) {
      ctx.fillStyle=rand()<.5?'#5c261944':'#fff7c699';
      ctx.fillRect(rand()*w,y+rand()*plank,3+rand()*32,.7+rand()*1.4);
    }
    ctx.fillStyle='#fff9dca8';
    ctx.fillRect(0,y,w,4); ctx.fillRect(0,y+plank-4,w,4);
    ctx.restore();
  }
}

function timber(...args) {
  const m=box(...args);
  m.userData.wood=true;
  return m;
}

const timberPaint=townPaint.clone();
timberPaint.map=paintedMap(512,512,woodGrain);
timberPaint.map.wrapS=THREE.RepeatWrapping;

// Read the untransformed cube so even raked braces keep the grain along
// their length. The other axis spans one of the four boards in the map.
function timberUV(mesh,vertex,uv,v) {
  const {position,normal}=cube.attributes, size=mesh.scale;
  const face=normal.getX(vertex)?0:normal.getY(vertex)?1:2;
  let u=(face+1)%3, t=(face+2)%3;
  if(size.getComponent(u)<size.getComponent(t)) [u,t]=[t,u];
  const board=mesh.id%4;
  uv[2*v]=position.getComponent(vertex,u)*size.getComponent(u)/2.7+(mesh.id*.378)%1;
  uv[2*v+1]=(board+.5+.98*position.getComponent(vertex,t))/4;
}

// Bake transforms into one indexed mesh per building or moving part. Lettering
// keeps its own texture. Moving pivots keep their original chain of parents.
function batch(root, moving=false) {
  const parts=[], wood=[];
  let count=0, size=0;
  function collect(node) {
    for(const child of node.children) {
      if(child.userData.moving) batch(child,true);
      else if(child.userData.painted) {
        (child.userData.wood ? wood : parts).push(child);
        count+=child.geometry.attributes.position.count;
        size+=child.geometry.index?.count ?? child.geometry.attributes.position.count;
      } else collect(child);
    }
  }
  collect(root);
  if(!count) return;
  const pos=new Float32Array(count*3), norm=new Float32Array(count*3);
  const col=new Float32Array(count*3), uv=new Float32Array(count*2);
  const idx=count>65535 ? new Uint32Array(size) : new Uint16Array(size);
  const inverse=root.matrixWorld.clone().invert(), mat=new THREE.Matrix4(), normal=new THREE.Matrix3();
  const p=new THREE.Vector3(), n=new THREE.Vector3();
  let v=0, j=0;
  let woodStart=size;
  for(const mesh of parts.concat(wood)) {
    if(mesh===wood[0]) woodStart=j;
    mat.multiplyMatrices(inverse,mesh.matrixWorld);
    normal.getNormalMatrix(mat);
    const {index,attributes:a}=mesh.geometry;
    const c=mesh.material.color;
    for(let i=0;i<(index?.count ?? a.position.count);i++) idx[j++]=v+(index ? index.getX(i) : i);
    for(let i=0;i<a.position.count;i++,v++) {
      p.fromBufferAttribute(a.position,i).applyMatrix4(mat).toArray(pos,3*v);
      n.fromBufferAttribute(a.normal,i).applyMatrix3(normal).normalize().toArray(norm,3*v);
      // Lift the pigment slightly to compensate for the darker grain texture.
      const shade=(.65+.35*clamp(p.y/.75,0,1))*(mesh.userData.wood ? 1.38 : 1);
      col[3*v]=c.r*shade; col[3*v+1]=c.g*shade; col[3*v+2]=c.b*(mesh.userData.wood ? 1.15 : 1);
      if(mesh.userData.wood) { timberUV(mesh,i,uv,v); continue; }
      uv[2*v]=(Math.abs(n.x)>.7?p.z:p.x)*.58;
      uv[2*v+1]=(Math.abs(n.y)>.7?p.z:p.y)*.58;
    }
    mesh.removeFromParent();
  }
  const geo=new THREE.BufferGeometry();
  for(const [name,data] of Object.entries({position:pos, normal:norm, color:col, uv}))
    geo.setAttribute(name,new THREE.BufferAttribute(data,name==='uv'?2:3));
  geo.setIndex(new THREE.BufferAttribute(idx,1));
  if(wood.length) {
    if(woodStart) geo.addGroup(0,woodStart,0);
    geo.addGroup(woodStart,size-woodStart,1);
  }
  const merged=new THREE.Mesh(geo,wood.length ? [townPaint,timberPaint] : townPaint);
  merged.castShadow=!moving; merged.receiveShadow=true;
  root.add(merged);
}
function finish(root) {
  root.updateWorldMatrix(true,true);
  batch(root);
}
