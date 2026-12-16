import * as THREE from 'three';

// ---------------------------------------------------------------------------
// Tallowwick. Units are metres. +Y is up, north is -Z and east is +X.
//
// This file: the things every other file uses. The files are joined end to
// end by build.mjs, in the order of their names, so they share one scope.
// ---------------------------------------------------------------------------

const TEST = window.__SITE_TEST__ || null;           // set only by the tests (test/site.cjs names this flag); a published page never has it
const canvas = document.getElementById('view');
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (id) => document.getElementById(id);
const PI = Math.PI, TAU = Math.PI * 2;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

// --- renderer, scene, camera ----------------------------------------------------
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.setPixelRatio(TEST ? 1 : Math.min(window.devicePixelRatio || 1, 2));       // sharp on a phone, but no more pixels than twice the screen's own


const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(62, 1, 0.06, 150);
camera.rotation.order = 'YXZ';
scene.fog = new THREE.FogExp2(0xffeddb, .013);
const sky = new THREE.Mesh(new THREE.SphereGeometry(110, 32, 32), new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false,
  vertexShader: `varying vec3 dir;
    void main(){ dir=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `varying vec3 dir;
    void main(){
      vec3 d=normalize(dir);
      vec3 col=mix(vec3(1.,.84,.65),vec3(.09,.52,.99),smoothstep(-.05,.55,d.y));
      col+=vec3(.75,.49,.18)*pow(max(0.,dot(d,normalize(vec3(.8,1.,.55)))),12.);
      gl_FragColor=vec4(col,1.);
      #include <colorspace_fragment>
    }`
}));
scene.add(sky);
scene.add(new THREE.HemisphereLight(0xd3eaff, 0xedb093, 1.36));
scene.add(new THREE.AmbientLight(0xabbeff, .91));
const sun = new THREE.DirectionalLight(0xffde98, 3.4);
sun.position.set(13, 22, 23);
sun.castShadow = true;
Object.assign(sun.shadow.camera, {left:-19,right:19,bottom:-19,top:19,near:1,far:68});
sun.shadow.mapSize.set(2048,2048);
sun.shadow.normalBias = .026;
sun.shadow.bias = -.00022;
sun.shadow.radius = 2.4;
renderer.shadowMap.enabled = true;
// Only the buildings and stationary props cast shadows. Draw their map once.
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
scene.add(sun);
const animated = []; // (seconds since startup, frame time in seconds)
