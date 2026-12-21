// The Municipal Clock. Local +Z faces the market. The little brass dial
// keeps its own time and apparently has nothing to do with the big one.
function clockTower(parent) {
  const wood = 0x632e25, bark = 0x45212a, oak = 0xa55429;
  const gold = 0xffc247, brass = 0xce7427, lemon = 0xffea88;
  const ink = 0x123348, blue = 0x20607a, scarlet = 0xd33837;
  const { sin, cos } = Math;

  function turn(part, axis, speed) {
    if (REDUCED) return;
    part.userData.moving = true;
    const initial = part.rotation[axis];
    animated.push(() => {
      const t=incidentTime();
      const wind=6*ease(t,0,4)+18*ease(t,11,CRASH)-24*ease(t,CRASH,17);
      part.rotation[axis] = initial + (townTime()+wind)*speed % TAU;
    });
  }

  // The face is in the XY plane. All the rings and spindles step
  // forwards along Z, so the hands stand clear even seen from below.
  function disc(parent, color, radius, z, depth, sides = 40) {
    pole(parent, color, 0, 0, z, radius, radius, depth, sides).rotation.x = PI / 2;
  }
  function spoke(parent, color, a, r, z, width, length, depth) {
    box(parent, color, r * sin(a), r * cos(a), z, width, length, depth).rotation.z = -a;
  }
  function dial(face, ornate, secondary=false) {
    disc(face, bark, 2.03, 0, 0.3);
    disc(face, brass, 1.97, 0.13, 0.22);
    disc(face, gold, 1.89, 0.235, 0.075);
    disc(face, ink, 1.78, 0.257, 0.08);
    disc(face, brass, 1.28, 0.3, 0.035);
    disc(face, blue, 1.22, 0.325, 0.03);

    for (let i = 0; i < 12; i++) {
      const a = i * TAU / 12;
      const cardinal = i % 3 === 0;
      spoke(face, cardinal ? lemon : gold, a, 1.52, 0.325, cardinal ? 0.2 : 0.12, cardinal ? 0.4 : 0.25, 0.07);
      if (ornate) {
        const tip = [sin(a) * 1.1, cos(a) * 1.1, 0.35];
        for (const s of [-1, 1]) {
          panel(face, s > 0 ? 0xde8f32 : 0xf6b33d, [[0, 0, 0.35], tip,
            [sin(a + s * 0.25) * 0.41, cos(a + s * 0.25) * 0.41, 0.35]]);
          spoke(face, 0x74beb6, a + s * 0.175, 1.6, 0.32, 0.048, 0.11, 0.05);
        }
      }
    }
    disc(face, gold, 0.48, 0.36, 0.06, 24);

    function hand(length, z) {
      const shaft = group(face, 0, 0, z);
      timber(shaft,bark, 0, length * 0.39, 0, 0.19, length + 0.46, 0.09);
      box(shaft, lemon, 0, length * 0.39, 0.05, 0.11, length + 0.39, 0.05);
      box(shaft, lemon, 0, length, 0.055, 0.235, 0.235, 0.065).rotation.z = PI / 4;
      return shaft;
    }
    const short=hand(0.93, 0.47);
    const long=hand(1.4, 0.64);
    if(ornate) {
      short.name='Municipal hour hand';
      long.name='Municipal minute hand';
    }
    short.userData.moving=long.userData.moving=true;
    function setHands() {
      // The four large faces keep UTC. The little one insists on 4:52.
      const seconds=townTime(), hours=seconds/CLOCK_PERIOD;
      long.rotation.z=-TAU*(secondary ? 52/60 : hours%1);
      short.rotation.z=-TAU*(secondary ? 4/12 : (hours%12)/12);
      const t=seconds%CLOCK_PERIOD;
      if(REDUCED || !(ornate || secondary) || t>IMPACT+2)return;
      const bump=CLOCK_BLOWS.reduce((sum,cue)=>sum+recoil(t-cue),0);
      const panic=ease(t,ornate?12.4:10.8,CRASH);
      const shake=recoil(t-CRASH,28)+recoil(t-IMPACT,21);
      long.rotation.z+=(ornate?-2:5)*TAU*panic+.42*shake-.17*bump;
      short.rotation.z+=(ornate?1:-2)*TAU*panic-.29*shake+.09*bump;
    }
    animated.push(setHands);
    disc(face, brass, 0.245, 0.76, 0.15, 16);
    disc(face, scarlet, 0.17, 0.84, 0.09, 12);
  }

  function cog(face, x, y, teeth, speed) {
    const wheel = group(face, x, y, 0.48);
    const r = teeth * 0.042;
    disc(wheel, brass, r, 0, 0.1, teeth * 2);
    disc(wheel, ink, r * 0.78, 0.055, 0.03, teeth * 2);
    for (let i = 0; i < teeth; i++) {
      const a = TAU * i / teeth;
      spoke(wheel, gold, a, r, 0, 0.11, 0.16, 0.12);
      if (i % 2 === 0) spoke(wheel, brass, a, 0.44 * r, 0.08, 0.08, r * 0.85, 0.06);
    }
    disc(wheel, gold, 0.11, 0.11, 0.14, 8);
    turn(wheel, 'z', speed);
  }

  // Projecting clock chamber with a narrower timber shaft beneath.
  box(parent, 0xe9a551, 0, 8.12, 0, 3.64, 2.24, 3.64);
  box(parent, 0xffc874, 0, 11.46, 0, 4.44, 4.56, 4.44);
  for (const [height, width, depth, color] of [
    [4.1, 3.94, 0.3, wood], [7.6, 4, 0.25, wood], [8.98, 4.72, 0.3, bark],
    [9.18, 4.95, 0.18, oak], [9.37, 4.76, 0.24, wood], [13.52, 4.94, 0.35, wood],
    [13.73, 5.36, 0.15, brass],
  ]) {
    if(height>7) box(parent,color,0,height,0,width,depth,width);
    else for(const s of [-1,1]) {
      box(parent,color,0,height,s*(width/2-.095),width,depth,.19);
      box(parent,color,s*(width/2-.095),height,0,.19,depth,width-.38);
    }
  }

  for (let side = 0; side < 4; side++) {
    const wall = group(parent);
    wall.rotation.y = side * PI / 2;
    timber(wall,wood, 1.78, 4.51, 1.78, 0.32, 9.02, 0.32);
    timber(wall,wood, 2.2, 11.42, 2.2, 0.33, 4.3, 0.33);
    for (const s of [-1, 1]) {
      beam(wall, wood, [1.73 * s, 4.22, 1.83], [0, 7.59, 1.83], 0.18);
      beam(wall, wood, [1.74 * s, 7.68, 1.74], [2.28 * s, 8.92, 2.28], 0.32);
      for (const x of [0.6, 1.42]) {
        beam(wall, wood, [s * x, 7.77, 1.81], [s * x, 8.98, 2.29], 0.23);
        timber(wall,oak, s * x, 8.78, 2.2, 0.3, 0.31, 0.37);
      }
      beam(wall, oak, [s * 2.18, 12.38, 2.22], [s * 1.04, 13.5, 2.22], 0.23);
      box(wall, gold, s * 2.21, 12.88, 2.24, 0.19, 0.19, 0.29).rotation.z = PI / 4;
    }
    const face = group(wall, 0, 11.49, 2.27);
    dial(face, !side);
    if (!side) {
      cog(face, -1.73, -1.57, 14, -0.36);
      cog(face, -0.88, -1.94, 8, 0.63);
      const late = group(face, 1.72, -1.55, 0.41);
      late.scale.setScalar(0.39);
      dial(late, false, true);
    }
  }
  if(!REDUCED) clockParade(parent);

  // Eight flared courses, pinched and pulled to one side near the top.
  // Lift the four corners above the heavy eaves.
  const tiles = [0x17616e, 0x227e86, 0x228789, 0x247181, 0x399592, 0x236478];
  const radii = [3.05, 2.23, 1.69, 1.26, 0.93, 0.67, 0.47, 0.32, 0.14];
  for (let side = 0; side < 4; side++) {
    const a = side * PI / 2;
    function edge(row, u, lip = 0, drop = lip) {
      const t = row / 8;
      const r = radii[row] + lip;
      return [r * (u * cos(a) + sin(a)) - 0.54 * t * t,
        13.79 + row * 0.39 + 0.46 * u * u * (1 - t) - drop,
        r * (cos(a) - u * sin(a))];
    }
    for (let row = 0; row < 8; row++) {
      const n = 16 - row * 2;
      for (let i = 0; i < n; i++) {
        const u = 2 * i / n - 1, v = 2 * (i + 1) / n - 1;
        const left = edge(row, u, 0.07), right = edge(row, v, 0.07);
        panel(parent, tiles[(5 * i + 3 * row + side) % tiles.length],
          [left, right, edge(row + 1, v), edge(row + 1, u)]);
        panel(parent, row ? 0x174555 : wood, [left, right, edge(row, v, -0.12, 0.1), edge(row, u, -0.12, 0.1)]);
        if (!row) {
          beam(parent, oak, left, right, 0.15);
          panel(parent, bark, [left, right, [0, 13.45, 0]]);
        }
      }
      beam(parent, 0x115067, edge(row, 1, 0.07), edge(row + 1, 1), 0.135);
    }
    const [x, y, z] = edge(0, 1, 0.07);
    ball(parent, gold, x, y + 0.09, z, 0.15, 0.21, 0.15);
  }

  // A miniature night sky turning on its spindle, inside a golden hoop.
  const top = group(parent, -0.54, 17.57, 0);
  pole(top, brass, 0, -0.53, 0, 0.08, 0.23, 0.43);
  pole(top, gold, 0, 0, 0, 0.045, 0.045, 1.6);
  const vane = group(top, 0, 0.81, 0);
  ball(vane, gold, 0, 0, 0, 0.14, 0.18, 0.14);
  box(vane, brass, 0, 0, 0, 1.95, 0.085, 0.085);
  panel(vane, gold, [[-1.42, 0, 0], [-0.88, 0.23, 0], [-0.88, -0.23, 0]]);
  for (const s of [-1, 1]) {
    panel(vane, scarlet, [[0.52, 0, 0], [0.86, s * 0.22, 0], [1.32, s * 0.28, 0], [1, 0, 0]]);
  }
  if (!REDUCED) {
    vane.userData.moving = true;
    animated.push((t) => vane.rotation.y = 0.36 * sin(t * 0.84) + 0.2 * cos(t * 1.27));
  }
  const globe = group(top);
  ball(globe, blue, 0, 0, 0, 0.4, 0.4, 0.4);
  for (let i = 0; i < 16; i++) {
    const a = TAU * i / 16;
    spoke(top, gold, a, 0.57, 0, 0.23, 0.077, 0.068);
    const band = box(globe, lemon, 0.415 * sin(a), 0, 0.415 * cos(a), 0.17, 0.065, 0.05);
    band.rotation.y = a;
    if (i % 4 === 0) ball(globe, gold, 0.41 * sin(a), 0.14, 0.41 * cos(a), 0.08, 0.08, 0.08);
  }
  globe.rotation.z = 0.48;
  globe.rotation.order = 'ZXY';
  turn(globe, 'y', 0.7);
}
