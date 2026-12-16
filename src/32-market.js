// Market props face +Z. Their footprints and placement belong to 40-scene.js.
// Alternate striped roofs, front hems and chalkboards round the square.
function marketStall(parent, kind='fruit') {
  const [stock, colour, stripes, hemStyle, title, offer, terms] = {
    fruit:   [fruitStall,  0xe13738, 9, 'round', 'APPLES', '2d each', '3 for 7d'],
    baker:   [breadStall,  0xd35423, 7, 'point', 'BREAD', 'Yesterday’s', 'baked today'],
    fish:    [fishStall,   0x1675ae, 9, 'round', 'FISH', 'Fresh this', 'very week'],
    flowers: [flowerStall, 0xb73987, 7, 'round', 'ROSES', 'Apologies', 'arranged'],
    candles: [waxStall,    0x6543a9, 7, 'point', 'CANDLES', 'Guaranteed', 'until lit'],
    cheese:  [cheeseStall, 0x148b7b, 9, 'point', 'CHEESE', 'Please stop', 'feeding it'],
  }[kind];
  const original = kind === 'fruit';
  const oak = 0x84432a, edge = 0xd98943, dark = 0x50283a, rope = 0xe9b567;
  for (const side of [-1, 1]) {
    const x = side * 1.53;
    for (const [z, height] of [[-0.58, 3.08], [0.61, 2.46]]) {
      const facets = original ? 10 : 6;
      pole(parent, oak, x, height/2, z, .065, .087, height, facets);
      pole(parent, dark, x, .14, z, .103, .11, .26, facets);
      pole(parent, edge, x, .28, z, .107, .107, .045, facets);
      if (original) {
        for (let i = 0; i < 3; i++)
          pole(parent, rope, x, height - .14 - i*.037, z, .082, .082, .032);
      } else pole(parent, rope, x, height-.17, z, .082, .082, .104, facets);
      beam(parent, oak, [x, height-.62, z], [x-.47*side, height-.08, z], .076);
    }
    beam(parent, oak, [x, 2.28, .61], [x, 2.38, 1.26], .074);
    beam(parent, dark, [x, 1.94, .61], [x, 2.34, 1.09], .063);
    beam(parent, oak, [x, 1.85, .61], [x, 2.55, -.58], .069);
    timber(parent,oak, x, .73, 0, .13, .14, 1.57);
  }
  timber(parent,oak, 0, 3.04, -.58, 3.37, .1, .105);
  timber(parent,oak, 0, 2.41, .61, 3.3, .11, .095);

  // The fabric is stretched over two spars. The front lip kicks back up
  // before curling into scallops, each with a separate strip of gold binding.
  const profile = [[-.82, 2.9], [-.65, 3.07], [-.56, 3.12], [-.44, 3.07],
    [-.18, 2.84], [.22, 2.6], [.61, 2.48], [.94, 2.425], [1.18, 2.435], [1.28, 2.45]];
  const span = 3.4 / stripes;
  for (let stripe = 0; stripe < stripes; stripe++) {
    const cloth = stripe % 2 ? 0xffe6ad : colour;
    function stitch(t, row) {
      const [z, y] = profile[row], fold = 1 - Math.abs(2*t-1);
      return [-1.7 + span*(stripe+t), y + fold*.024, z + fold*.013];
    }
    const last = profile.length-1;
    for (let j = 0; j < last; j++) {
      for (const a of [0, .5])
        panel(parent, cloth, [stitch(a,j), stitch(a+.5,j), stitch(a+.5,j+1), stitch(a,j+1)]);
    }
    function hem(t, offset) {
      const [x,y,z] = stitch(t,last);
      const drop = hemStyle === 'point' ? .235*(1-Math.abs(2*t-1)) : .175*Math.sqrt(4*t*(1-t));
      return [x, y-.145-drop + offset, z+.032];
    }
    const segments = hemStyle === 'point' ? 2 : original ? 8 : 4;
    for (let i = 0; i < segments; i++) {
      const a = i/segments, b = (i+1)/segments;
      panel(parent, cloth, [stitch(a,last), stitch(b,last), hem(b,.019), hem(a,.019)]);
      panel(parent, 0xffbc41, [hem(a,.019), hem(b,.019), hem(b,0), hem(a,0)]);
    }
  }

  // Counter, with a second tier at the back and a board bracing the planks.
  box(parent, dark, 0, .42, 0, 2.98, .73, 1.33);
  for (const side of [-1,1]) {
    const n = original ? 7 : 4, spacing = 2.88/(2*n+1);
    for (let i = -n; i <= n; i++)
      box(parent, [oak, 0xa6552d, 0x944325][(i+8)%3], i*spacing, .42, side*.68, spacing-.007, .67, .043);
    for (const y of [.11,.72]) box(parent, dark, 0, y, side*.713, 3.04, .117, .064);
    for (let i = 0; i < 4; i++) timber(parent,oak, side*1.5, .15+i*.155, 0, .07, .148, 1.31);
    beam(parent, oak, [-1.45,.12,side*.748], [1.45,.71,side*.748], .073, .045);
  }
  box(parent, edge, 0, .81, 0, 3.3, .084, 1.6);
  timber(parent,oak, 0, .98, -.4, 2.91, .27, .61);
  stock(parent, oak, dark, rope);

  const board = group(parent, 1.075, 1.84, .71);
  board.rotation.z = -.072;
  box(board, edge, 0,0,0, .985,.657,.06);
  box(board, 0x163133, 0,0,.033, .907,.578,.014);
  for (const x of [-.32,.32]) beam(board, rope, [x,.315,0], [x,.62,-.09], .021);
  label(board, title, 0,.165,.044, original ? .661 : .81,.127, 0xffe06f);
  label(board, offer, 0,-.015,.044, original ? .567 : .80,.131, 0xfff6df);
  label(board, terms, 0,-.18,.044, original ? .541 : .80,.136, 0xfff6df);
}

function fruitStall(parent, oak, dark, rope) {
  const apples = [0xe61d2d,0xc11432,0xfb4429], pears = [0xb2cf36,0x89b324,0xd4e548];
  const oranges = [0xff7520,0xff9832,0xf75a10];
  function crate(x, z, fruit, high) {
    timber(parent,oak, x, high ? 1.15 : .93, z-.247, .842, high ? .115 : .164, .095);
    const tray = group(parent, x, high ? 1.17 : .94, z);
    tray.rotation.x = high ? .16 : .25;
    box(tray, dark, 0, .043, 0, .91, .095, .65);
    for (const side of [-1,1]) {
      box(tray, 0xaa5b2b, side*.431, .115, 0, .047, .23, .643);
      for (const y of [.056,.172]) box(tray, 0xc97838, 0, y, side*.308, .91, .094, .039);
      box(tray, 0xf3ae5a, 0, .219, side*.308, .91, .013, .04);
      for (const end of [-1,1]) timber(tray,oak, side*.397, .13, end*.31, .067, .263, .068);
    }
    // Offset alternate layers so the apples sit in the gaps below.
    for (let layer = 0; layer < 2; layer++) {
      for (let i = 0; i < 4-layer; i++) for (let j = 0; j < 3-layer; j++) {
        const a = (i-(3-layer)/2)*.201, b = (j-(2-layer)/2)*.184;
        const y = .19 + layer*.142 + .011*Math.sin(5*i+2*j+x);
        ball(tray, fruit[(i+2*j+layer)%3], a,y,b,.102,.107,.099);
        if (!layer || fruit === oranges) continue;
        beam(tray, dark, [a,y+.09,b], [a+.014,y+.148,b], .013);
        panel(tray, 0x447831, [[a,y+.125,b],[a-.054,y+.171,b-.021],
          [a-.11,y+.152,b],[a-.057,y+.135,b+.021]]);
      }
    }
  }
  crate(-.94, .416, pears, false);
  crate(0, .416, apples, false);
  crate(.94, .416, oranges, false);
  crate(-.67, -.373, apples, true);
  crate(.35, -.373, pears, true);

  // Garlands of red and green peppers tied to the front rail.
  for (let bunch = 0; bunch < 3; bunch++) {
    const x = -1.21 + bunch*.233, y = 2.22 - .093*bunch;
    box(parent, rope, x, (y+2.42)/2, .62, .017, 2.42-y, .017);
    for (let i = 0; i < 9; i++) {
      const t = i*2.4;
      const pepper = group(parent, x, y-.038*i, .62);
      pepper.rotation.y = t;
      pepper.rotation.x = -.52;
      pole(pepper, [0xcb1b2c, 0x83a522, 0xf56019][bunch], 0,-.076,.042, .046,.004,.163,7);
      pole(pepper, 0x3b621f, 0,.015,.042, .013,.04,.034,6);
    }
  }
}

function breadStall(parent, oak, dark, rope) {
  // A fan of long loaves in a hooped basket. Fade the crust into pale
  // scores where the dough has split open.
  pole(parent, oak, -.99,1.35,-.38, .36,.29,.49,9);
  for (const [y,r] of [[1.21,.32],[1.55,.37]])
    pole(parent, rope, -.99,y,-.38, r,r,.05,9);
  for (let i=-2; i<=2; i++) {
    const loaf = group(parent, -.99+.124*i,1.81+.067*Math.cos(i*3),-.37+.07*Math.sin(i*2));
    loaf.rotation.z = -.16*i;
    ball(loaf, 0xee942e, 0,0,0, .13,.59,.131);
    for (let j=-1; j<=2; j++)
      box(loaf, 0xffdb88, 0,j*.15,.115-.007*j*j, .13,.041,.036).rotation.z = .41;
  }
  box(parent, 0x7d3445, 0,.86,.37, 2.85,.024,.84);
  for (const [n,x,y,z] of [[4,.43,1.27,-.37],[3,.43,1.51,-.37],[6,0,1.03,.37],[4,0,1.27,.35]]) {
    for (let i=0; i<n; i++) {
      const bun = group(parent, x+(i-(n-1)/2)*.465,y,z+.035*Math.cos(i*8));
      bun.rotation.y = Math.sin(i+y)*.45;
      ball(bun, [0xcb6423,0xf0912a,0xe3751e][i%3], 0,0,0, .27,.19,.3);
      for (const side of [-1,1])
        box(bun, 0xffd987, side*.07,.137,.063, .036,.035,.25).rotation.x=.23;
    }
  }
}

function fishStall(parent, oak, dark, rope) {
  function fish(x,y,z,angle,index) {
    const f = group(parent,x,y,z);
    f.rotation.z = angle;
    const scales = [0x4796ad,0xe65a38,0x68babb][index%3];
    ball(f, scales, 0,0,0, .362,.15,.106);
    ball(f, 0xffe6c6, -.045,-.047,.015, .279,.11,.099);
    panel(f, scales, [[.23,0,0],[.462,.155,0],[.431,0,0]]);
    panel(f, scales, [[.23,0,0],[.431,0,0],[.462,-.155,0]]);
    panel(f, scales, [[-.14,.091,0],[.106,.227,0],[.16,.08,0]]);
    panel(f, scales, [[-.071,.016,.119],[.089,-.096,.113],[.059,.024,.108]]);
    ball(f, 0xfffddc, -.173,.036,.08, .062,.062,.047);
    ball(f, 0x241d37, -.19,.043,.117, .03,.032,.019);
  }
  for (let i=0; i<3; i++) {
    const x=-1.24+.438*i, y=1.86-.175*(i%2);
    box(parent, rope, x,(y+2.42)/2,.59, .018,2.42-y,.018);
    fish(x,y,.59, PI/2+.1*Math.cos(i*4),i);
  }
  for (let tier=0; tier<2; tier++) {
    const z=.35-.749*tier, y=.93+.26*tier;
    box(parent,0xbce6ed, 0,y,z, 2.77,.16,.68);
    for (const side of [-1,1]) box(parent,oak, 0,y,z+.33*side, 2.86,.148,.038);
    for (let i=0; i<3; i++) {
      fish((i-1)*.9,y+.2,z-.09,.06,i+tier);
      fish((i-1)*.9-.04,y+.184,z+.16,-.115,i+tier+1);
    }
  }
}

function flowerStall(parent, oak, dark, rope) {
  function bouquet(x,y,z,k) {
    pole(parent, k%2 ? 0xb94f2f : 0x32749b, x,y+.15,z, .22,.138,.3,7);
    pole(parent, rope, x,y+.28,z, .231,.23,.043,7);
    ball(parent, 0x39712c, x,y+.41,z, .345,.27,.325);
    for (let j=0; j<11; j++) {
      const t=j*2.4, dx=Math.sin(t), dz=Math.cos(t);
      panel(parent, j%2 ? 0x529136 : 0x98b533, [[x,y+.32,z],
        [x+.26*dx-.09*dz,y+.52,z+.26*dz+.09*dx],
        [x+.396*dx,y+.47+.24*Math.cos(3*t),z+.396*dz],
        [x+.26*dx+.09*dz,y+.52,z+.26*dz-.09*dx]]);
    }
    for (let j=-1; j<=1; j++) {
      const head = group(parent,x+j*.19,y+.765-.17*Math.abs(j),z+.238-.153*Math.cos(j));
      head.rotation.set(-.52, .6*j, k+.34*j);
      for (let i=0; i<7; i++) {
        const petal = group(head);
        petal.rotation.z = i*TAU/7;
        panel(petal, [0xfc4761,0xffefd7,0xf9aa0a,0xdd70ff][k%4],
          [[0,0,0],[-.056,.095,.043],[0,.149,.062],[.056,.095,.043]]);
      }
      ball(head, 0x823822, 0,0,.03, .065,.063,.051);
    }
  }
  for (let i=0; i<4; i++) bouquet((i-1.5)*.705,.85,.348,i);
  for (let i=-1; i<=1; i++) bouquet(.77*i,1.115,-.417,2-i);
}

function waxStall(parent, oak, dark, rope) {
  // A single crooked candle burns among the bundles of new stock.
  function candle(x,y,z,h,colour,burning) {
    pole(parent,colour, x,y+h/2,z, .094,.105,h,7);
    box(parent,dark, x,y+h+.031,z, .017,.074,.017);
    ball(parent,0xffebb2, x+.024,y+h-.066,z+.088, .027,.095,.021);
    if (burning) {
      ball(parent,0xff9b13, x,y+h+.15,z, .071,.15,.063).rotation.z = -.26;
      ball(parent,0xffffa4, x,y+h+.107,z+.042, .046,.086,.036);
    }
  }
  for (let i=-2; i<=2; i++) {
    const colour = [0xdd4255,0xfaba3a,0xffdfa7,0x53bfb2,0xbc75df][i+2];
    for (let j=-1; j<=1; j++)
      candle(.555*i+.195*j,.854,.348-.169*Math.abs(j),.346+.096*Math.cos(i*2+j),colour);
    pole(parent,rope, .555*i,1.015,.227, .304,.304,.049,8);
  }
  for (let i=-2; i<=2; i++) {
    const x=i*.523;
    pole(parent,0xbd6121, x,1.189,-.391, .13,.195,.15,8);
    candle(x,1.264,-.391,.455+.257*Math.cos(i*1.6),0xffbd53,i===0);
  }
}

function cheeseStall(parent, oak, dark, rope) {
  // Red wax rounds flank a wedge of the house special.
  for (const [x,y,z,n] of [[-1,1.115,-.39,4],[-.29,1.115,-.39,2],[.44,1.115,-.39,3],
      [1.12,1.115,-.39,2],[-1,.854,.352,2],[1,.854,.352,2]]) {
    for (let i=0; i<n; i++) {
      const dx=x+.047*Math.sin(i*4+x);
      pole(parent, i%2 ? 0xf5a920 : 0xd8392d, dx,y+.109+i*.22,z, .325,.329,.218,10);
      if (i===n-1) pole(parent,0xffdc92, dx,y+.22+i*.22,z, .213,.213,.008,8);
    }
  }
  const cheese=group(parent,0,.854,.31);
  const cut = [[-.587,0,.368],[.584,0,.368],[.241,0,-.339]];
  const top = cut.map(([x,y,z])=>[x,.56,z]);
  panel(cheese, 0xffe583, top);
  for (let i=0; i<3; i++) {
    const j=(i+1)%3;
    panel(cheese,i===1 ? 0xd47e17 : 0xffcb43,[cut[i],cut[j],top[j],top[i]]);
  }
  for (let i=-3; i<=3; i++) {
    const r=.084+.029*Math.sin(5*i);
    pole(cheese,0xc5781c, i*.145,.29+.115*Math.cos(3*i),.369, r,r,.009,7).rotation.x=PI/2;
  }
}

function flowerCart(parent) {
  const dark = 0x643020, oak = 0xa95827, rim = 0xe38b36;
  const bed = group(parent, .156, 0, 0);
  box(bed, dark, 0,.398,0, 1.38,.096,.76);
  for (const s of [-1,1]) {
    for (let i = 0; i < 3; i++) {
      box(bed, i === 1 ? 0xb66534 : oak, 0,.45+.117*i,s*.367, 1.395,.11,.053);
      timber(bed,oak, s*.664,.45+.117*i,0, .064,.11,.683);
    }
    box(bed, rim, 0,.745,s*.367, 1.4,.039,.061);
    beam(bed, oak, [-.598,.016,s*.278], [-.565,.401,s*.278], .087);
    beam(bed, oak, [-1.008,.592,s*.275], [-.43,.418,s*.275], .091);
    ball(bed, rim, -1.003,.586,s*.275, .07,.073,.071);
    // Solid plank wheels with battens and a brass axle pin.
    const wheel = group(bed,.195,.309,s*.451);
    wheel.rotation.x = s*PI/2;
    pole(wheel, dark, 0,0,0, .31,.31,.115,16);
    pole(wheel, rim, 0,.052,0, .283,.285,.04,16);
    for (const x of [-.16,0,.16]) timber(wheel,oak, x,.074,0, .012,.008,x ? .453 : .56);
    for (const z of [-.128,.128]) timber(wheel,oak, 0,.094,z, .461,.042,.058);
    pole(wheel, dark, 0,.093,0, .082,.083,.061);
    pole(wheel, 0xffbf4f, 0,.14,0, .043,.061,.049,8);
    wheel.rotation.y = s*.34;

    // The shallow wooden hood turns up at both eaves.
    beam(bed, dark, [s*.627,.591,0], [s*.596,1.68,0], .085);
    beam(bed, oak, [s*.596,1.48,0], [s*.256,1.75,0], .068);
    const curve = [[0,1.786],[.124,1.745],[.235,1.629],[.364,1.523],[.475,1.49],[.562,1.505]];
    for (let i = 1; i < curve.length; i++) {
      const [z0,h0] = curve[i-1], [z1,h1] = curve[i];
      const plank = box(bed, i%2 ? 0xd6742e : 0xec8d32, 0,(h0+h1)/2,s*(z0+z1)/2,
        1.456,.047,Math.hypot(z1-z0,h1-h0)+.009);
      plank.rotation.x = s*Math.atan2(h0-h1,z1-z0);
      for (const x of [-.69,.69]) beam(bed, dark, [x,h0,s*z0], [x,h1,s*z1], .089);
    }
  }
  box(bed, dark, 0,1.73,0, 1.357,.099,.098);

  // Leaves and five-petalled flowers fan out from bushes on either side.
  // Vary the angles deterministically to keep each visit the same.
  const greens = [0x498626,0x739721,0x9aba28,0x47701e];
  const blooms = [0xff599e,0xffbe20,0xfff6cc,0xce72fa,0xed3666];
  for (const face of [-1,1]) for (let k = -2; k <= 2; k++) {
    const bush = group(bed, k*.254,.916+.094*Math.cos(k*3+face),face*.203);
    if (face < 0) bush.rotation.y = PI;
    ball(bush, 0x386c26, 0,0,0, .243,.314,.218);
    for (let i = 0; i < 38; i++) {
      const t = i*2.4 + k;
      const x = Math.sin(t)*.175, y = Math.cos(t)*.25, z = .15+.066*Math.sin(i*1.3);
      const reach = 1.3 + .3*Math.sin(i*1.75);
      panel(bush, greens[i%4], [[x*.6,y*.72,z-.09],[x-y*.236,y+x*.34,z],
        [x*reach,y*reach-.061,z+.072],[x+y*.236,y-x*.34,z]]);
    }
    for (let i = 0; i < 4; i++) {
      const t = i*1.65 + k*.93;
      const flower = group(bush, .103*Math.sin(t),.215*Math.cos(t),.251+.03*Math.sin(i*1.7));
      flower.rotation.set(-.3-.46*Math.cos(t), .71*Math.sin(t), t);
      const colour = blooms[(i+k+2)%5];
      for (let j = 0; j < 5; j++) {
        const petal = group(flower);
        petal.rotation.z = j*TAU/5;
        panel(petal, colour, [[0,0,0],[-.029,.041,.018],[-.019,.067,.029],
          [.017,.071,.032],[.029,.041,.018]]);
      }
      pole(flower, 0xffad17, 0,0,.018, .014,.025,.026,7).rotation.x = PI/2;
    }
  }
}
