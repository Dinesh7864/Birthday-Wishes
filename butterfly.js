// butterfly.js

let scene, camera, renderer, butterfly;

function initButterfly() {
  scene = new THREE.Scene();

  camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );

  renderer = new THREE.WebGLRenderer({ alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.domElement.style.position = "fixed";
  renderer.domElement.style.top = "0";
  renderer.domElement.style.left = "0";
  renderer.domElement.style.pointerEvents = "none";

  document.body.appendChild(renderer.domElement);

  // Butterfly wings (simple shape)
  const geometry = new THREE.PlaneGeometry(1, 1);
  const material = new THREE.MeshBasicMaterial({
    color: 0xff69b4,
    side: THREE.DoubleSide
  });

  butterfly = new THREE.Mesh(geometry, material);
  scene.add(butterfly);

  camera.position.z = 3;

  animate();
}

function animate() {
  requestAnimationFrame(animate);

  butterfly.rotation.y += 0.05;
  butterfly.position.y = Math.sin(Date.now() * 0.002);

  renderer.render(scene, camera);
}