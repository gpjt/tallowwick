// Tallowwick's market quarter. North is -Z. The historical YARD
// measurement locates the Amagasa doorway on the east of the square.
const YARD=10;
const COLOUR={frame:0x502436};

function obstacle(x0,x1,z0,z1,y1=3,y0=-2) {
  colliders.push({x0,x1,z0,z1,y0,y1});
}

function clockWynd() {
  const tower=group(scene,0,1.88,-25);
  clockTower(tower);
  box(tower,0xcb8d5d,0,.06,0,3.83,4.15,3.83);
  for(let i=0;i<4;i++) {
    const wall=group(tower);
    wall.rotation.y=i*PI/2;
    if(!i) door(group(wall,0,-1.88,1.84),0,0x24656a);
    else shutter(group(wall,0,0,1.93),0,-.34,0x24656a);
    casement(wall,0,1.15,1.94,1.16,1.78,oak,0x29656d,true);
    for(const s of [-1,1]) timber(wall,oak,s*1.78,-.46,1.91,.24,2.88,.18);
    timber(wall,oak,0,.89,1.9,4,.19,.3);
  }
  finish(tower);
  obstacle(-2,2,-27,-22.78);

  house(-5.2,-10,0,7,0xffbb4e,straw,3.8,.34,'mildred');
  house(5.6,-10,0,7.2,0xffe2ae,tile,3.45,-.27,'pub');
  obstacle(-8.88,-1.7,-16.13,-9.58);
  obstacle(2,9.2,-16.13,-9.58);
  guildHall();
  obstacle(9.2,19.5,-18.4,-9.58,8);
}

function market() {
  house(10,-3.58,-PI/2,5.36,0xe98954,sea,3,.44);
  house(10,3.05,-PI/2,4.3,0xffdca2,slate,3.58,-.34);
  obstacle(9.64,16.12,-6.45,-.9);
  obstacle(9.64,16.12,.9,5.39);
  const passage=group(scene,15.9,0,0);
  passage.rotation.y=PI/2;
  box(passage,0xb86a4b,0,2.47,-2.79,1.86,5,5.56);
  shutter(passage,0,1.66,0x235562);
  timber(passage,oak,0,3.13,0,1.95,.32,.28);
  finish(passage);
  obstacle(10.4,16.12,-.9,.9);

  for(const [kind,x,z,turn] of [
    ['fruit',6.45,2.54,-1],['fish',7.4,7.3,2],['baker',-7.5,7.8,2],
    ['cheese',-7.25,4,1],['candles',-8.42,-2.68,1],['flowers',-4.9,-3.4,0]
  ]) {
    const stall=group(scene,x,0,z);
    stall.rotation.y=turn*PI/2;
    marketStall(stall,kind);
    finish(stall);
    const a=turn%2?.82:1.7, b=turn%2?1.7:.82;
    obstacle(x-a,x+a,z-b,z+b);
  }
  const cart=group(scene,-3.62,0,10.4);
  cart.rotation.y=.48;
  flowerCart(cart);
  finish(cart);
  obstacle(-4.62,-2.62,9.6,11.17);
  pavement();
  hens();
}

function neighbourhood() {
  // Gabled returns either side of Market Lane and Crooked Lane.
  for(const s of [-1,1]) {
    const east=s===1, x=east?4.95:-4.65;
    house(x,14,-s*PI/2,5.6,east?0xff985b:0x72bfbb,east?tile:straw,3.71,s*.32);
    house(x-s*.56,19.14,-s*PI/2,4.74,east?0xffd981:0xffb981,east?slate:sea,3.06,-s*.44,'window');
    obstacle(east?x-.36:x-6.1,east?x+6.1:x+.36,11,17);
    obstacle(east?x-.92:x-5.57,east?x+5.57:x+.92,16.65,21.68);
  }
  house(-12,-5.38,PI/2,6.6,0xe68c64,slate,3.1,-.38,'window');
  house(-12,6.2,PI/2,6.68,0xf5c969,tile,3.61,.39);
  obstacle(-18.1,-11.65,-8.89,-1.9);
  obstacle(-18.1,-11.65,2.66,9.72);

  // The perimeter winds in and out, hiding the next turn.
  const west=PI/2, east=-west, north=PI;
  for(const plan of [
    [-13.48,-12.52,8.94,5,north,0xf69055,sea,5.63],
    [-21.12,-5.74,6.3,3.85,west,0xfed884,straw,6.53],
    [-30.7,-4.88,9.3,5.8,west,0x78b799,tile,6.84],
    [-30,5.1,8.9,6.67,west,0xe7774d,slate,5.77],
    [-30.2,15.79,9,6.4,west,0xffb650,sea,7.35],
    [-29.78,26.78,10.93,6.65,west,0x76bdba,straw,6.12],
    [-17.2,14.05,10.93,6.3,north,0xffb855,slate,7.59],
    [-14.45,19.61,8.38,4.8,north,0xf58a60,tile,5.93],
    [-21.2,28.85,9.79,7.1,0,0xff8862,tile,6.92],
    [-11.1,29.24,10.5,6.93,0,0xffca70,sea,6.17],
    [-5.58,27.7,4.27,3.5,west,0xffaf68,straw,6.66],
    [6.9,27.65,4.33,4.87,east,0xef8753,slate,7.23],
    [13.58,29,8.21,7.2,0,0x68b4ad,tile,6.44],
    [22.39,28.3,9.28,8.35,0,0xffc66c,straw,5.94],
    [30.07,27.14,10.5,6.1,east,0xf47d50,slate,7.74],
    [30.09,15.65,10.68,6.29,east,0x85beb1,sea,6.78],
    [29.7,5.7,9.27,6.68,east,0xffba70,tile,5.81],
    [30,-5.22,10.69,6.24,east,0xf39471,straw,6.66],
    [16,17.54,10.96,5.89,north,0xe89262,sea,6.64],
    [15.1,10.74,8.13,7.16,west,0xffd079,straw,6.06],
    [19.54,3.81,6.96,6.8,west,0xff947f,slate,7.12],
    [28.58,-14.79,8.08,8.65,east,0xf3be65,slate,7.3],
    [30,-25.03,11.98,5.74,east,0xd46659,tile,8.22],
    [21.64,-30.59,10.93,5.19,0,0xffc470,sea,8.31],
    [8.14,-31.49,14.73,3.44,0,0x89bba0,slate,6.14],
    [-13.33,-25.53,8.67,9.36,0,0xffbd6f,tile,6.32],
    [-24,-29.52,12.41,6.89,0,0x7ab8b6,sea,7.55]
  ]) cottage(...plan);

  for(const args of [[-10.61,-6.5,1.14],[-21.81,6.3,1.26],[-21.74,19.86,1.16],
    [-8,22.94,.83],[10.1,9.1,.98],[23.36,14.29,1.08],[24,-3.27,1.31],
    [12,-28.7,.85],[-10.89,-19.58,.96],[-11,-31.74,.9]]) tree(...args);
}

function buildScene() {
  upperWalks();
  clockWynd();
  dyeYard();
  market();
  neighbourhood();
  ramparts();
  streetNames();
  paving();
  garland([-4.4,6.37,12.53],[5.3,7.22,11.32],1.26,16);
  garland([-12,6.67,4.36],[-1.88,5.33,-9.85],1.16,22);
  garland([2.84,5.53,-10.08],[10,5.1,3.04],1.15,21);
  garland([-4.3,6.12,20.13],[4.5,5.8,18.3],1.35,14);
  garland([-16,5.6,3.5],[-13,4.78,-3],.93,12);
  garland([-27.7,5.5,-4.5],[-23.1,5.99,-5.4],1,8);
  garland([-26.7,6,14],[-22,6.3,11],.87,10);
  lanternString(16,-4,27,-6);
  lanternString(22.8,3,26.5,4);
  lanternString(18,10,27,8);
  lanternString(20.3,17,27,20);
  lanternString(16,19,15,26);
  lanternString(9,20,7,26);
}

function groundAt(x,z,y) {
  return walker.floorAt(x,z,y);
}
