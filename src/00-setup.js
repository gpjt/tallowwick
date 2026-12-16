import * as THREE from 'three';

// ---------------------------------------------------------------------------
// The Courtyard: a World-wide WAD site to start your own from. A walled yard
// with steps up to a terrace, a wall and a pillar to walk round, and one
// portal. Everything is in flat colours and is made by this page when it
// opens. Units are metres. +Y is up; north is -Z, east is +X.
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

const SKY = 0x9fc4e8;                                // the sky is one colour; src/page.html uses the same for the page behind the view
const scene = new THREE.Scene();
scene.background = new THREE.Color(SKY);

const camera = new THREE.PerspectiveCamera(62, 1, 0.1, 200);
camera.rotation.order = 'YXZ';                       // turn, then tilt: what a head does. The walking library expects it.

// Two lights and no shadows: the sky from above and the ground from below, and a sun to make the sides of things differ.
scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8f99, 1.9));
const sun = new THREE.DirectionalLight(0xffffff, 1.6);
sun.position.set(6, 12, 4);
scene.add(sun);

const animated = [];                                 // functions run every frame: (seconds since the page opened, seconds since the last frame)
