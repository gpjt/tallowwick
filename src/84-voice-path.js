// Only the listening page changes. Core still sends the same nearby
// voices, owns the distance curve and smooths changes as people move.
const timberVoice = { gain: .35, lowpassHz: 1500 };
const stoneVoice = { gain: .20, lowpassHz: 900 };
const severalWalls = { gain: .06, lowpassHz: 500 };
// Keep the listening trial's head height at both ends. Using the local
// camera height for both people would give different paths in reverse.
const voiceHeight = 1.68;

// Clip a head-height segment to each room. Its entry and exit can both
// matter, even when both people are outside. Parameter t runs from 0 to 1.
function voiceRay(x, y, z, dx, dy, dz) {
  const eps = 1e-8;
  let first = -1, wall = null;
  for (const r of rooms) {
    // Work in the room's axes. The guild faces the other way.
    const u = (x-r.x)*r.turn, s = (z-r.z)*r.turn;
    const du = dx*r.turn, ds = dz*r.turn, half = r.w/2, top = r.y+r.h;
    let enter = 0, exit = 1;
    if (du) {
      enter = Math.max(enter, ((du>0 ? -half : half)-u)/du);
      exit = Math.min(exit, ((du>0 ? half : -half)-u)/du);
    } else if (Math.abs(u) >= half) continue;
    if (ds) {
      enter = Math.max(enter, ((ds>0 ? -r.d : 0)-s)/ds);
      exit = Math.min(exit, ((ds>0 ? 0 : -r.d)-s)/ds);
    } else if (s <= -r.d || s >= 0) continue;
    // Include the solid foundation below the raised guild office.
    if (dy) {
      enter = Math.max(enter, ((dy>0 ? 0 : top)-y)/dy);
      exit = Math.min(exit, ((dy>0 ? top : 0)-y)/dy);
    } else if (y <= 0 || y >= top) continue;
    if (exit-enter <= eps) continue; // miss or tangent

    for (let i=0; i<2; i++) {
      const t = i ? exit : enter;
      if (t <= eps || t >= 1-eps || Math.abs(t-first) <= eps) continue;
      const height = y+t*dy-r.y;
      // The base and office floor together count as one thickness.
      if (i && height <= 0 && y+enter*dy <= r.y) continue;
      if (Math.abs(s+t*ds) < eps && Math.abs(u+t*du-r.door) < .8 &&
          height > 0 && height < 2.43) continue;
      if (wall) return severalWalls;
      wall = r.masonry ? stoneVoice : timberVoice;
      first = t; // don't count a shared face twice
    }
  }
  if (dy) for (const deck of timberDecks) {
    const t = (deck.y-y)/dy;
    if (t <= eps || t >= 1-eps || Math.abs(t-first) <= eps) continue;
    const X = x+t*dx, Z = z+t*dz;
    if (X <= deck.x0 || X >= deck.x1 || Z <= deck.z0 || Z >= deck.z1) continue;
    if (wall) return severalWalls;
    wall = timberVoice;
    first = t;
  }
  return wall;
}

function voiceBetween({me, them}) {
  const x = me[0], y = me[1]+voiceHeight, z = me[2];
  const dx = them[0]-x, dy = them[1]-me[1], dz = them[2]-z;
  // Two parallel paths 20 cm either side soften the transition at a jamb.
  // Offset both ends equally so swapping the visitors gives the same answer.
  const length = Math.hypot(dx,dz);
  const ox = length ? .2*dz/length : .2, oz = length ? -.2*dx/length : 0;
  const centre = voiceRay(x,y,z,dx,dy,dz);
  const a = voiceRay(x+ox,y,z+oz,dx,dy,dz);
  const b = voiceRay(x-ox,y,z-oz,dx,dy,dz);
  if (a === centre && b === centre) return centre; // null for a clear path
  // Double weight for the centre. Blend frequencies by ratio, using
  // 20 kHz for a clear path only when mixing it with a muffled one.
  return {
    gain: ((a?.gain ?? 1) + 2*(centre?.gain ?? 1) + (b?.gain ?? 1))/4,
    lowpassHz: Math.sqrt((centre?.lowpassHz ?? 20000) *
      Math.sqrt((a?.lowpassHz ?? 20000)*(b?.lowpassHz ?? 20000))),
  };
}
