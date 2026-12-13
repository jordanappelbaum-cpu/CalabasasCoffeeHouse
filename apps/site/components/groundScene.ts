/**
 * GROUND TO CUP: the procedural three.js scene behind the pinned scroll
 * section. Everything is geometry built here (no models, no generated
 * imagery) except the cup, which is the CCH diner mug product photo used as
 * a texture. One number, progress 0..1, sets the whole scene, and a frame is
 * rendered only when it changes.
 *
 *   0.00-0.30  a seedling breaks the soil line, leaves open
 *   0.28-0.40  a branch grows out
 *   0.36-0.58  cherries swell green, then ripen to red
 *   0.58-0.70  one cherry comes forward and splits into two beans
 *   0.68-0.86  the two beans tumble and roast, pale to dark
 *   0.80-0.88  the cup rises in
 *   0.84-0.97  the beans break into grounds that fall into the cup
 */

import * as THREE from 'three';

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const range = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const ease = (t: number) => t * t * (3 - 2 * t);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function beanGeometry() {
  const g = new THREE.SphereGeometry(0.17, 40, 28);
  g.scale(1, 0.74, 0.56);
  const pos = g.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    if (v.z > 0) {
      // Flatten the face and cut the centre crease every coffee bean has.
      v.z = Math.min(v.z, 0.06) - 0.045 * Math.exp(-Math.pow(v.x / 0.018, 2)) * clamp(1 - Math.abs(v.y) / 0.13);
    }
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}

function leafGeometry() {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.quadraticCurveTo(0.22, 0.16, 0.5, 0);
  s.quadraticCurveTo(0.22, -0.14, 0, 0);
  const g = new THREE.ShapeGeometry(s, 16);
  return g;
}

function soilGeometry(rand: () => number) {
  const s = new THREE.Shape();
  const w = 14;
  s.moveTo(-w, -4);
  s.lineTo(-w, 0);
  for (let x = -w; x <= w; x += 0.12) {
    s.lineTo(x, Math.sin(x * 1.7) * 0.03 + Math.sin(x * 5.3) * 0.015 + (rand() - 0.5) * 0.025);
  }
  s.lineTo(w, -4);
  s.lineTo(-w, -4);
  return new THREE.ShapeGeometry(s);
}

const GREEN = new THREE.Color('#6f9a3c');
const YELLOW = new THREE.Color('#d9a93a');
const RED = new THREE.Color('#a3202a');
const BEAN_RAW = new THREE.Color('#c9c294');
const BEAN_MID = new THREE.Color('#a8703f');
const BEAN_DARK = new THREE.Color('#3a2215');

export interface GroundScene {
  setProgress(p: number): void;
  resize(): void;
  /** Screen position (css px, relative to the canvas) of the cup mouth. */
  cupMouth(): { x: number; y: number; w: number } | null;
  dispose(): void;
}

export function createGroundScene(canvas: HTMLCanvasElement, mugUrl: string, onFrame?: () => void): GroundScene {
  const rand = seeded(7);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
  camera.position.set(0, 1.35, 9);
  camera.lookAt(0, 1.2, 0);

  scene.add(new THREE.HemisphereLight(0xfff3e2, 0x3a2a1e, 1.1));
  const key = new THREE.DirectionalLight(0xfff1dc, 2.2);
  key.position.set(-3, 5, 6);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xbfd2e6, 1.0);
  rim.position.set(4, 2, -3);
  scene.add(rim);

  /* ---- Plant world (soil, stem, leaves, branch, cherries) ---- */
  const world = new THREE.Group();
  scene.add(world);
  const SOIL_Y = -0.55;

  // Soil in the brand's ink, so the darkest thing on the page stays on palette.
  const soilMat = new THREE.MeshStandardMaterial({ color: '#26303a', roughness: 1, transparent: true });
  const soil = new THREE.Mesh(soilGeometry(rand), soilMat);
  soil.position.set(0, SOIL_Y, 0);
  world.add(soil);

  const crumbGeo = new THREE.IcosahedronGeometry(0.035, 0);
  const crumbMat = new THREE.MeshStandardMaterial({ color: '#3a4652', roughness: 1, transparent: true });
  const CRUMBS = 26;
  const crumbs = new THREE.InstancedMesh(crumbGeo, crumbMat, CRUMBS);
  const crumbSeeds = Array.from({ length: CRUMBS }, () => ({
    x: (rand() - 0.5) * 0.7,
    up: 0.05 + rand() * 0.16,
    s: 0.6 + rand() * 1.1,
    r: rand() * Math.PI,
  }));
  world.add(crumbs);

  const stemCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, SOIL_Y - 0.15, 0),
    new THREE.Vector3(0.05, SOIL_Y + 0.5, 0),
    new THREE.Vector3(-0.06, SOIL_Y + 1.25, 0.05),
    new THREE.Vector3(0.04, SOIL_Y + 2.0, 0),
    new THREE.Vector3(0.0, SOIL_Y + 2.6, 0),
  ]);
  const stemGeo = new THREE.TubeGeometry(stemCurve, 90, 0.045, 10, false);
  const stemMat = new THREE.MeshStandardMaterial({ color: '#5d7d34', roughness: 0.7, transparent: true });
  const stem = new THREE.Mesh(stemGeo, stemMat);
  world.add(stem);
  const stemIndex = stemGeo.index!.count;

  const branchCurve = new THREE.CatmullRomCurve3([
    stemCurve.getPoint(0.6),
    new THREE.Vector3(0.5, SOIL_Y + 1.85, 0.05),
    new THREE.Vector3(1.05, SOIL_Y + 2.0, 0.1),
    new THREE.Vector3(1.55, SOIL_Y + 1.95, 0.05),
  ]);
  const branchGeo = new THREE.TubeGeometry(branchCurve, 60, 0.03, 8, false);
  const branch = new THREE.Mesh(branchGeo, stemMat);
  world.add(branch);
  const branchIndex = branchGeo.index!.count;

  const leafGeo = leafGeometry();
  const leafMat = new THREE.MeshStandardMaterial({ color: '#3f6a2a', roughness: 0.55, side: THREE.DoubleSide, transparent: true });
  const leaves = [
    { at: 0.32, side: 1, size: 0.9, start: 0.14 },
    { at: 0.36, side: -1, size: 0.85, start: 0.17 },
    { at: 0.72, side: -1, size: 1.05, start: 0.22 },
    { at: 0.9, side: 1, size: 0.8, start: 0.27 },
    { at: 0.97, side: -1, size: 0.6, start: 0.29 },
  ].map((l) => {
    const m = new THREE.Mesh(leafGeo, leafMat);
    const p = stemCurve.getPoint(l.at);
    m.position.copy(p);
    m.rotation.set(0.35, l.side > 0 ? 0 : Math.PI, l.side * 0.35);
    world.add(m);
    return { mesh: m, ...l };
  });

  const cherryGeo = new THREE.SphereGeometry(0.12, 32, 24);
  cherryGeo.scale(1, 0.94, 1);
  const cherries = [0.2, 0.36, 0.52, 0.7, 0.86].map((t, i) => {
    const mat = new THREE.MeshStandardMaterial({ color: GREEN.clone(), roughness: 0.32, metalness: 0.0, transparent: true });
    const m = new THREE.Mesh(cherryGeo, mat);
    const p = branchCurve.getPoint(t);
    m.position.set(p.x + (i % 2 ? 0.05 : -0.04), p.y - 0.12 - (i % 3) * 0.03, p.z + 0.08);
    m.userData.home = m.position.clone();
    world.add(m);
    return m;
  });
  const hero = cherries[2];
  // The hero cherry leaves the plant, so it lives in the scene, not the sinking world group.
  world.remove(hero);
  scene.add(hero);

  /* ---- Beans ---- */
  const beanGeo = beanGeometry();
  const beanMat = new THREE.MeshStandardMaterial({ color: BEAN_RAW.clone(), roughness: 0.75 });
  const beanA = new THREE.Mesh(beanGeo, beanMat);
  const beanB = new THREE.Mesh(beanGeo, beanMat);
  scene.add(beanA, beanB);

  /* ---- Cup: the CCH mug photo as a textured plane ---- */
  const tex = new THREE.TextureLoader().load(mugUrl, () => render());
  tex.colorSpace = THREE.SRGBColorSpace;
  const MUG_W = 2.2;
  const mugMat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false });
  const mug = new THREE.Mesh(new THREE.PlaneGeometry(MUG_W, MUG_W * (568 / 616)), mugMat);
  scene.add(mug);
  // The mouth, in the plane's own units: the back rim of the photo's opening
  // (16 px down a 568 px image, centred 222 px across a 616 px one).
  const MUG_H = MUG_W * (568 / 616);
  const MOUTH = { x: -MUG_W / 2 + MUG_W * (222 / 616), y: MUG_H / 2 - MUG_H * (20 / 568), halfW: MUG_W * (170 / 616) };
  mug.renderOrder = 2;

  /* ---- Grounds ---- */
  const N = 700;
  const gPos = new Float32Array(N * 3);
  const gSeeds = Array.from({ length: N }, () => ({
    from: rand() < 0.5 ? 0 : 1,
    ox: (rand() - 0.5) * 0.3,
    oy: (rand() - 0.5) * 0.2,
    delay: rand() * 0.55,
    speed: 0.8 + rand() * 0.5,
    drift: (rand() - 0.5) * 0.5,
  }));
  const gGeo = new THREE.BufferGeometry();
  gGeo.setAttribute('position', new THREE.BufferAttribute(gPos, 3));
  // A soft round sprite so the grounds read as grains, not square pixels.
  const dot = document.createElement('canvas');
  dot.width = dot.height = 64;
  const dctx = dot.getContext('2d')!;
  const grad = dctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.55, 'rgba(255,255,255,0.9)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  dctx.fillStyle = grad;
  dctx.fillRect(0, 0, 64, 64);
  const dotTex = new THREE.CanvasTexture(dot);
  const gMat = new THREE.PointsMaterial({
    color: '#2b1a10',
    size: 0.06,
    map: dotTex,
    alphaTest: 0.05,
    sizeAttenuation: true,
    transparent: true,
    depthWrite: false,
  });
  const grounds = new THREE.Points(gGeo, gMat);
  grounds.renderOrder = 1;
  grounds.frustumCulled = false;
  scene.add(grounds);

  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const vS = new THREE.Vector3();
  const vP = new THREE.Vector3();

  let progress = -1;
  let mugBase = new THREE.Vector3(0, -0.9, 0.4);

  function layout() {
    const r = canvas.getBoundingClientRect();
    const aspect = Math.max(0.3, r.width / Math.max(1, r.height));
    camera.aspect = aspect;
    // Narrow (phone) stages pull back so the branch still fits.
    camera.position.z = aspect < 0.8 ? 13.5 : aspect < 1.2 ? 10.5 : 9;
    camera.updateProjectionMatrix();
    renderer.setSize(r.width, r.height, false);
    // On wide screens the plant sits right of centre, leaving the left for type.
    world.position.x = aspect > 1.2 ? 1.1 : 0;
    world.scale.setScalar(aspect > 1.2 ? 1.3 : 1.15);
    mugBase = new THREE.Vector3(aspect > 1.2 ? 1.2 : 0, aspect < 0.8 ? -0.5 : -0.25, 0.4);
  }

  function apply(p: number) {
    const grow = ease(range(p, 0.03, 0.3));
    stem.geometry.setDrawRange(0, Math.floor(stemIndex * grow / 3) * 3);
    stem.visible = grow > 0.002;

    // Soil crumbs push up as the shoot breaks through, then settle.
    const breakT = range(p, 0.0, 0.14);
    crumbSeeds.forEach((c, i) => {
      const lift = Math.sin(breakT * Math.PI) * c.up;
      vP.set(c.x, SOIL_Y + 0.02 + lift + Math.max(0, breakT - 0.5) * 0.02, 0.1);
      q.setFromEuler(e.set(c.r, c.r * 2, 0));
      vS.setScalar(c.s * clamp(breakT * 4));
      crumbs.setMatrixAt(i, m4.compose(vP, q, vS));
    });
    crumbs.instanceMatrix.needsUpdate = true;

    leaves.forEach((l) => {
      const t = easeOut(range(p, l.start, l.start + 0.07));
      l.mesh.scale.setScalar(t * l.size);
      l.mesh.visible = t > 0.001;
    });

    const bGrow = ease(range(p, 0.28, 0.4));
    branch.geometry.setDrawRange(0, Math.floor(branchIndex * bGrow / 3) * 3);
    branch.visible = bGrow > 0.002;

    const ripe = range(p, 0.46, 0.58);
    cherries.forEach((c, i) => {
      const t = easeOut(range(p, 0.36 + i * 0.015, 0.45 + i * 0.015));
      c.scale.setScalar(t);
      c.visible = t > 0.001;
      const col = (c.material as THREE.MeshStandardMaterial).color;
      const r = clamp(ripe * 1.15 - i * 0.03);
      if (r < 0.5) col.copy(GREEN).lerp(YELLOW, r * 2);
      else col.copy(YELLOW).lerp(RED, (r - 0.5) * 2);
    });

    // The hero cherry comes forward; the plant sinks away.
    const fwd = ease(range(p, 0.58, 0.66));
    const k = world.scale.x;
    const home = (hero.userData.home as THREE.Vector3).clone().multiplyScalar(k).add(new THREE.Vector3(world.position.x, 0, 0));
    const target = new THREE.Vector3(world.position.x * 0.4, 1.35, 2.2);
    hero.position.copy(home).lerp(target, fwd);
    hero.scale.setScalar(k * easeOut(range(p, 0.38, 0.45)) * (1 + fwd * 0.9) * (1 - ease(range(p, 0.64, 0.69))));
    hero.visible = hero.scale.x > 0.001;

    const sink = ease(range(p, 0.6, 0.74));
    world.position.y = -sink * 9;
    world.visible = sink < 0.999;
    [soilMat, crumbMat, stemMat, leafMat].forEach((m) => (m.opacity = 1 - sink));
    cherries.forEach((c) => {
      if (c !== hero) (c.material as THREE.MeshStandardMaterial).opacity = 1 - sink;
    });

    // Split: two beans part from where the cherry was.
    const split = ease(range(p, 0.64, 0.72));
    const centre = target.clone();
    const roast = range(p, 0.7, 0.85);
    const col = beanMat.color;
    if (roast < 0.5) col.copy(BEAN_RAW).lerp(BEAN_MID, roast * 2);
    else col.copy(BEAN_MID).lerp(BEAN_DARK, (roast - 0.5) * 2);
    beanMat.roughness = 0.75 - roast * 0.35;

    const fall = ease(range(p, 0.72, 0.9));
    const mouth = mugBase.clone().add(new THREE.Vector3(MOUTH.x, MOUTH.y, 0));
    const tumble = range(p, 0.66, 0.9) * 9;
    const crush = 1 - ease(range(p, 0.86, 0.94));
    [beanA, beanB].forEach((b, i) => {
      const sgn = i ? 1 : -1;
      const start = centre.clone().add(new THREE.Vector3(sgn * 0.28 * split, sgn * 0.05 * split, 0));
      const end = mouth.clone().add(new THREE.Vector3(sgn * 0.18, 0.6, 0.1));
      b.position.copy(start).lerp(end, fall);
      b.rotation.set(tumble * (0.7 + i * 0.3), tumble * (i ? -0.9 : 0.8), tumble * 0.4 + (i ? Math.PI : 0));
      const s = split * (1 + 0.5 * (1 - fall)) * crush;
      b.scale.setScalar(s);
      b.visible = s > 0.001;
    });

    // The cup rises in.
    const rise = easeOut(range(p, 0.78, 0.88));
    mug.position.copy(mugBase).add(new THREE.Vector3(0, (1 - rise) * -3.2, 0));
    mug.visible = rise > 0.001;
    mugMat.opacity = rise;

    // Grounds pour from the crushed beans into the mouth and vanish at the rim.
    const pour = range(p, 0.85, 0.99);
    let any = false;
    gSeeds.forEach((g, i) => {
      const t = clamp((pour - g.delay * 0.6) * g.speed * 2.2);
      const src = (g.from ? beanB : beanA).position;
      const sx = src.x + g.ox;
      const sy = src.y + g.oy;
      const tx = mouth.x + g.drift * MOUTH.halfW * 1.4;
      const y = THREE.MathUtils.lerp(sy, mouth.y - 0.02, t * t);
      const x = THREE.MathUtils.lerp(sx, tx, ease(t));
      const live = pour > 0 && t > 0 && t < 1;
      if (live) any = true;
      gPos[i * 3] = live ? x : 0;
      gPos[i * 3 + 1] = live ? y : -100;
      // Just behind the mug plane: past the back rim the mug's own body hides them.
      gPos[i * 3 + 2] = live ? 0.36 : 0;
    });
    gGeo.attributes.position.needsUpdate = true;
    grounds.visible = any;
  }

  function render() {
    renderer.render(scene, camera);
    onFrame?.();
  }

  layout();
  apply(0);
  render();

  return {
    setProgress(p: number) {
      const v = clamp(p);
      if (Math.abs(v - progress) < 0.0005) return;
      progress = v;
      apply(v);
      render();
    },
    resize() {
      layout();
      apply(Math.max(0, progress));
      render();
    },
    cupMouth() {
      if (!mug.visible) return null;
      const r = canvas.getBoundingClientRect();
      const top = mug.position.clone().add(new THREE.Vector3(MOUTH.x, MOUTH.y, 0)).project(camera);
      const edge = mug.position.clone().add(new THREE.Vector3(MOUTH.x + MOUTH.halfW, MOUTH.y, 0)).project(camera);
      return {
        x: ((top.x + 1) / 2) * r.width,
        y: ((1 - top.y) / 2) * r.height,
        w: Math.abs(edge.x - top.x) * r.width,
      };
    },
    dispose() {
      renderer.dispose();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose?.();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((x) => x.dispose());
      });
      tex.dispose();
      dotTex.dispose();
    },
  };
}
