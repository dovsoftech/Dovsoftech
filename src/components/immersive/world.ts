import * as THREE from "three";

/**
 * Monde 3D de l'ouverture : une ville numérique (tours de serveurs), un réseau de
 * nœuds qui s'échangent des données, des caméras de surveillance, puis le ciel.
 * Tout est construit en code : aucune image ni modèle de tiers.
 * La caméra suit un trajet continu, verrouillé au défilement de la page.
 */

export type Keyframe = {
  pos: [number, number, number];
  look: [number, number, number];
};

export type World = {
  /** p : progression 0 → 1 dans la section ; side : -1 texte à gauche, +1 à droite. */
  setProgress: (p: number, side: number) => void;
  setPointer: (x: number, y: number) => void;
  resize: (w: number, h: number) => void;
  render: (timeSeconds: number) => void;
  setQuality: (q: number) => void;
  dispose: () => void;
};

type Options = {
  mobile: boolean;
  /** Progression (0 → 1) à laquelle la caméra atteint chaque point clé. */
  stops: number[];
  keyframes: Keyframe[];
};

// Couleurs en sRGB brut (les shaders maison n'appliquent pas de conversion).
const rgb = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return new THREE.Vector3(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
};

const HORIZON_HEX = "#0c3350";
const FOG_DENSITY = 0.0026;
const CITY_END = -780;

function rand(seed: number) {
  // Générateur déterministe : le décor est identique à chaque chargement.
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function softSprite() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.35, "rgba(255,255,255,0.55)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createWorld(
  canvas: HTMLCanvasElement,
  { mobile, stops, keyframes }: Options
): World | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !mobile,
      powerPreference: "high-performance",
    });
  } catch {
    return null;
  }
  if (!renderer.getContext()) return null;

  const R = rand(20260);
  const scene = new THREE.Scene();
  const horizon = new THREE.Color(HORIZON_HEX);
  scene.background = horizon;
  scene.fog = new THREE.FogExp2(horizon, FOG_DENSITY);

  const camera = new THREE.PerspectiveCamera(50, 1, 1, 6000);
  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(o: T) => {
    disposables.push(o);
    return o;
  };

  const green = rgb("#4ade9a");
  const gold = rgb("#f5b82e");
  const fogRaw = rgb(HORIZON_HEX);
  const uTime = { value: 0 };
  const uScale = { value: 800 };

  // ---------- Ciel ----------
  const skyMat = track(
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: { uHorizon: { value: fogRaw }, uGreen: { value: green } },
      vertexShader: /* glsl */ `
        varying vec3 vDir;
        void main(){
          vDir = normalize(position);
          gl_Position = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.0);
        }`,
      fragmentShader: /* glsl */ `
        precision highp float;
        uniform vec3 uHorizon; uniform vec3 uGreen;
        varying vec3 vDir;
        void main(){
          float y = vDir.y;
          vec3 top = vec3(0.016, 0.043, 0.095);
          vec3 col = mix(uHorizon, top, smoothstep(0.0, 0.6, y));
          col = mix(col, vec3(0.02, 0.07, 0.13), smoothstep(0.0, -0.25, y));
          float g = max(dot(vDir, normalize(vec3(0.0, 0.05, -1.0))), 0.0);
          col += uGreen * (pow(g, 28.0) * 0.32 + pow(g, 4.0) * 0.07);
          gl_FragColor = vec4(col, 1.0);
        }`,
    })
  );
  const skyGeo = track(new THREE.SphereGeometry(1000, 32, 16));
  const sky = new THREE.Mesh(skyGeo, skyMat);
  sky.frustumCulled = false;
  sky.renderOrder = -2;
  scene.add(sky);

  // Étoiles (suivent la caméra)
  const starCount = mobile ? 220 : 500;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const a = R() * Math.PI * 2;
    const y = 0.12 + R() * 0.88;
    const r = Math.sqrt(1 - y * y);
    starPos.set([Math.cos(a) * r * 2500, y * 2500, Math.sin(a) * r * 2500], i * 3);
  }
  const starGeo = track(new THREE.BufferGeometry());
  starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
  const starMat = track(
    new THREE.PointsMaterial({
      color: "#cfe9ff",
      size: 1.7,
      sizeAttenuation: false,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
      fog: false,
    })
  );
  const stars = new THREE.Points(starGeo, starMat);
  stars.frustumCulled = false;
  scene.add(stars);

  // ---------- Sol : grille et route ----------
  const groundMat = track(
    new THREE.ShaderMaterial({
      uniforms: {
        uTime,
        uFog: { value: fogRaw },
        uDens: { value: FOG_DENSITY },
        uGreen: { value: green },
      },
      vertexShader: /* glsl */ `
        varying vec3 vW; varying float vDepth;
        void main(){
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vW = wp.xyz;
          vec4 mv = viewMatrix * wp;
          vDepth = -mv.z;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */ `
        precision highp float;
        uniform float uTime; uniform vec3 uFog; uniform float uDens; uniform vec3 uGreen;
        varying vec3 vW; varying float vDepth;
        void main(){
          vec3 col = vec3(0.016, 0.07, 0.125);
          vec2 c = vW.xz / 14.0;
          vec2 gr = abs(fract(c - 0.5) - 0.5) / fwidth(c);
          float line = 1.0 - min(min(gr.x, gr.y), 1.0);
          float fade = 1.0 - smoothstep(60.0, 520.0, vDepth);
          col += uGreen * line * 0.16 * fade;
          float ax = abs(vW.x);
          float road = 1.0 - smoothstep(8.5, 9.5, ax);
          col = mix(col, vec3(0.012, 0.045, 0.085), road);
          float edge = smoothstep(0.6, 0.0, abs(ax - 9.0));
          col += uGreen * edge * 0.55;
          float dash = step(0.5, fract((vW.z + uTime * 22.0) / 12.0)) * smoothstep(0.35, 0.1, ax);
          col += uGreen * dash * 0.5;
          float fogF = 1.0 - exp(-uDens * uDens * vDepth * vDepth);
          col = mix(col, uFog, clamp(fogF, 0.0, 1.0));
          gl_FragColor = vec4(col, 1.0);
        }`,
    })
  );
  const groundGeo = track(new THREE.PlaneGeometry(1400, 2600));
  groundGeo.rotateX(-Math.PI / 2);
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.position.set(0, 0, -760);
  scene.add(ground);

  // ---------- Ville : tours de serveurs ----------
  const towerCount = mobile ? 170 : 330;
  const towerGeo = track(new THREE.BoxGeometry(1, 1, 1));
  towerGeo.translate(0, 0.5, 0);
  const towerMat = track(
    new THREE.ShaderMaterial({
      uniforms: {
        uTime,
        uFog: { value: fogRaw },
        uDens: { value: FOG_DENSITY },
        uBase: { value: rgb("#0a2140") },
        uGreen: { value: green },
        uGold: { value: gold },
      },
      vertexShader: /* glsl */ `
        varying vec3 vW; varying vec3 vN; varying float vDepth; varying vec2 vSeed;
        void main(){
          vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
          vW = wp.xyz; vN = normal; vSeed = instanceMatrix[3].xz;
          vec4 mv = viewMatrix * wp;
          vDepth = -mv.z;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */ `
        precision highp float;
        uniform float uTime; uniform vec3 uFog; uniform float uDens;
        uniform vec3 uBase; uniform vec3 uGreen; uniform vec3 uGold;
        varying vec3 vW; varying vec3 vN; varying float vDepth; varying vec2 vSeed;
        float h21(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        void main(){
          float top = step(0.5, vN.y);
          float u = abs(vN.x) > 0.5 ? vW.z : vW.x;
          vec2 g = vec2(u / 2.6, vW.y / 3.4);
          vec2 id = floor(g); vec2 f = fract(g);
          // Graine arrondie : une valeur interpolée n'est jamais parfaitement constante,
          // et le hash (sin) amplifierait cette erreur en bruit pixel par pixel.
          float sd = h21(floor(vSeed * 4.0 + 0.5) * 0.0371);
          float r = h21(id + sd * 91.7);
          float lit = step(0.68, r);
          float win = step(0.22, f.x) * step(f.x, 0.78) * step(0.3, f.y) * step(f.y, 0.7);
          float flick = 0.8 + 0.2 * sin(uTime * 1.3 + r * 40.0);
          vec3 wc = mix(uGreen, uGold, step(0.9, h21(id + 3.7)));
          vec3 col = uBase * (0.7 + 0.5 * clamp(vW.y / 70.0, 0.0, 1.0));
          col *= mix(0.72, 1.0, abs(vN.x));
          col = mix(col, uBase * 1.7, top);
          col += (1.0 - top) * win * lit * wc * flick * 0.9;
          col += uGreen * 0.05 * smoothstep(0.0, 4.0, vW.y) * (1.0 - smoothstep(4.0, 12.0, vW.y));
          float fogF = 1.0 - exp(-uDens * uDens * vDepth * vDepth);
          col = mix(col, uFog, clamp(fogF, 0.0, 1.0));
          gl_FragColor = vec4(col, 1.0);
        }`,
    })
  );
  const towers = new THREE.InstancedMesh(towerGeo, towerMat, towerCount);
  towers.frustumCulled = false;
  const m = new THREE.Matrix4();
  for (let i = 0; i < towerCount; i++) {
    const side = R() < 0.5 ? -1 : 1;
    const z = 30 - R() * (30 - CITY_END);
    const x = side * (13 + Math.pow(R(), 1.4) * 120);
    const w = 5 + R() * 11;
    const d = 5 + R() * 11;
    // Plus hautes au cœur de la ville, plus basses aux abords.
    const core = smoothstep(-80, -420, z) * (1 - smoothstep(-560, -780, z) * 0.6);
    const h = 8 + Math.pow(R(), 1.8) * (30 + core * 90);
    m.makeScale(w, h, d);
    m.setPosition(x, 0, z);
    towers.setMatrixAt(i, m);
  }
  towers.instanceMatrix.needsUpdate = true;
  scene.add(towers);

  // ---------- Réseau : nœuds, liens, paquets de données ----------
  const sprite = track(softSprite());
  const nodeCount = mobile ? 46 : 90;
  const nodes: THREE.Vector3[] = [];
  for (let i = 0; i < nodeCount; i++) {
    nodes.push(
      new THREE.Vector3(
        (R() - 0.5) * 150,
        24 + R() * 62,
        -150 - R() * 520
      )
    );
  }
  const edgeKey = new Set<string>();
  const edges: [number, number][] = [];
  nodes.forEach((a, i) => {
    const near = nodes
      .map((b, j) => ({ j, d: a.distanceTo(b) }))
      .filter((o) => o.j !== i && o.d < 120)
      .sort((p, q) => p.d - q.d)
      .slice(0, 2);
    near.forEach(({ j }) => {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (!edgeKey.has(key)) {
        edgeKey.add(key);
        edges.push([i, j]);
      }
    });
  });
  const linePos = new Float32Array(edges.length * 6);
  edges.forEach(([a, b], i) => {
    nodes[a].toArray(linePos, i * 6);
    nodes[b].toArray(linePos, i * 6 + 3);
  });
  const lineGeo = track(new THREE.BufferGeometry());
  lineGeo.setAttribute("position", new THREE.BufferAttribute(linePos, 3));
  const lineMat = track(
    new THREE.LineBasicMaterial({
      color: "#4ade9a",
      transparent: true,
      opacity: 0.32,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  scene.add(new THREE.LineSegments(lineGeo, lineMat));

  const nodePos = new Float32Array(nodeCount * 3);
  nodes.forEach((n, i) => n.toArray(nodePos, i * 3));
  const nodeGeo = track(new THREE.BufferGeometry());
  nodeGeo.setAttribute("position", new THREE.BufferAttribute(nodePos, 3));
  const nodeMat = track(
    new THREE.PointsMaterial({
      map: sprite,
      color: "#7dffc0",
      size: 5.5,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  scene.add(new THREE.Points(nodeGeo, nodeMat));

  const pulseCount = mobile ? 24 : 56;
  const pulseEdge = new Int32Array(pulseCount);
  const pulseT = new Float32Array(pulseCount);
  const pulseSpeed = new Float32Array(pulseCount);
  for (let i = 0; i < pulseCount; i++) {
    pulseEdge[i] = Math.floor(R() * edges.length);
    pulseT[i] = R();
    pulseSpeed[i] = 0.25 + R() * 0.45;
  }
  const pulsePos = new Float32Array(pulseCount * 3);
  const pulseGeo = track(new THREE.BufferGeometry());
  pulseGeo.setAttribute("position", new THREE.BufferAttribute(pulsePos, 3));
  const pulseMat = track(
    new THREE.PointsMaterial({
      map: sprite,
      color: "#f5b82e",
      size: 4.2,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  const pulses = new THREE.Points(pulseGeo, pulseMat);
  pulses.frustumCulled = false;
  scene.add(pulses);

  // ---------- Particules de données qui montent ----------
  const dustCount = mobile ? 260 : 620;
  const dustPos = new Float32Array(dustCount * 3);
  const dustSeed = new Float32Array(dustCount);
  for (let i = 0; i < dustCount; i++) {
    dustPos.set([(R() - 0.5) * 220, R() * 90, 30 - R() * 820], i * 3);
    dustSeed[i] = R();
  }
  const dustGeo = track(new THREE.BufferGeometry());
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
  dustGeo.setAttribute("aSeed", new THREE.BufferAttribute(dustSeed, 1));
  const dustMat = track(
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime,
        uScale,
        uFog: { value: fogRaw },
        uDens: { value: FOG_DENSITY },
        uGreen: { value: green },
        uGold: { value: gold },
      },
      vertexShader: /* glsl */ `
        uniform float uTime; uniform float uScale;
        attribute float aSeed;
        varying float vA; varying float vDepth; varying float vSeed;
        void main(){
          vec3 p = position;
          p.y = mod(p.y + uTime * (2.5 + aSeed * 5.0), 90.0);
          vec4 mv = viewMatrix * modelMatrix * vec4(p, 1.0);
          vDepth = -mv.z; vSeed = aSeed;
          vA = smoothstep(0.0, 10.0, p.y) * (1.0 - smoothstep(60.0, 90.0, p.y));
          gl_PointSize = clamp((0.45 + aSeed * 0.7) * uScale / max(vDepth, 1.0), 1.0, 14.0);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */ `
        precision highp float;
        uniform vec3 uGreen; uniform vec3 uGold; uniform float uDens;
        varying float vA; varying float vDepth; varying float vSeed;
        void main(){
          float d = length(gl_PointCoord - 0.5);
          float a = smoothstep(0.5, 0.0, d) * vA;
          float fogF = 1.0 - exp(-uDens * uDens * vDepth * vDepth);
          a *= (1.0 - clamp(fogF, 0.0, 1.0)) * 0.9;
          vec3 c = mix(uGreen, uGold, step(0.86, vSeed));
          gl_FragColor = vec4(c, a);
        }`,
    })
  );
  const dust = new THREE.Points(dustGeo, dustMat);
  dust.frustumCulled = false;
  scene.add(dust);

  // ---------- Vidéosurveillance : poteaux et cônes de balayage ----------
  const poleMat = track(new THREE.MeshBasicMaterial({ color: "#0e2a4d" }));
  const poleGeo = track(new THREE.BoxGeometry(0.7, 15, 0.7));
  poleGeo.translate(0, 7.5, 0);
  const headGeo = track(new THREE.BoxGeometry(2.2, 1.2, 1.2));
  const ledMat = track(new THREE.MeshBasicMaterial({ color: "#4ade9a" }));
  const coneH = 34;
  const coneGeo = track(new THREE.ConeGeometry(7, coneH, 28, 1, true));
  coneGeo.translate(0, -coneH / 2, 0);
  const coneMat = track(
    new THREE.MeshBasicMaterial({
      color: "#4ade9a",
      transparent: true,
      opacity: 0.1,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
  );
  const cams: { cone: THREE.Mesh; phase: number; base: number }[] = [];
  const camSlots = [
    [-12, -330],
    [12, -360],
    [-12, -395],
    [12, -425],
    [-12, -460],
    [12, -490],
  ];
  camSlots.forEach(([x, z], i) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.add(new THREE.Mesh(poleGeo, poleMat));
    const head = new THREE.Mesh(headGeo, poleMat);
    head.position.y = 15.4;
    g.add(head);
    const led = new THREE.Mesh(track(new THREE.SphereGeometry(0.28, 8, 8)), ledMat);
    led.position.set(0, 15.4, x < 0 ? 0.7 : 0.7);
    g.add(led);
    const cone = new THREE.Mesh(coneGeo, coneMat);
    cone.position.y = 15.2;
    g.add(cone);
    scene.add(g);
    cams.push({ cone, phase: i * 1.3, base: x < 0 ? -0.55 : 0.55 });
  });

  // ---------- Caméra : trajet continu verrouillé au défilement ----------
  const posCurve = new THREE.CatmullRomCurve3(
    keyframes.map((k) => new THREE.Vector3(...k.pos)),
    false,
    "centripetal"
  );
  const lookCurve = new THREE.CatmullRomCurve3(
    keyframes.map((k) => new THREE.Vector3(...k.look)),
    false,
    "centripetal"
  );

  const uOf = (p: number) => {
    if (p <= stops[0]) return 0;
    for (let i = 0; i < stops.length - 1; i++) {
      if (p <= stops[i + 1]) {
        const f = (p - stops[i]) / (stops[i + 1] - stops[i]);
        return (i + f) / (stops.length - 1);
      }
    }
    return 1;
  };

  let targetU = 0;
  let curU = 0;
  let targetSide = -1;
  let curSide = -1;
  let px = 0;
  let py = 0;
  let curPx = 0;
  let curPy = 0;
  let width = 1;
  let height = 1;
  let quality = 1;
  let lastT = -1;
  const maxDpr = mobile ? 1.25 : 1.5;
  const tmpP = new THREE.Vector3();
  const tmpL = new THREE.Vector3();
  const tmpA = new THREE.Vector3();
  const tmpB = new THREE.Vector3();

  const applySize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr) * quality;
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.fov = camera.aspect < 0.9 ? 62 : 48;
    camera.updateProjectionMatrix();
    uScale.value = renderer.domElement.height / (2 * Math.tan((camera.fov * Math.PI) / 360));
  };

  return {
    setProgress(p, side) {
      targetU = uOf(Math.min(1, Math.max(0, p)));
      targetSide = side;
    },
    setPointer(x, y) {
      px = x;
      py = y;
    },
    resize(w, h) {
      width = Math.max(1, w);
      height = Math.max(1, h);
      applySize();
    },
    setQuality(q) {
      quality = Math.min(1, Math.max(0.55, q));
      applySize();
    },
    render(t) {
      const dt = lastT < 0 ? 0.016 : Math.min(0.1, t - lastT);
      lastT = t;
      uTime.value = t;

      // Amorti de la caméra : le monde suit la page sans à-coup.
      const k = 1 - Math.exp(-dt * 7);
      curU += (targetU - curU) * k;
      curSide += (targetSide - curSide) * (1 - Math.exp(-dt * 3.5));
      curPx += (px - curPx) * (1 - Math.exp(-dt * 4));
      curPy += (py - curPy) * (1 - Math.exp(-dt * 4));

      posCurve.getPoint(curU, tmpP);
      lookCurve.getPoint(curU, tmpL);
      camera.position.set(
        tmpP.x + curPx * 2.2 + Math.sin(t * 0.35) * 0.6,
        tmpP.y + curPy * 1.2 + Math.sin(t * 0.5) * 0.35,
        tmpP.z
      );
      camera.lookAt(tmpL);
      camera.rotateY(-curPx * 0.015);
      camera.rotateX(curPy * 0.01);

      // Le sujet se place du côté opposé au texte.
      if (!mobile && width > 900) {
        camera.setViewOffset(width, height, curSide * width * 0.1, 0, width, height);
      } else {
        camera.clearViewOffset();
      }

      // Paquets de données qui circulent sur les liens.
      for (let i = 0; i < pulseCount; i++) {
        pulseT[i] += dt * pulseSpeed[i];
        if (pulseT[i] >= 1) {
          pulseT[i] = 0;
          pulseEdge[i] = Math.floor(Math.random() * edges.length);
        }
        const [a, b] = edges[pulseEdge[i]];
        tmpA.copy(nodes[a]);
        tmpB.copy(nodes[b]);
        tmpA.lerp(tmpB, pulseT[i]).toArray(pulsePos, i * 3);
      }
      pulseGeo.attributes.position.needsUpdate = true;

      // Caméras de surveillance : balayage lent.
      for (const c of cams) {
        c.cone.rotation.z = c.base + Math.sin(t * 0.7 + c.phase) * 0.45;
        c.cone.rotation.x = Math.sin(t * 0.5 + c.phase * 0.7) * 0.25;
      }

      stars.position.copy(camera.position);
      renderer.render(scene, camera);
    },
    dispose() {
      disposables.forEach((d) => d.dispose());
      towers.dispose();
      renderer.dispose();
    },
  };
}
