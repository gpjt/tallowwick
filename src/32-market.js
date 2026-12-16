// Market props face +Z. Their footprints and placement belong to 40-scene.js.
// Both are built from the same few tones of worn oak with bright cut edges.
function marketStall(parent) {
  const oak = 0x84432a, edge = 0xd98943, dark = 0x50283a, rope = 0xe9b567;
  for (const side of [-1, 1]) {
    const x = side * 1.53;
    for (const [z, height] of [[-0.58, 3.08], [0.61, 2.46]]) {
      pole(parent, oak, x, height/2, z, .065, .087, height);
      pole(parent, dark, x, .14, z, .103, .11, .26);
      pole(parent, edge, x, .28, z, .107, .107, .045);
      for (let i = 0; i < 3; i++)
        pole(parent, rope, x, height - .14 - i*.037, z, .082, .082, .032);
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
  const span = 3.4 / 9;
  for (let stripe = 0; stripe < 9; stripe++) {
    const cloth = stripe % 2 ? 0xffe6ad : 0xe13738;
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
      return [x, y-.145-.175*Math.sqrt(4*t*(1-t)) + offset, z+.032];
    }
    for (let i = 0; i < 8; i++) {
      const a = i/8, b = (i+1)/8;
      panel(parent, cloth, [stitch(a,last), stitch(b,last), hem(b,.019), hem(a,.019)]);
      panel(parent, 0xffbc41, [hem(a,.019), hem(b,.019), hem(b,0), hem(a,0)]);
    }
  }

  // Counter, with a second tier at the back and a board bracing the planks.
  box(parent, dark, 0, .42, 0, 2.98, .73, 1.33);
  for (const side of [-1,1]) {
    for (let i = -7; i <= 7; i++)
      box(parent, [oak, 0xa6552d, 0x944325][(i+8)%3], i*.192, .42, side*.68, .185, .67, .043);
    for (const y of [.11,.72]) box(parent, dark, 0, y, side*.713, 3.04, .117, .064);
    for (let i = 0; i < 4; i++) timber(parent,oak, side*1.5, .15+i*.155, 0, .07, .148, 1.31);
    beam(parent, oak, [-1.45,.12,side*.748], [1.45,.71,side*.748], .073, .045);
  }
  box(parent, edge, 0, .81, 0, 3.3, .084, 1.6);
  timber(parent,oak, 0, .98, -.4, 2.91, .27, .61);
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
  const board = group(parent, 1.075, 1.84, .71);
  board.rotation.z = -.072;
  box(board, edge, 0,0,0, .985,.657,.06);
  box(board, 0x163133, 0,0,.033, .907,.578,.014);
  for (const x of [-.32,.32]) beam(board, rope, [x,.315,0], [x,.62,-.09], .021);
  label(board, 'APPLES', 0,.165,.044, .661,.127, 0xffe06f);
  label(board, '2d each', 0,-.015,.044, .567,.131, 0xfff6df);
  label(board, '3 for 7d', 0,-.18,.044, .541,.136, 0xfff6df);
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
