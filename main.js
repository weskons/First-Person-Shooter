import * as THREE from 'three';
import { Player } from './player.js';

// Scene setup
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050510);
scene.fog = new THREE.Fog(0x050510, 10, 50);

// Renderer
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Camera (Owned by Player)
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

// Player
const player = new Player(scene, camera, document.body);

// Test Object: Neon Cube
const geometry = new THREE.BoxGeometry();
const material = new THREE.MeshBasicMaterial({
    color: 0x00ff00,
    wireframe: true
});
const cube = new THREE.Mesh(geometry, material);
cube.position.set(0, 2, -10); // Move cube forward so we can see it
scene.add(cube);

// Floor grid
const gridHelper = new THREE.GridHelper(100, 100, 0x00ff00, 0x004400);
scene.add(gridHelper);

// Instructions logic
const instructions = document.getElementById('instructions');

// We need to listen to pointerlockchange on document, not body, for best compatibility
document.addEventListener('pointerlockchange', () => {
    if (document.pointerLockElement === document.body) {
        instructions.style.display = 'none';
    } else {
        instructions.style.display = 'flex';
    }
});

// Animation Loop
let lastTime = performance.now();

function animate() {
    const time = performance.now();
    const delta = (time - lastTime) / 1000;
    lastTime = time;

    requestAnimationFrame(animate);

    player.update(delta);

    // Rotate decorative cube
    cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;

    renderer.render(scene, camera);
}

animate();

// Resize handler
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
