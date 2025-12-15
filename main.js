import * as THREE from 'https://unpkg.com/three@0.158.0/build/three.module.js';
import { ARButton } from 'https://unpkg.com/three@0.158.0/examples/jsm/webxr/ARButton.js';

let camera, scene, renderer;
let roomRoot = null;

init();
render();

function init() {
  scene = new THREE.Scene();

  camera = new THREE.PerspectiveCamera(
    70,
    window.innerWidth / window.innerHeight,
    0.01,
    20
  );

  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.xr.enabled = true;
  document.body.appendChild(renderer.domElement);

  // --- Lighting (minimal, AR-friendly)
  const light = new THREE.HemisphereLight(0xffffff, 0xbbbbff, 1);
  light.position.set(0, 1, 0);
  scene.add(light);

  // --- Room root (THIS is your world origin)
  roomRoot = new THREE.Group();
  scene.add(roomRoot);

  // --- Test geometry (replace with GLB later)
  const geometry = new THREE.BoxGeometry(0.5, 0.5, 0.5);
  const material = new THREE.MeshStandardMaterial({ color: 0x00ff88 });
  const cube = new THREE.Mesh(geometry, material);

  // Place cube 1 meter forward
  cube.position.set(0, 0.25, -1);
  roomRoot.add(cube);

  // --- AR Button
  const button = ARButton.createButton(renderer, {
    requiredFeatures: ['local-floor'],
  });

  document.getElementById('enter-ar').onclick = () => {
    document.body.appendChild(button);
    button.click();
  };

  window.addEventListener('resize', onWindowResize);
}

function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

function render() {
  renderer.setAnimationLoop(() => {
    renderer.render(scene, camera);
  });
}
