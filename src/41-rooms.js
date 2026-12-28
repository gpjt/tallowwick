// Rooms are hollow parts of the street buildings. Their local +Z points
// out of the doorway, and the origin is on the outside face at floor level.
const rooms=[];
const haloTexture=paintedMap(64,64,ctx=>{
  const r=ctx.createRadialGradient(32,32,0,32,32,32);
  for(const [t,a] of [[0,1],[.12,.54],[.46,.16],[1,0]])
    r.addColorStop(t,'rgba(255,255,255,'+a+')');
  ctx.fillStyle=r; ctx.fillRect(0,0,64,64);
});
function glow(g,x,y,z,r,c) {
  const halo=new THREE.Sprite(new THREE.SpriteMaterial({
    map:haloTexture,color:c,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.64
  }));
  halo.position.set(x,y,z);
  halo.scale.setScalar(2*r);
  g.add(halo);
  return halo;
}
function candle(g,x,y,z) {
  pole(g,brass,x,y+.027,z,.092,.081,.052,10);
  pole(g,0xffdc87,x,y+.14,z,.045,.054,.21,9);
  for(const s of [-1,1]) ball(g,0xffffbd,x+s*.036,y+.197,z+.034,.014,.025+s*.013,.015);
  pole(g,heart,x,y+.26,z,.006,.007,.043,5);
  const flame=ball(g,0xfffbc3,x,y+.306,z,.027,.077,.028);
  const light=glow(g,x,y+.301,z,.42,0xffac3c);
  if(!REDUCED) {
    const pivot=group(g,x,y+.26,z);
    pivot.userData.moving=true;
    pivot.add(flame); flame.position.set(0,.046,0);
    animated.push(t=>{
      const a=.5*Math.sin(t*7+x*23)+.25*Math.sin(t*13+z*8);
      pivot.rotation.z=.31*a;
      pivot.scale.y=1+.22*a;
      light.material.opacity=.65+.22*a;
    });
  }
}

// Pool local light around the fire, lamps and apparatus without adding
// lights to the renderer's outdoor materials. All rooms use one shader
// program, including the moving mechanisms. Lamp radii are in metres.
function roomPaint(root,map,{door,lights,fill}) {
  const lamps=lights.map(([x,y,z,r])=>new THREE.Vector4(x,y,z,r));
  const dyes=lights.map(([,,,,c,power])=>new THREE.Color(c).multiplyScalar(power));
  if(lights[0][6] && !REDUCED) {
    // The nearest lamp in the taproom is the hearth.
    const colour=dyes[0].clone();
    animated.push(t=>dyes[0].copy(colour).multiplyScalar(1+.077*Math.sin(13.8*t)+.086*Math.cos(7.87*t)));
  }
  return new THREE.ShaderMaterial({
    side:THREE.DoubleSide, vertexColors:true,
    uniforms:{
      surface:{value:map}, local:{value:root.matrixWorld.clone().invert()},
      lamps:{value:lamps}, dyes:{value:dyes}, fill:{value:new THREE.Color(fill)}, door:{value:door}
    },
    vertexShader:`
      uniform mat4 local;
      varying vec3 p,n,albedo;
      varying vec2 grain;
      void main(){
        mat4 room=local*modelMatrix;
        p=(room*vec4(position,1.)).xyz;
        n=normalize(mat3(room)*normal);
        albedo=color;
        grain=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec3 p,n,albedo;
      varying vec2 grain;
      uniform sampler2D surface;
      uniform float door;
      uniform vec3 dyes[4],fill;
      uniform vec4 lamps[4];
      void main(){
        vec3 N=gl_FrontFacing?n:-n;
        vec3 lit=fill*(.86+.25*N.y+.11*N.z-.08*N.x);
        for(int i=0;i<4;i++){
          vec3 d=lamps[i].xyz-p;
          float d2=dot(d,d);
          float angle=max(0.,dot(N,d)*inversesqrt(d2+.0001));
          lit+=dyes[i]*(.23+.77*angle)/(1.+d2/(lamps[i].w*lamps[i].w));
        }
        // A trapezoid of afternoon light through the open doorway.
        float slit=1.-smoothstep(.72,.93-.04*p.z,abs(p.x-door-.46*p.z));
        float sun=slit*(1.-smoothstep(2.12,2.52,p.y-.91*p.z));
        lit+=vec3(1.,.72,.35)*sun*(.14+max(0.,dot(N,vec3(.39,.61,.68))));
        vec3 tint=texture2D(surface,grain).rgb*albedo;
        gl_FragColor=vec4(lit*tint,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
}

// Keep the original chunky arch and brass trim around a clear opening.
// Build the spandrels down to the curve so no light leaks above the arch.
function entrance(g,x,wall,trim) {
  const frame=group(g,x,0,0);
  const arc=(i,z)=>[.89*Math.cos(i*PI/12),1.81+.57*Math.sin(i*PI/12),z];
  for(let i=0;i<12;i++) {
    for(const z of [0,-.2]) {
      const a=arc(i,z), b=arc(i+1,z);
      panel(frame,wall,[a,b,[b[0],2.42,z],[a[0],2.42,z]]);
    }
    beam(frame,oak,arc(i,-.06),arc(i+1,-.06),.19,.53);
    for(const z of [-.333,.212]) beam(frame,i===5||i===6?brass:trim,arc(i,z),arc(i+1,z),.135,.038);
  }
  for(const s of [-1,1]) {
    timber(frame,oak,s*.89,.92,-.06,.19,1.88,.53);
    for(const z of [-.333,.212]) timber(frame,trim,s*.89,.927,z,.14,1.85,.04);
    for(const h of [.14,1.81]) {
      timber(frame,copper,s*.89,h,-.06,.224,.24,.585);
      box(frame,honey,s*.89,h+.08,-.06,.23,.04,.605);
    }
  }
  timber(frame,copper,0,.013,0,1.78,.056,.57);
  for(const z of [-.18,.18]) box(frame,brass,0,.044,z,1.67,.012,.036);
}

function roomShell(g,{w,d,h,door,wall,trim}) {
  const r=w/2;
  for(const s of [-1,1]) box(g,wall,s*(r-.1),h/2,-d/2,.2,h,d);
  box(g,wall,0,h/2,.1-d,w-.395,h,.2);
  for(const [a,b] of [[.2-r,door-.89],[door+.89,r-.2]]) {
    if(b>a) box(g,wall,(a+b)/2,h/2,-.1,b-a+.002,h,.2);
  }
  box(g,wall,door,(h+2.42)/2,-.1,1.782,h-2.418,.2);
  box(g,wall,0,h-.065,-d/2,w-.38,.13,d-.38);
  entrance(g,door,wall,trim);
  finish(g);
}

function lining(g,{w,d,h,door,inside},shadows) {
  const r=w/2-.2, H=h-.18;
  // Stagger the floorboard joints and nail down the ends.
  const rand=paintRandom(716);
  const rows=Math.ceil((d-.4)/.31), step=(d-.4)/rows;
  box(g,heart,0,.003,-d/2,2*r,.013,d-.4);
  for(let i=0;i<rows;i++) {
    const z=-.2-(i+.5)*step;
    for(let x=-r;x<r-.01;) {
      const length=Math.min(r-x,1.06+rand()*1.89);
      timber(g,[0xaf623f,0x985139,0xc17b4c,0xa65431][Math.floor(rand()*4)],
        x+length/2,.009,z,length-.008,.021,step-.012);
      if(length>.41) for(const s of [-1,1]) pole(g,heart,x+.063,.02,z+step*s*.29,.013,.013,.004,6);
      x+=length;
    }
  }
  for(const [x,z,width,turn] of [
    [-r,-d/2,d-.4,1],[r,-d/2,d-.4,-1],[0,.2-d,2*r,0],
    [(-r+door-.86)/2,-.2,r+door-.86,2],[(r+door+.86)/2,-.2,r-door-.86,2]
  ]) {
    if(width<.04) continue;
    const wall=group(g,x,0,z);
    wall.rotation.y=turn*PI/2;
    box(wall,inside,0,H/2,.006,width,H,.012);
    for(const [y,c,thick] of [[.124,heart,.21],[.83,oak,.102],[.89,copper,.035],[H-.1,heart,.19]]) {
      timber(wall,c,0,y,.036,width,thick,.09);
    }
    const bays=Math.ceil(width/1.94);
    for(let i=0;i<=bays;i++) timber(wall,oak,(i/bays-.5)*width,H/2,.026,.13,H,.116);
    for(let i=0;i<bays;i++) {
      const u=((i+.5)/bays-.5)*width;
      timber(wall,0x71322c,u,.47,.02,width/bays,.72,.03);
      for(const s of [-1,1]) timber(wall,oak,u+s*.26*width/bays,.45,.048,.045,.72,.042);
    }
  }
  box(g,inside,door,(H+2.43)/2,-.208,1.77,H-2.43,.017);
  timber(g,oak,door,2.49,-.246,1.94,.16,.122);
  for(const s of [-1,1]) {
    const arc=i=>[door+s*.89*Math.cos(i*PI/12),1.81+.57*Math.sin(i*PI/12),-.219];
    for(let i=0;i<6;i++) {
      const a=arc(i), b=arc(i+1);
      panel(g,inside,[a,b,[b[0],2.42,-.219],[a[0],2.42,-.219]]);
    }
  }
  box(g,0x925332,0,H+.024,-d/2,2*r,.06,d-.4);
  const rafters=Math.ceil(d/1.72);
  for(let i=0;i<=rafters;i++) {
    const z=-.24-(d-.48)*i/rafters;
    timber(g,heart,0,H-.087,z,2*r,.19,.175);
    for(const s of [-1,1]) beam(g,oak,[s*(r-.05),H-.61,z],[s*(r-.61),H-.09,z],.129);
  }
  // Soften the contact between the furniture and the floor.
  const map=paintedMap(512,512,(ctx,W,D)=>{
    ctx.scale(W/(2*r),D/(d-.4)); ctx.translate(r,d-.2);
    for(let j=1;j<=16;j++) {
      const b=j*.024;
      ctx.fillStyle=ctx.strokeStyle='#1f081715';
      ctx.lineWidth=b*2;
      ctx.strokeRect(-r,.2-d,2*r,d-.4);
      for(const [x,X,z,Z] of shadows) {
        ctx.beginPath(); ctx.roundRect(x-b,z-b,X-x+b*2,Z-z+b*2,b); ctx.fill();
      }
    }
  });
  const shade=new THREE.Mesh(new THREE.PlaneGeometry(2*r,d-.4),
    new THREE.MeshBasicMaterial({map,transparent:true,depthWrite:false}));
  shade.rotation.x=-PI/2; shade.position.set(0,.025,-d/2);
  g.add(shade);
}

function furnishedRoom(spec) {
  const {x,y,z,w,d,h,door,turn=1,bounds,decorate}=spec;
  const shell=group(scene,x,y,z), room=group(scene,x,y,z);
  shell.rotation.y=room.rotation.y=turn<0?PI:0;
  roomShell(shell,spec);
  const r=w/2-.2;
  const [left,right,back,front]=bounds;
  const rect=(a,b,c,e)=>[x+turn*(turn>0?a:b),x+turn*(turn>0?b:a),z+turn*(turn>0?c:e),z+turn*(turn>0?e:c)];
  const wall=(...local)=>obstacle(...rect(...local),y+h);
  const firstWall=colliders.length;
  wall(left,-r,back,front);
  wall(r,right,back,front);
  wall(-r,r,back,.2-d);
  wall(-r,door-.8,-.2,front);
  wall(door+.8,r,-.2,front);
  // Furniture also blocks feet, but only the shell muffles the street.
  for(const slab of colliders.slice(firstWall))slab.acousticWall=true;
  if(y>0) standOn(...rect(-r,r,.2-d,0),y);
  const shadows=[];
  decorate(room,(...local)=>{
    wall(...local);
    shadows.push(local);
  });
  lining(room,spec,shadows);
  finish(room);
  const painted=roomPaint(room,townPaint.map,spec), wood=roomPaint(room,timberPaint.map,spec);
  room.traverse(part=>{
    if(!part.isMesh) return;
    if(Array.isArray(part.material)) part.material=[painted,wood];
    else if(part.material===townPaint) part.material=painted;
    part.castShadow=false;
  });
  rooms.push({room,x,y,z,turn,door,h,w,d,masonry:spec.masonry});
}

// From behind or beside a building the outer walls hide its contents.
function showRooms() {
  const p=camera.position;
  for(const {room,x,y,z,turn,door,h,w,d} of rooms) {
    const outside=(p.z-z)*turn;
    room.visible=outside<=0
      ? p.y>=y && p.y<y+h && Math.abs(p.x-x)<=w/2 && outside>=-d
      : Math.abs(p.x-x-door*turn)<1.55+outside*3.5 && p.y<y+h+outside;
  }
}

function interiors() {
  // Wall bounds include the projecting sills and corner posts. At the
  // guild the frame faces north, so local left is east in town coordinates.
  furnishedRoom({
    x:5.6,y:0,z:-10,w:7.2,d:5.9,h:3.24,door:-1.87,bounds:[-3.6,3.6,-6.13,.42],
    wall:0xffe2ae,trim:0x9c253f,inside:0xce925f,fill:0x77618a,decorate:taproom,
    lights:[[-2.15,1,-4.24,1.37,0xff932d,2.68,true],[1.56,2,-4.29,1.44,0xffc463,1.56],
      [1.01,1.85,-.54,1.49,0xffcc79,1.49],[-.35,2.45,-2.61,1.28,0xffdc98,1.04]]
  });
  furnishedRoom({
    x:-5.2,y:0,z:-10,w:7,d:5.9,h:3.24,door:1.87,bounds:[-3.68,3.5,-6.13,.42],
    wall:0x54b8aa,trim:0x17616a,inside:0x327282,fill:0x8795ba,decorate:alchemyRoom,
    lights:[[1.25,1.77,-4,1.19,0x52ffce,1.88],[-1.42,1.9,-4.48,1.45,0xbb8dff,1.95],
      [-1.6,1.97,-1.23,1.75,0xffc066,2.03],[2.28,1.59,-2.9,1,0xff658c,1.04]]
  });
  furnishedRoom({
    x:14.2,y:3,z:-18,turn:-1,w:10,d:8,h:4,door:-3.8,masonry:true,bounds:[-5.3,5,-8.42,.4],
    wall:0xffcf85,trim:0x0b646d,inside:0xf0b66e,fill:0x9996a3,decorate:guildOffice,
    lights:[[-3.1,2.3,-4.97,1.9,0xffc177,1.67],[0,2.7,-4.74,1.69,0xffdf8d,1.55],
      [3.1,2,-4.95,1.8,0xffc17b,1.78],[1,2.74,-1.59,2,0xffcd86,1.73]]
  });
  furnishedRoom({
    x:0,y:0,z:-23.085,w:3.83,d:3.83,h:9.06,door:0,masonry:true,bounds:[-2,2,-3.915,.305],
    wall:0xe9a551,trim:0x24656a,inside:0x25546a,fill:0x7780a3,decorate:clockWorkshop,
    lights:[[-.64,1.62,-1.18,1,0xffba57,2.13],[.93,2.36,-1.81,1.25,0xffda73,1.45],
      [-1.19,4.52,-2.26,1.81,0xfe9938,2.4],[.54,7.2,-1.67,1.79,0x72c9ff,2.46]]
  });
}
