// First walkable district. The lane runs north from the flower cart into
// a square, then narrows between the two shops on the way to the clock.
const YARD=10;
const COLOUR={frame:0x502436};

function obstacle(x0,x1,z0,z1,y1=3) {
  colliders.push({x0,x1,z0,z1,y0:0,y1});
}

function buildScene() {
  standOn(-10,10,-12,14,0);
  house(-5.2,-5,0,7,0xffbb4e,straw,3.8,.34,'mildred');
  house(5.6,-5.6,0,7.2,0xffe2ae,tile,3.45,-.27,'pub');
  obstacle(-10,-1.7,-12,-4.58);
  obstacle(2,10,-12,-5.18);

  const tower=group(scene,.1,1.88,-13.6);
  clockTower(tower);
  box(tower,0xcb8d5d,0,.06,0,6.52,4.15,3.83);
  door(group(tower,0,-1.88,1.84),0,0x24656a);
  casement(tower,0,1.15,1.94,1.16,1.78,oak,0x29656d,true);
  box(tower,oak,0,.89,1.9,5.3,.19,.3);
  for(const s of [-1,1]) box(tower,0xb0755d,3.78*s,2.33,-.74,4,9.23,4.9);
  finish(tower);
  obstacle(-2,2,-12,-11.22);

  house(-8.99,-2.14,PI/2,6.48,0xe68c64,slate,3.1,-.38,'window');
  house(-9,3,PI/2,4.25,0xf5c969,tile,3.61,.39);
  obstacle(-10,-8.65,-5,5);
  house(10,-3.58,-PI/2,5.36,0xe98954,sea,3,.44);
  house(10,3.05,-PI/2,4.3,0xffdca2,slate,3.58,-.34);
  obstacle(9.64,10,-5.6,-.9);
  obstacle(9.64,10,.9,5);

  // Return facades where the street widens.
  house(-7.33,5,PI,4.4,0xffb779,tile,2.85,.29,'return');
  house(7.73,5,PI,4.8,0xffdc83,straw,3.14,-.18,'return');
  house(-5.1,7.3,PI/2,4.6,0x80bfa8,straw,3.38,-.24);
  house(-5.12,11.9,PI/2,4.7,0xffb981,sea,2.91,.54);
  house(5.3,7.4,-PI/2,4.8,0xff985b,tile,3.61,.35);
  house(5.32,12,-PI/2,4.5,0xffd981,slate,3.25,-.53,'window');
  obstacle(-10,-4.74,4.64,14);
  obstacle(4.94,10,4.64,14);
  house(-2.6,14,PI,5.32,0xfa8661,slate,3.85,-.54);
  house(2.65,14.01,PI,5.32,0xffdb91,tile,3.32,.46);
  obstacle(-5.1,5.3,13.64,14);

  const stall=group(scene,6.45,0,2.54);
  stall.rotation.y=-PI/2;
  marketStall(stall);
  finish(stall);
  obstacle(5.63,7.27,.84,4.24);
  const cart=group(scene,-3.62,0,6.1);
  cart.rotation.y=.48;
  flowerCart(cart);
  finish(cart);
  obstacle(-4.62,-2.62,5.3,6.87);
  // Party walls close the seams behind the leaning houses.
  const infill=group(scene);
  for(const side of [-1,1]) {
    box(infill,0xb57464,side*9.44,3.48,-7.65,3.47,7.12,3);
    box(infill,0xd19364,side*8.15,3.25,8.52,5.41,6.6,6.55);
    box(infill,0xaf7160,side*6.66,3.25,15.1,4.23,6.6,1.77);
  }
  finish(infill);
  pavement();
  paving();
  hens();
  garland([-5.4,6.37,7.53],[5.3,7.22,5.32],1.26,16);
  garland([-9,6.67,1.36],[-1.88,5.33,-4.85],1.16,13);
  garland([2.84,5.53,-5.08],[10,5.1,3.04],1.15,15);
  garland([-1.83,4.01,-7],[2.1,4.7,-8.6],.6,8);
}

function groundAt(x,z,y) {
  return walker.floorAt(x,z,y);
}
