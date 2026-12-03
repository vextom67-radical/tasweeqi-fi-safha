import * as THREE from 'https://unpkg.com/three@0.170.0/build/three.module.js';

/**
 * طبقة إضاءة وجزيئات ذهبية خفيفة 60fps فوق التصميم الرئيسي (بدون أي موديلات ثقيلة)
 * تمنح عمقاً سينمائياً فورياً بدون أي تعليق في المتصفح
 */
export function initLoginChoreography(canvas, { onReveal } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 6);

  // جزيئات ذهب ناعمة متوهجة
  const count = 220;
  const positions = new Float32Array(count * 3);
  const speeds = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 14;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
    speeds[i] = 0.15 + Math.random() * 0.35;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xfbbf24,
    size: 0.04,
    transparent: true,
    opacity: 0.65,
    blending: THREE.AdditiveBlending
  });
  const embers = new THREE.Points(geo, mat);
  scene.add(embers);

  let mouseX = 0;
  let mouseY = 0;
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const startTime = performance.now();
  let revealed = false;

  function animate(now) {
    requestAnimationFrame(animate);
    const elapsed = (now - startTime) / 1000;

    const posAttr = geo.attributes.position;
    for (let i = 0; i < count; i++) {
      let y = posAttr.getY(i) + speeds[i] * 0.008;
      if (y > 4.2) y = -4.2;
      posAttr.setY(i, y);
    }
    posAttr.needsUpdate = true;

    embers.rotation.y = elapsed * 0.03 + mouseX * 0.08;
    embers.rotation.x = mouseY * 0.05;

    if (elapsed > 0.45 && !revealed) {
      revealed = true;
      if (typeof onReveal === 'function') onReveal();
    }

    renderer.render(scene, camera);
  }

  requestAnimationFrame(animate);
}
