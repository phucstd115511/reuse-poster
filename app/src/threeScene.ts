import * as THREE from "three";

export type EcoSceneName = "intro" | "examples" | "howto" | "benefits";

export interface EcoThreeController {
  setActiveScene: (name: EcoSceneName) => void;
  setLoopProgress: (p: number) => void;
  setStepAngle: (angle: number) => void;
  triggerEarthPulse: () => void;
  setPointer: (nx: number, ny: number) => void;
  setScrollProgress: (p: number) => void;
  destroy: () => void;
}

export function initThreeBackground(canvas: HTMLCanvasElement): EcoThreeController {
  const state = {
    activeScene: "intro" as EcoSceneName,
    stepAngle: 0,
    earthPulse: 0,
    loopProgress: 0,
    scrollProgress: 0,
    pointerNX: 0,
    pointerNY: 0,
    weights: { intro: 1, examples: 0, howto: 0, benefits: 0 },
  };

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 12);

  scene.add(new THREE.AmbientLight(0xf5f4ef, 1.45));
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.9);
  keyLight.position.set(6, 8, 8);
  scene.add(keyLight);

  const ecoLight = new THREE.PointLight(0x2a8c58, 2.8, 30);
  ecoLight.position.set(-5, -3, 6);
  scene.add(ecoLight);

  const frostedGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xd9ebe0,
    roughness: 0.16,
    metalness: 0.05,
    clearcoat: 0.85,
    clearcoatRoughness: 0.14,
    transparent: true,
    opacity: 0.56,
  });

  const emeraldMat = new THREE.MeshStandardMaterial({
    color: 0x1d6b44,
    roughness: 0.28,
    metalness: 0.18,
    transparent: true,
    opacity: 0.42,
  });

  const wireEcoMat = new THREE.MeshStandardMaterial({
    color: 0x1d6b44,
    roughness: 0.45,
    wireframe: true,
    transparent: true,
    opacity: 0.26,
  });

  // 1. INTRO: 3D Recycled Bottle Silhouette + Orbit Rings
  const introGroup = new THREE.Group();
  const bottlePts = [
    new THREE.Vector2(0.0, -2.0),
    new THREE.Vector2(0.92, -2.0),
    new THREE.Vector2(0.98, -1.7),
    new THREE.Vector2(0.95, 0.25),
    new THREE.Vector2(0.82, 0.7),
    new THREE.Vector2(0.36, 1.25),
    new THREE.Vector2(0.36, 1.75),
    new THREE.Vector2(0.43, 1.82),
    new THREE.Vector2(0.33, 1.88),
    new THREE.Vector2(0.0, 1.88),
  ];
  const bottleMesh = new THREE.Mesh(new THREE.LatheGeometry(bottlePts, 28), frostedGlassMat);
  bottleMesh.position.set(3.4, -0.1, -1.5);
  bottleMesh.rotation.z = -0.14;
  introGroup.add(bottleMesh);

  const introRingA = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.045, 12, 56), emeraldMat);
  introRingA.position.set(-3.5, 0.3, -2.5);
  introRingA.rotation.set(0.8, 0.4, 0);
  introGroup.add(introRingA);

  const introRingB = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.035, 12, 48), wireEcoMat);
  introRingB.position.set(3.4, -0.1, -1.5);
  introRingB.rotation.set(1.1, -0.3, 0.2);
  introGroup.add(introRingB);
  scene.add(introGroup);

  // 2. EXAMPLES: 3D Circular Recycling Loop
  const examplesGroup = new THREE.Group();
  examplesGroup.position.set(0, 0.2, -2.2);
  for (let i = 0; i < 3; i++) {
    const arcGeo = new THREE.TorusGeometry(2.85, 0.22, 14, 44, Math.PI * 0.52);
    const arc = new THREE.Mesh(arcGeo, i === 1 ? emeraldMat : frostedGlassMat);
    arc.rotation.z = (i * Math.PI * 2) / 3;
    examplesGroup.add(arc);
  }
  const loopCore = new THREE.Mesh(new THREE.IcosahedronGeometry(1.15, 1), wireEcoMat);
  examplesGroup.add(loopCore);
  examplesGroup.scale.setScalar(0.001);
  scene.add(examplesGroup);

  // 3. HOW TO: 3D Sorting Prism + 3 Eco Capsules
  const howtoGroup = new THREE.Group();
  howtoGroup.position.set(-2.9, -0.1, -1.4);
  howtoGroup.add(new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.1, 2.5, 6, 1, false), frostedGlassMat));
  howtoGroup.add(new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.18, 2.6, 6, 1, true), wireEcoMat));

  const capsules = [0x2a8c58, 0xc9b48c, 0x7cb8c9].map((hex, idx) => {
    const mat = new THREE.MeshStandardMaterial({
      color: hex,
      roughness: 0.25,
      metalness: 0.1,
      transparent: true,
      opacity: 0.72,
    });
    const cap = new THREE.Mesh(new THREE.CapsuleGeometry(0.26, 0.55, 8, 16), mat);
    const angle = (idx * Math.PI * 2) / 3;
    cap.position.set(Math.cos(angle) * 2.1, 0.4 + idx * 0.35, Math.sin(angle) * 2.1);
    howtoGroup.add(cap);
    return cap;
  });
  howtoGroup.scale.setScalar(0.001);
  scene.add(howtoGroup);

  // 4. BENEFITS: 3D Living Earth Globe
  const benefitsGroup = new THREE.Group();
  benefitsGroup.position.set(-2.8, -0.1, -1.6);
  const earthMat = new THREE.MeshPhysicalMaterial({
    color: 0x3b9678,
    roughness: 0.26,
    metalness: 0.08,
    clearcoat: 0.85,
    clearcoatRoughness: 0.14,
    transparent: true,
    opacity: 0.7,
  });
  const earthSphere = new THREE.Mesh(new THREE.SphereGeometry(2.1, 28, 24), earthMat);
  benefitsGroup.add(earthSphere);
  const meridianCage = new THREE.Mesh(new THREE.IcosahedronGeometry(2.45, 2), wireEcoMat);
  benefitsGroup.add(meridianCage);
  const atmosphereRing = new THREE.Mesh(new THREE.TorusGeometry(3.0, 0.04, 12, 56), emeraldMat);
  atmosphereRing.rotation.set(1.15, 0.35, 0);
  benefitsGroup.add(atmosphereRing);
  benefitsGroup.scale.setScalar(0.001);
  scene.add(benefitsGroup);

  // Ambient floating eco particles
  const particleCount = 110;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 22;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const particles = new THREE.Points(
    particleGeo,
    new THREE.PointsMaterial({ color: 0x1d6b44, size: 0.065, transparent: true, opacity: 0.35 })
  );
  scene.add(particles);

  const onResize = () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  };
  window.addEventListener("resize", onResize);

  const groups: Record<EcoSceneName, THREE.Group> = {
    intro: introGroup,
    examples: examplesGroup,
    howto: howtoGroup,
    benefits: benefitsGroup,
  };

  const clock = new THREE.Clock();
  let elapsed = 0;
  let smoothStepAngle = 0;
  let smoothEarthPulse = 0;
  let rafId = 0;
  let destroyed = false;

  const render3D = () => {
    if (destroyed || document.hidden) {
      rafId = 0;
      return;
    }

    const dt = Math.min(clock.getDelta(), 0.05);
    elapsed += dt;
    const t = elapsed;
    const scrollProgress = state.scrollProgress;

    const weightAlpha = 1 - Math.exp(-3.8 * dt);
    const stepAlpha = 1 - Math.exp(-4.4 * dt);
    const pulseAlpha = 1 - Math.exp(-5.0 * dt);
    const camAlpha = 1 - Math.exp(-2.5 * dt);

    (Object.keys(groups) as EcoSceneName[]).forEach((key) => {
      const targetWeight = state.activeScene === key ? 1 : 0;
      state.weights[key] += (targetWeight - state.weights[key]) * weightAlpha;
      const w = state.weights[key];
      const grp = groups[key];
      grp.visible = w > 0.01;
      if (grp.visible) {
        const pulseScale = key === "benefits" ? 1 + smoothEarthPulse * 0.08 : 1;
        grp.scale.setScalar(Math.max(0.001, w * pulseScale));
      }
    });

    smoothStepAngle += (state.stepAngle - smoothStepAngle) * stepAlpha;
    smoothEarthPulse += (state.earthPulse - smoothEarthPulse) * pulseAlpha;
    state.earthPulse *= Math.exp(-3.7 * dt);

    if (introGroup.visible) {
      bottleMesh.rotation.y = t * 0.32 + scrollProgress * 2.4;
      bottleMesh.position.y = -0.1 + Math.sin(t * 0.8) * 0.25;
      introRingA.rotation.z = t * 0.14;
      introRingB.rotation.x = 1.1 + Math.sin(t * 0.5) * 0.25;
    }

    if (examplesGroup.visible) {
      examplesGroup.rotation.z = -t * 0.25 - state.loopProgress * Math.PI * 2.5;
      examplesGroup.rotation.x = Math.sin(t * 0.4) * 0.18;
      loopCore.rotation.y = t * 0.35;
    }

    if (howtoGroup.visible) {
      howtoGroup.rotation.y = t * 0.2 + smoothStepAngle;
      howtoGroup.rotation.x = 0.22 + Math.sin(t * 0.5) * 0.08;
      capsules.forEach((cap, idx) => {
        const a = t * 0.55 + (idx * Math.PI * 2) / 3 + smoothStepAngle * 0.5;
        cap.position.x = Math.cos(a) * 2.15;
        cap.position.z = Math.sin(a) * 2.15;
        cap.position.y = 0.25 + Math.sin(t * 1.1 + idx) * 0.35;
        cap.rotation.z = t * 0.6 + idx;
      });
    }

    if (benefitsGroup.visible) {
      earthSphere.rotation.y = t * 0.22 + scrollProgress * 3.0;
      meridianCage.rotation.y = -t * 0.14 + scrollProgress * 2.0;
      meridianCage.rotation.x = 0.3;
      atmosphereRing.rotation.z = t * 0.18;
    }

    particles.rotation.y = t * 0.025 + scrollProgress * 0.5;

    camera.position.x += (state.pointerNX * 0.5 - camera.position.x) * camAlpha;
    camera.position.y += (-state.pointerNY * 0.38 - camera.position.y) * camAlpha;
    camera.lookAt(0, 0, -1.5);

    renderer.render(scene, camera);
    rafId = requestAnimationFrame(render3D);
  };

  const onVisibilityChange = () => {
    if (document.hidden) {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    } else if (!destroyed && !rafId) {
      clock.getDelta();
      rafId = requestAnimationFrame(render3D);
    }
  };
  document.addEventListener("visibilitychange", onVisibilityChange);

  if (!document.hidden) {
    rafId = requestAnimationFrame(render3D);
  }

  return {
    setActiveScene: (name) => {
      state.activeScene = name;
    },
    setLoopProgress: (p) => {
      state.loopProgress = p;
    },
    setStepAngle: (angle) => {
      state.stepAngle = angle;
    },
    triggerEarthPulse: () => {
      state.earthPulse = 1;
    },
    setPointer: (nx, ny) => {
      state.pointerNX = nx;
      state.pointerNY = ny;
    },
    setScrollProgress: (p) => {
      state.scrollProgress = p;
    },
    destroy: () => {
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
    },
  };
}
