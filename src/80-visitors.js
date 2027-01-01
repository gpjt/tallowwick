// ===========================================================================
// Other visitors. wwwad-core's shared code (wwwad-visitors.js) keeps the list
// of who is here, puts their names over their heads and runs the chat box.
// This file draws them, and tells the shared code about this place. With no
// server answering, none of this shows and the place is walked alone.
//
// Visitors walk through one another. The join panel shows your portrait.
// ===========================================================================

const VISITOR_MAX = 32;
const EYES = 1.636; // All six faces pivot at the eye line, in metres above the feet at scale 1.
let drawVisitors = () => 0;

// The same six characters appear in the colour picker and in town.
// Styles in townsfolk() are short beard, bun, loose hair and long beard.
const DENIZENS = {
  '#2ee6ff': {skin:0xffb886, hair:0xce9343, style:3},
  '#ff2e88': {skin:0xa55738, hair:0xb6aaa1, style:1, specs:true},
  '#b06bff': {skin:0xe68c62, hair:0x392225, style:2},
  '#3dff8e': {skin:0xffcca2, hair:0x5e3022, style:0},
  '#ffb02e': {skin:0xe68c62, hair:0xb6aaa1, style:1},
  '#f5f0e4': {skin:0x874732, hair:0xce9343, style:3},
};
const ROBES = Object.keys(DENIZENS);
function denizenFor(colour) {
  if(DENIZENS[colour]) return DENIZENS[colour];
  // Portals may bring other colours. Keep their exact dye and use the
  // character from the nearest swatch for the face and hair.
  const rgb=parseInt(colour.slice(1),16);
  let closest, best=Infinity;
  for(const swatch of ROBES) {
    const other=parseInt(swatch.slice(1),16);
    const d=Math.hypot((rgb>>16)-(other>>16),
      ((rgb>>8)&255)-((other>>8)&255), (rgb&255)-(other&255));
    if(d<best) { best=d; closest=swatch; }
  }
  return DENIZENS[closest];
}

function buildVisitors() {
  const model=townsfolk(), meshes=[];
  // Merge each rigid part once, then fill its instance slots every frame.
  // Pairs of sleeves, hands and boots share a mesh across both sides.
  const porcelain=townPaint.clone();
  porcelain.map=null;
  // Cancel the town batch's ground-level shading on parts modelled
  // around a local joint (eyes or wrist) rather than the floor.
  porcelain.color.setRGB(1.58,1.58,1.14);
  const wool=dustyWool();
  function part(g,pair=false,material=townPaint) {
    finish(g);
    const geo=g.children.find(m=>m.isMesh).geometry;
    if(material===wool) {
      // Map dust by height, allowing for the sleeves' shoulder pivot.
      const {position,uv}=geo.attributes;
      const offset=pair ? .84 : 0;
      for(let j=0;j<position.count;j++) {
        const x=position.getX(j), z=position.getZ(j);
        uv.setXY(j,.5+x+.44*z,(position.getY(j)+offset)/1.6);
      }
    }
    return instances(geo,material,pair);
  }
  function instances(geo,material,pair=false) {
    const mesh=new THREE.InstancedMesh(geo,material,VISITOR_MAX*(pair?2:1));
    mesh.frustumCulled=false;
    mesh.receiveShadow=!material.transparent;
    mesh.count=0;
    meshes.push(mesh);
    scene.add(mesh);
    return mesh;
  }
  const cloth=part(model.cloth,false,wool), trim=part(model.trim,false,wool), boots=part(model.boots,true);
  const sleeves=part(model.sleeves,true,wool), cuffs=part(model.cuffs,true,wool), hands=part(model.hands,true,porcelain);
  const face=part(model.face,false,porcelain), features=part(model.features,false,porcelain);
  cloth.name='Visitor robes'; face.name='Visitor faces'; // test/eyes.cjs reads the head relative to the body
  const eyes=part(model.eyes,false,porcelain), cap=part(model.cap), specs=part(model.specs,false,porcelain);
  const hair=model.hair.map(g=>part(g,false,porcelain));
  const shadow=instances(new THREE.PlaneGeometry(1.35,1.04).rotateX(-PI/2),
    new THREE.MeshBasicMaterial({map:haloTexture,color:0x321426,transparent:true,opacity:.97,depthWrite:false}));

  const dye=new THREE.Color(), skin=new THREE.Color(), locks=new THREE.Color();
  function put(mesh,matrix,tint) {
    if(tint) mesh.setColorAt(mesh.count,tint);
    mesh.setMatrixAt(mesh.count++,matrix);
  }
  const root=new THREE.Matrix4(), body=new THREE.Matrix4(), head=new THREE.Matrix4();
  const joint=new THREE.Matrix4(), local=new THREE.Matrix4();
  const up=new THREE.Vector3(0,1,0), turn=new THREE.Quaternion(), size=new THREE.Vector3(), at=new THREE.Vector3();
  function pose(v,put,portrait=false) {
    // wwwad-core has already cleaned the colour to #rrggbb.
    const look=v.look ?? denizenFor(v.colour);
    dye.set(v.colour);
    skin.set(look.skin);
    locks.set(look.hair);
    const gain=REDUCED ? 0 : Math.min(1,(v.speed||0)/1.2);
    const phase=v.ph||0, stride=Math.sin(phase)*gain;
    root.compose(at.set(v.x,v.y,v.z),turn.setFromAxisAngle(up,v.yaw+PI),size.set(v.s,v.s*v.tall,v.s));
    if(!portrait) put(shadow,joint.multiplyMatrices(root,local.makeTranslation(0,.061,0)));
    body.multiplyMatrices(root,local.makeRotationY(.084*stride).setPosition(0,REDUCED?0:v.bob,0));
    put(cloth,body,dye);
    put(trim,body);
    for(const s of [-1,1]) {
      local.makeRotationX(-.11+s*.52*stride).setPosition(s*.219,1.303,0);
      joint.multiplyMatrices(body,local).multiply(local.makeRotationZ(s*.116));
      put(sleeves,joint,dye);
      put(cuffs,joint);
      put(hands,joint,skin);
      const lift=.092*gain*Math.max(0,s*Math.cos(phase))+.066*Math.max(0,-s*stride);
      local.makeRotationX(-.43*s*stride).setPosition(s*.109,lift,.188*s*stride);
      joint.multiplyMatrices(root,local).multiply(local.makeRotationY(s*.13));
      put(boots,joint);
    }
    const nod=clamp(v.pitch||0,-.55,.55);
    head.multiplyMatrices(body,local.makeRotationX(-nod*.65).setPosition(0,EYES,.03));
    put(face,head,skin);
    put(features,head);
    put(hair[look.style],head,locks);
    if(look.style===0 || look.style===3) put(cap,head,dye);
    if(look.specs) put(specs,head);
    const blink=REDUCED||portrait?1:clamp(Math.abs((clock+(v.blinkOffset||0))%4.8-2.4)*12,.075,1);
    put(eyes,joint.multiplyMatrices(head,local.makeScale(1,blink,1)));
  }
  drawVisitors=list=>{
    for(const mesh of meshes) mesh.count=0;
    const n=Math.min(list.length,VISITOR_MAX);
    for(let i=0;i<n;i++) pose(list[i],put);
    for(const mesh of meshes) if(mesh.count) {
      mesh.instanceMatrix.needsUpdate=true;
      if(mesh.instanceColor) mesh.instanceColor.needsUpdate=true;
    }
    return n;
  };
  visitorPortrait(pose);
}

// Paint a little likeness before the normal frame. Only redraw when
// the choices change. Reuse the renderer and the town model's geometry
// without borrowing instance slots from people walking in the street.
function visitorPortrait(pose) {
  const who=$('who'), portrait=$('portrait'), ctx=portrait.getContext('2d');
  const studio=new THREE.Scene(), lens=new THREE.OrthographicCamera(-.639,.639,1.065,-1.065,.1,10);
  studio.background=new THREE.Color(0x34223e);
  const key=new THREE.DirectionalLight(0xffe6c6,2.4);
  key.position.set(-2,3,4);
  studio.add(key,new THREE.HemisphereLight(0xfffaff,0xffd5bf,1.9));
  lens.position.set(0,1.16,4);
  lens.lookAt(0,1.03,0);
  const viewport=new THREE.Vector4(), parts=[];
  let lastDye,next;
  function place(source,matrix,colour) {
    if(!parts[next]) {
      const part=new THREE.Mesh(source.geometry,source.material.clone());
      part.matrixAutoUpdate=false;
      parts.push(part);
      studio.add(part);
    }
    const part=parts[next++];
    part.visible=true;
    part.geometry=source.geometry;
    if(part.material.map!==source.material.map) {
      part.material.map=source.material.map;
      part.material.needsUpdate=true;
    }
    part.material.color.copy(source.material.color);
    if(colour) part.material.color.multiply(colour);
    part.matrix.copy(matrix);
    part.matrixWorldNeedsUpdate=true;
  }
  animated.push(()=>{
    if(who.hidden) return;
    const colour=wwwadCleanColour(net.colour);
    if(colour===lastDye) return;
    lastDye=colour; next=0;
    pose({x:0,y:0,z:0,s:1,tall:1,yaw:PI-.19,bob:0,colour},place,true);
    for(let i=next;i<parts.length;i++) parts[i].visible=false;
    const w=portrait.width,h=portrait.height,r=renderer.getPixelRatio();
    renderer.getViewport(viewport);
    renderer.setViewport(0,0,w/r,h/r);
    renderer.render(studio,lens);
    ctx.drawImage(canvas,0,canvas.height-h,w,h,0,0,w,h);
    renderer.setViewport(viewport);
  });
}

// Who is here, their names and what they say, the panel that asks for a name, and the chat: the shared code.
const net = wwwadVisitors({
  url: tour ? null : TEST && TEST.server !== undefined ? TEST.server || null : wwwadServerUrl(),
  privacy: 'https://wwwad.gpjt.dev/privacy.html',
  camera, view: canvas, headHeight: 2.02,                   // names go this far above a figure's feet
  me: () => [P.x, P.gy, P.z, P.yaw, P.pitch],              // where this visitor is: their feet, and the way they face
  swatches: ROBES,
  worn: (_, drawn) => walker.setBody({ eye: EYES * drawn.s * drawn.tall }),
  dress(v,n) {
    v.look=denizenFor(v.colour);
    v.blinkOffset=n*1.41;
  },
  draw: (list) => drawVisitors(list),
  labels: $('labels'), who: $('who'), nameBox: $('name'), swatchRow: $('swatches'), chat: $('chat'),       // the page's elements
  chatOptions: { buttonClass: 'chip',
    onOpen() { keys.clear(); closePlaces(); },      // stop walking while typing
    onClose(byUser) { if (byUser) canvas.focus({ preventScroll: true }); } },                                      // and hand the keys back to walking afterwards
  onJoin() { standAside(); },
  onStatus() { walker.refreshHint(); },                    // while there is a server, the hint says how to chat
});

// Do not put an arrival on top of someone: if anyone is within a metre, step up to a metre aside, onto floor that can be stood on.
function standAside() {
  if (!net.joined || (net.state !== 'open' && !net.present)) return;       // a watcher has no body to be in anyone's way
  if (![...net.visitors.values()].some((v) => Math.hypot(v.person.p[0] - P.x, v.person.p[2] - P.z) < 1 && Math.abs(v.person.p[1] - P.gy) < 2)) return;
  for (let tries = 0; tries < 10; tries++) {
    const a = Math.random() * TAU, r = 0.4 + Math.random() * 0.6, [x, z] = resolve(P.x + Math.cos(a) * r, P.z + Math.sin(a) * r, P.gy), g = groundAt(x, z, P.gy);
    if (Math.abs(g - P.gy) < 0.3 && Math.hypot(x - P.x, z - P.z) < 1.2) { P.x = x; P.z = z; P.gy = P.y = g; return; }
  }
}
