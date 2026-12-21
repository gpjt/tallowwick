// The hens forage in separate patches of the square. They are scenery,
// like other visitors they don't block a walk or change the list of floors.
const henPositions=[];
function hens() {
  const feet = 0xff9324, red = 0xf32632;
  const shade = paintedMap(64,64,ctx=>{
    const tint = ctx.createRadialGradient(32,32,1,32,32,32);
    tint.addColorStop(0,'#2d1028aa');
    tint.addColorStop(.5,'#2d102866');
    tint.addColorStop(1,'#2d102800');
    ctx.fillStyle = tint;
    ctx.fillRect(0,0,64,64);
  });
  const shadow = new THREE.MeshBasicMaterial({map:shade,transparent:true,depthWrite:false});

  function hen(x,z,radius,scale,start,delay,plumage,wing,tail) {
    // All parts face +Z. Batch the body, head, wings and feet separately.
    const bird = group(scene);
    henPositions.push(bird.position);
    bird.scale.setScalar(scale);
    function pivot(parent,x,y,z) {
      const joint = group(parent,x,y,z);
      joint.userData.moving = true;
      return joint;
    }
    const contact = new THREE.Mesh(new THREE.PlaneGeometry(.655,.832),shadow);
    contact.rotation.x = -PI/2;
    contact.position.y = .007;
    bird.add(contact);

    const body = pivot(bird,0,.285,0);
    ball(body,plumage,0,0,0,.188,.169,.261).rotation.x = -.14;
    const head = pivot(body,0,0,.116);
    ball(head,plumage,0,.092,.057,.123,.162,.126).rotation.x = .33;
    ball(head,plumage,0,.19,.09,.121,.121,.129);
    for(let i=0;i<3;i++)
      ball(head,red,0,.302-i*.012,.155-i*.073,.034,.079-i*.006,.06).rotation.x = -.33;
    ball(head,0xb61235,0,.084,.185,.032,.064,.039);
    pole(head,0xffb016,0,.162,.238,.003,.055,.107,6).rotation.x = 1.68;
    const legs = [], wings = [];
    for(const s of [-1,1]) {
      ball(head,0xfff8d3,s*.089,.202,.149,.04,.044,.031);
      ball(head,0x23182b,s*.108,.203,.162,.026,.031,.023);
      ball(head,0xffffff,s*.12,.216,.175,.009,.009,.009);
      const joint=pivot(body,s*.15,.108,-.036);
      wings.push(joint);
      ball(joint,wing,0,-.096,0,.073,.121,.202).rotation.x = .22;
      for(let i=0;i<3;i++) {
        ball(joint,plumage,s*.029,-.165+i*.043,-.019-i*.039,.035,.038,.102).rotation.x = .41;
        const plume = ball(body,tail,s*(.021+i*.031),.14-i*.031,-.242,.046,.16,.057);
        plume.rotation.x = -.64-.2*i;
        plume.rotation.z = -.16*s;
      }

      const leg = pivot(bird,s*.072,0,0);
      legs.push(leg);
      ball(leg,plumage,0,.164,0,.062,.083,.061);
      beam(leg,feet,[0,.131,-.029],[0,.016,.003],.031);
      for(const toe of [-1,0,1])
        beam(leg,feet,[0,.015,-.012],[toe*.048,.01,toe ? .057 : .083],.018);
      beam(leg,feet,[0,.014,0],[0,.01,-.049],.017);
    }
    finish(bird);

    // Every fourth of a lap, stop to peck twice. Match foot travel to
    // distance along the arc, keeping each planted foot over the stones.
    const strides = Math.round(Math.abs(radius)*PI/2 / (.264*scale));
    const step = Math.abs(radius)*PI/2 / (strides*2*scale);
    const walkTime = strides * .47;
    function forage() {
      const t=townTime();
      const time = t+delay, period = walkTime+2.18;
      const lap = Math.floor(time/period), phase = time%period;
      const travel = Math.min(1, phase/walkTime);
      // One extra circuit of the bird's own clear patch. At the end
      // both position and stride agree with uninterrupted foraging.
      const age=t%CLOCK_PERIOD-CRASH-.08*delay;
      const flight=ease(age,0,3.8);
      const alarm=ease(age,0,.14)-ease(age,3.42,3.8);
      const hop=.27*Math.max(0,1-((age-.27)/.27)**2);
      const turn = start + (lap%4+travel+4*flight)*PI/2 * Math.sign(radius);
      bird.position.set(x+Math.abs(radius)*Math.sin(turn),0,z+Math.abs(radius)*Math.cos(turn));
      bird.rotation.y = turn + Math.sign(radius)*PI/2;

      const gait = travel*strides+flight*Math.round(2.4*strides), walking = phase < walkTime || alarm>0;
      const bob = walking ? Math.sin(gait*TAU) : 0;
      for(let i=0;i<2;i++) {
        const f = (gait+i*.5+.25)%1;
        const swing = Math.max(0, 2*f-1);
        legs[i].position.z = step*(1+.6*alarm)*(walking ? .5-2*f+2*swing : 0);
        legs[i].position.y = hop+.062*Math.sin(swing*PI);
        wings[i].rotation.z=(2*i-1)*alarm*(1.54+.83*Math.sin(age*31));
      }
      const rest = phase-walkTime;
      const dip = Math.max(0,1-Math.abs(rest-.55)*3,1-Math.abs(rest-1.11)*4);
      const peck = dip*dip*(3-2*dip)*(1-alarm);
      body.position.y = .285+hop+.021*bob*bob-.018*peck;
      body.rotation.set(.22*peck,0,.072*bob);
      head.position.z = .116+.022*bob*bob;
      head.rotation.set(1.08*peck+.055*bob,.29*Math.sin(time*3)*(1-peck),.099*Math.sin(time*4));
    }
    forage();
    if(!REDUCED) animated.push(forage);
  }

  hen(-.54,3.7,1.3,1.08,-.63,.32,0xfff3d9,0xefbc88,0x38354b);
  hen(2.48,1.49,-1.02,.96,.96,2.52,0xe06a27,0xa93825,0x1d4851);
  hen(-1.24,-.57,.82,.86,2.19,1.69,0x435169,0x293449,0x192f3d);
}
