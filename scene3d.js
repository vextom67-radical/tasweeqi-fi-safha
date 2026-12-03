import * as THREE from 'https://unpkg.com/three@0.170.0/build/three.module.js';

/**
 * مشهد ثلاثي الأبعاد مستوحى من مراجع التصميم:
 * ملك شطرنج ذهبي معدني (Molten Gold King) على رقعة عاكسة + شظايا زجاجية طافية + إضاءة حجمية متغيرة
 */
export function init3DReactor(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x050508);
  scene.fog = new THREE.FogExp2(0x050508, 0.055);

  const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 120);
  camera.position.set(0, 2.2, 9.2);

  // إضاءة استوديو درامية (Gold + Ice Cyan + Rim Light)
  const ambient = new THREE.AmbientLight(0x1e293b, 1.1);
  scene.add(ambient);

  const keyLight = new THREE.SpotLight(0xf59e0b, 65, 35, Math.PI / 4, 0.65, 1.5);
  keyLight.position.set(4.5, 8.5, 5.5);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight(0x22d3ee, 28, 25);
  rimLight.position.set(-5.5, 4.5, -4.5);
  scene.add(rimLight);

  const backGlow = new THREE.PointLight(0xfbbf24, 22, 22);
  backGlow.position.set(0, 2.5, -5.5);
  scene.add(backGlow);

  const stageGroup = new THREE.Group();
  stageGroup.position.set(0, -1.25, 0);
  scene.add(stageGroup);

  // 1. بناء مجسم ملك الشطرنج المعدني عبر LatheGeometry
  const kingPoints = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(1.05, 0.0),
    new THREE.Vector2(1.08, 0.18),
    new THREE.Vector2(0.92, 0.34),
    new THREE.Vector2(0.84, 0.50),
    new THREE.Vector2(0.62, 0.72),
    new THREE.Vector2(0.42, 1.35),
    new THREE.Vector2(0.32, 2.05),
    new THREE.Vector2(0.46, 2.38),
    new THREE.Vector2(0.36, 2.50),
    new THREE.Vector2(0.58, 2.68),
    new THREE.Vector2(0.34, 2.86),
    new THREE.Vector2(0.54, 3.35),
    new THREE.Vector2(0.62, 3.65),
    new THREE.Vector2(0.44, 3.80),
    new THREE.Vector2(0.18, 3.92),
    new THREE.Vector2(0.0, 3.96)
  ];

  const kingGeo = new THREE.LatheGeometry(kingPoints, 64);
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    metalness: 0.92,
    roughness: 0.18,
    emissive: 0x451a03,
    emissiveIntensity: 0.35
  });
  const kingMesh = new THREE.Mesh(kingGeo, goldMat);
  stageGroup.add(kingMesh);

  // تاج/صليب قمة الملك
  const crownGroup = new THREE.Group();
  crownGroup.position.set(0, 4.18, 0);
  const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.56, 0.14), goldMat);
  const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.14), goldMat);
  hBar.position.y = 0.06;
  crownGroup.add(vBar, hBar);
  stageGroup.add(crownGroup);

  // 2. قوس هالة ذهبي مائل خلف الملك (مستوحى من صورة PLAY IT RIGHT)
  const arcGeo = new THREE.TorusGeometry(2.65, 0.045, 24, 120, Math.PI * 1.35);
  const arcMat = new THREE.MeshBasicMaterial({
    color: 0xf59e0b,
    transparent: true,
    opacity: 0.65
  });
  const heroArc = new THREE.Mesh(arcGeo, arcMat);
  heroArc.position.set(0, 2.1, -0.5);
  heroArc.rotation.z = Math.PI * 0.85;
  heroArc.rotation.x = 0.22;
  stageGroup.add(heroArc);

  // 3. بيادق فضية داكنة تحيط بالملك على الرقعة
  const pawnPoints = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.46, 0.0),
    new THREE.Vector2(0.48, 0.12),
    new THREE.Vector2(0.32, 0.32),
    new THREE.Vector2(0.18, 1.05),
    new THREE.Vector2(0.28, 1.18),
    new THREE.Vector2(0.22, 1.32),
    new THREE.Vector2(0.30, 1.56),
    new THREE.Vector2(0.0, 1.72)
  ];
  const pawnGeo = new THREE.LatheGeometry(pawnPoints, 32);
  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    metalness: 0.88,
    roughness: 0.26
  });

  const pawns = [];
  const pawnCount = 8;
  for (let i = 0; i < pawnCount; i++) {
    const angle = (i / pawnCount) * Math.PI * 2 + 0.3;
    const radius = 2.85 + (i % 2) * 0.65;
    const pawn = new THREE.Mesh(pawnGeo, chromeMat);
    pawn.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
    // بعض البيادق مائلة/ساقطة مثل المرجع رقم 3
    if (i % 3 === 0) {
      pawn.rotation.z = 1.25;
      pawn.rotation.y = angle;
      pawn.position.y = 0.32;
    }
    stageGroup.add(pawn);
    pawns.push({ mesh: pawn, baseY: pawn.position.y, phase: i * 0.7 });
  }

  // 4. رقعة شطرنج ثلاثية الأبعاد وشبكة أفقية
  const boardGroup = new THREE.Group();
  const tileGeo = new THREE.BoxGeometry(1.15, 0.08, 1.15);
  const darkTileMat = new THREE.MeshStandardMaterial({ color: 0x090b10, metalness: 0.7, roughness: 0.3 });
  const lightTileMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.6, roughness: 0.4 });
  for (let x = -4; x <= 4; x++) {
    for (let z = -4; z <= 4; z++) {
      const tile = new THREE.Mesh(tileGeo, (x + z) % 2 === 0 ? darkTileMat : lightTileMat);
      tile.position.set(x * 1.18, -0.05, z * 1.18);
      boardGroup.add(tile);
    }
  }
  stageGroup.add(boardGroup);

  // 5. شظايا زجاجية طافية (مستوحاة من صورة BE THE KING OF YOUR CRAFT)
  const shardGroup = new THREE.Group();
  const shardGeo = new THREE.OctahedronGeometry(0.16, 0);
  const shardMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    metalness: 0.2,
    roughness: 0.1,
    transmission: 0.65,
    transparent: true,
    opacity: 0.75
  });
  const shards = [];
  for (let i = 0; i < 24; i++) {
    const shard = new THREE.Mesh(shardGeo, shardMat);
    const r = 2.4 + Math.random() * 4.2;
    const theta = Math.random() * Math.PI * 2;
    const y = 0.6 + Math.random() * 4.2;
    shard.position.set(Math.cos(theta) * r, y, Math.sin(theta) * r);
    shard.scale.set(0.6 + Math.random(), 1.2 + Math.random(), 0.4);
    shardGroup.add(shard);
    shards.push({ mesh: shard, angle: theta, radius: r, baseY: y, speed: 0.15 + Math.random() * 0.25 });
  }
  stageGroup.add(shardGroup);

  // 6. مجال جزيئات ذهبية/سيان
  const particleCount = 420;
  const pPos = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 22;
    pPos[i * 3 + 1] = Math.random() * 10 - 1;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 20;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({
    color: 0xfbbf24,
    size: 0.045,
    transparent: true,
    opacity: 0.55
  });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  // تفاعل الماوس والأوضاع
  let mouseX = 0;
  let mouseY = 0;
  let pulseBoost = 0;
  let targetTheme = 'gold'; // 'gold' | 'cyan' | 'emerald'

  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const themes = {
    gold: { key: 0xf59e0b, rim: 0x22d3ee, arc: 0xf59e0b, particle: 0xfbbf24 },
    cyan: { key: 0x38bdf8, rim: 0x818cf8, arc: 0x22d3ee, particle: 0x38bdf8 },
    emerald: { key: 0x10b981, rim: 0x22d3ee, arc: 0x34d399, particle: 0x10b981 }
  };

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    pulseBoost = Math.max(0, pulseBoost - 0.02);

    const th = themes[targetTheme] || themes.gold;
    keyLight.color.lerp(new THREE.Color(th.key), 0.05);
    rimLight.color.lerp(new THREE.Color(th.rim), 0.05);
    arcMat.color.lerp(new THREE.Color(th.arc), 0.05);
    pMat.color.lerp(new THREE.Color(th.particle), 0.05);

    // حركة درامية سلسة للكاميرا والمجسم
    camera.position.x += (mouseX * 1.15 - camera.position.x) * 0.04;
    camera.position.y += (2.2 + mouseY * 0.55 - camera.position.y) * 0.04;
    camera.lookAt(0, 1.0, 0);

    stageGroup.rotation.y = Math.sin(t * 0.22) * 0.18 + mouseX * 0.15;
    heroArc.rotation.y = t * 0.35 + pulseBoost * 1.2;
    goldMat.emissiveIntensity = 0.35 + Math.sin(t * 2) * 0.1 + pulseBoost * 0.9;

    shards.forEach((s) => {
      s.angle += 0.002 * s.speed + pulseBoost * 0.015;
      s.mesh.position.x = Math.cos(s.angle) * s.radius;
      s.mesh.position.z = Math.sin(s.angle) * s.radius;
      s.mesh.position.y = s.baseY + Math.sin(t * 1.4 + s.angle) * 0.25;
      s.mesh.rotation.x += 0.01;
      s.mesh.rotation.y += 0.015;
    });

    particles.rotation.y = t * 0.025;
    renderer.render(scene, camera);
  }

  animate();

  return {
    pulse() {
      pulseBoost = 1.0;
    },
    setTheme(name) {
      if (themes[name]) targetTheme = name;
    }
  };
}
