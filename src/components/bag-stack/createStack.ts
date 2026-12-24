// The stack of bags: shape, jute, light and movement. No outside files; everything is computed here.
// Units are meters. An empty bag of Papua New Guinea is 102–107 x 53.5–61 cm (CREDITS.md). Full, the cloth
// goes around the coffee: about 90 x 47 cm, and 21 cm high under other bags. That part is an estimate.
import * as THREE from "three";

const LENGTH = 0.9,
  WIDTH = 0.47,
  PITCH = 0.21; // PITCH: height of a layer, bags press on each other
const BASE_H = 0.13,
  PER_LAYER = 5,
  PER_STACK = 25,
  GAP = 2.08;
const DEEP = 0.68; // half the depth of a stack
const MAX = 50;

const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const random = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// Five bags to a layer, three across and two along. The next layer is turned, so the bags lock together.
type Bag = {
  stack: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  tilt: number;
  kind: number;
  tint: number;
  p: number;
  wait: number;
  on: boolean;
  slot: number;
  mesh?: THREE.InstancedMesh;
}; // p: 0 is away, 1 has landed

function places() {
  const r = random(7),
    list: Bag[] = [];
  for (let i = 0; i < MAX; i++) {
    const layer = Math.floor((i % PER_STACK) / PER_LAYER),
      n = i % PER_LAYER,
      side = layer % 2 ? -1 : 1;
    const along = side > 0 ? n < 2 : n > 2,
      k = side > 0 ? (along ? n : n - 2) : along ? n - 3 : n;
    list.push({
      stack: Math.floor(i / PER_STACK),
      x: (along ? (k - 0.5) * LENGTH : (k - 1) * WIDTH * 1.13) + (r() - 0.5) * 0.022,
      y: BASE_H + 0.1 + layer * PITCH,
      z: side * (along ? 0.46 : -0.235) + (r() - 0.5) * 0.022,
      yaw: (along ? 0 : Math.PI / 2) + (r() - 0.5) * 0.07,
      tilt: (r() - 0.5) * 0.03,
      kind: Math.floor(r() * KINDS),
      tint: r(),
      p: 0,
      wait: 0,
      on: false,
      slot: 0,
    });
  }
  return list;
}

const KINDS = 4;
function bagGeometry(seed: number) {
  const r = random(seed * 97 + 5),
    A = 64,
    B = 48,
    pos: number[] = [],
    uv: number[] = [],
    shade: number[] = [],
    index: number[] = [];
  const p = Array.from({ length: 8 }, () => r() * 6.28),
    bend = (r() - 0.5) * 0.03;
  for (let i = 0; i <= A; i++) {
    const s = Math.sin((i / A - 0.5) * Math.PI) * 0.35 + (i / A - 0.5) * 1.3,
      a = Math.abs(s); // more rings near the ends
    const full = Math.pow(1 - Math.pow(Math.min(1, a / 0.93), 2.8), 0.56); // 0 at the seam, 1 in the middle
    const H = a > 0.995 ? 0.0005 : 0.005 + 0.112 * full,
      W = 0.212 + 0.024 * full + 0.014 * smooth(0.86, 1, a);
    for (let j = 0; j <= B; j++) {
      const t = (j / B) * 2 * Math.PI - Math.PI / 2,
        c = Math.cos(t),
        q = Math.sin(t),
        n = 2 + 0.7 * full + (q < 0 ? 0.8 * full : 0);
      let z = W * Math.sign(c) * Math.abs(c) ** (2 / n),
        y = H * Math.sign(q) * Math.abs(q) ** (2 / n);
      const x = (s * LENGTH) / 2;
      const lump =
        Math.sin(x * 11 + p[0]) * Math.sin(z * 15 + p[1]) +
        0.6 * Math.sin(x * 23 + z * 9 + p[2]) * Math.sin(z * 27 + p[3]);
      const pull = full * Math.exp(-(((a - 0.84) / 0.13) ** 2)); // creases that run out of the seam
      const crease = Math.sin(z * 62 + p[4] + 2 * Math.sin(x * 9)) + 0.6 * Math.sin(z * 103 + p[5]);
      const k = 1 + full * 0.055 * lump + pull * 0.075 * crease;
      y *= k;
      z *= 1 + full * 0.018 * Math.sin(x * 17 + p[6] + q * 2);
      z += bend * (s * s - 0.4);
      y += (1 - full) * 0.012 * Math.sin(z * 14 + p[7] + s) - (1 - full) * 0.018;
      pos.push(x, y, z);
      uv.push(x / 0.12, (j / B) * 10);
      shade.push(0.42 + 0.58 * smooth(-0.09, 0.075, y));
    }
  }
  for (let i = 0; i < A; i++)
    for (let j = 0; j < B; j++) {
      const a = i * (B + 1) + j,
        b = a + B + 1;
      index.push(a, b, a + 1, b, b + 1, a + 1);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute("shade", new THREE.Float32BufferAttribute(shade, 1));
  g.setIndex(index);
  g.computeVertexNormals();
  const N = g.attributes.normal; // close the line where the cloth meets itself
  for (let i = 0; i <= A; i++) {
    const a = i * (B + 1),
      b = a + B,
      v = new THREE.Vector3(
        N.getX(a) + N.getX(b),
        N.getY(a) + N.getY(b),
        N.getZ(a) + N.getZ(b),
      ).normalize();
    N.setXYZ(a, v.x, v.y, v.z);
    N.setXYZ(b, v.x, v.y, v.z);
  }
  return g;
}

const canvas = (w: number, h: number) =>
  Object.assign(document.createElement("canvas"), { width: w, height: h });
// Woven jute: 24 threads each way in 12 cm. A little thicker than real, or it would not be seen.
function weave() {
  const S = 384,
    T = 24,
    r = random(3),
    col = canvas(S, S),
    bump = canvas(S, S),
    cx = col.getContext("2d")!,
    bx = bump.getContext("2d")!;
  const c = cx.createImageData(S, S),
    b = bx.createImageData(S, S),
    tone = [0, 1].map(() => Array.from({ length: T }, () => r())),
    wide = [0, 1].map(() => Array.from({ length: T }, () => 0.8 + 0.4 * r()));
  for (let y = 0; y < S; y++)
    for (let x = 0; x < S; x++) {
      const u = (x / S) * T,
        v = (y / S) * T,
        i = Math.floor(u),
        j = Math.floor(v),
        over = (i + j) % 2;
      const across = Math.sin(Math.PI * (over ? u - i : v - j)),
        along = Math.sin(Math.PI * (over ? v - j : u - i));
      const h = Math.min(1, across * wide[over][over ? i : j]) ** 0.7 * (0.45 + 0.55 * along),
        fibre = r();
      const l = (0.44 + 0.56 * h) * (0.88 + 0.15 * tone[over][over ? i : j]) * (0.9 + 0.2 * fibre),
        o = (y * S + x) * 4;
      c.data[o] = 226 * l;
      c.data[o + 1] = 199 * l;
      c.data[o + 2] = 156 * l;
      c.data[o + 3] = 255;
      b.data[o] = b.data[o + 1] = b.data[o + 2] = 255 * (h * 0.9 + fibre * 0.1);
      b.data[o + 3] = 255;
    }
  cx.putImageData(c, 0, 0);
  bx.putImageData(b, 0, 0);
  return [col, bump].map((e, k) => {
    const t = new THREE.CanvasTexture(e);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 8;
    if (!k) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  });
}
// What is printed on the bag. Nothing here that a real exporter would have to prove.
function print(serif: string, sans: string) {
  const e = canvas(1024, 616),
    c = e.getContext("2d")!;
  c.fillStyle = "#fff";
  c.textAlign = "center";
  c.font = `500 168px ${serif}`;
  c.fillText("Arokanu", 512, 250);
  c.fillRect(212, 298, 600, 7);
  c.font = `600 62px ${sans}`;
  c.fillText("GREEN COFFEE", 512, 388);
  c.font = `600 62px ${sans}`;
  c.fillText("60 KG", 512, 470);
  const t = new THREE.CanvasTexture(e);
  t.anisotropy = 8;
  return t;
}

type Fonts = [serif: string, sans: string];
function jute(fonts: Fonts) {
  const [map, bumpMap] = weave(),
    ink = print(...fonts),
    m = new THREE.MeshStandardMaterial({ map, bumpMap, bumpScale: 1.6, roughness: 0.95 });
  m.onBeforeCompile = (s) => {
    s.uniforms.ink = { value: ink };
    s.vertexShader = s.vertexShader
      .replace(
        "#include <common>",
        "#include <common>\nattribute float shade; varying float vShade; varying vec3 vBag;",
      )
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvShade=shade; vBag=position;");
    s.fragmentShader = s.fragmentShader
      .replace(
        "#include <common>",
        "#include <common>\nuniform sampler2D ink; varying float vShade; varying vec3 vBag;",
      )
      .replace(
        "#include <map_fragment>",
        `
        vec3 cloth=texture2D(map,vMapUv).rgb;
        float dirt=texture2D(map,vMapUv*.043+.31).g+texture2D(map,vMapUv*.017).g;
        cloth*=.86+.2*dirt;
        vec2 at=vec2(vBag.x,.035-vBag.z)/vec2(.62,.373)+.5;
        float mark=texture2D(ink,at).r*step(0.,at.x)*step(at.x,1.)*step(0.,at.y)*step(at.y,1.)*smoothstep(.0,.03,vBag.y);
        float worn=smoothstep(.12,.5,cloth.g*1.5);                        // ink catches the top of the threads
        cloth=mix(cloth,cloth*vec3(.1,.2,.19)+vec3(.002,.008,.008),mark*(.6+.35*worn));
        float e=abs(abs(vBag.x)-.372), dash=step(.35,fract(vBag.z*42.));    // the seam
        cloth=mix(cloth,vec3(.62,.55,.42),(1.-smoothstep(.0022,.0042,e))*dash*.8);
        diffuseColor.rgb*=cloth;`,
      )
      .replace(
        "#include <aomap_fragment>",
        "reflectedLight.indirectDiffuse*=vShade; reflectedLight.directDiffuse*=mix(1.,vShade,.35);",
      );
  };
  return { material: m, textures: [map, bumpMap, ink] };
}

function platform() {
  const parts: number[][] = [],
    g = new THREE.BoxGeometry(1, 1, 1),
    m = new THREE.MeshStandardMaterial({ roughness: 0.9 }),
    r = random(11);
  for (let i = 0; i < 7; i++) parts.push([1.7, 0.022, 0.14, 0, BASE_H - 0.011, (i - 3) * 0.198]);
  for (const x of [-0.79, 0, 0.79])
    parts.push([0.1, BASE_H - 0.022, 1.32, x, (BASE_H - 0.022) / 2, 0]);
  const mesh = new THREE.InstancedMesh(g, m, parts.length),
    o = new THREE.Object3D();
  parts.forEach(([a, b, c, x, y, z], i) => {
    o.position.set(x, y, z);
    o.scale.set(a, b, c);
    o.updateMatrix();
    mesh.setMatrixAt(i, o.matrix);
    const l = 0.75 + 0.35 * r();
    mesh.setColorAt(i, new THREE.Color(0.3 * l, 0.215 * l, 0.135 * l));
  });
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}

// The fonts are the names of the CSS families, already loaded
export function createStack(fonts: Fonts) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.autoUpdate = false;
  const scene = new THREE.Scene(),
    turntable = new THREE.Group();
  scene.add(turntable);
  scene.add(new THREE.HemisphereLight(0xdfeae6, 0x3a3a2c, 1.25));
  const fill = new THREE.DirectionalLight(0xbfd6d6, 0.55);
  fill.position.set(4, 1.5, 3);
  scene.add(fill);
  const sun = new THREE.DirectionalLight(0xffecd0, 3.3);
  sun.position.set(-2.1, 5.4, 3.6);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, {
    left: -2.5,
    right: 2.5,
    top: 2.5,
    bottom: -2.5,
    near: 1,
    far: 13,
  });
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.normalBias = 0.012;
  sun.shadow.bias = -0.0005;
  sun.shadow.radius = 4;
  scene.add(sun);
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 14),
    new THREE.ShadowMaterial({ opacity: 0.42 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const list = places(),
    { material, textures } = jute(fonts),
    o = new THREE.Object3D();
  const kinds = Array.from({ length: KINDS }, (_, k) => {
    const mesh = new THREE.InstancedMesh(
      bagGeometry(k + 1),
      material,
      list.filter((b) => b.kind === k).length,
    );
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    turntable.add(mesh);
    return { mesh, next: 0 };
  });
  for (const b of list) {
    const k = kinds[b.kind];
    b.mesh = k.mesh;
    b.slot = k.next++;
    const l = 0.86 + 0.2 * b.tint;
    k.mesh.setColorAt(
      b.slot,
      new THREE.Color(l, l * (0.97 + 0.03 * b.tint), l * (0.92 + 0.08 * b.tint)),
    );
  }
  const bases = [platform(), platform()];
  bases[1].position.x = GAP;
  turntable.add(...bases);
  const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 60);
  let count = 0,
    second = 0,
    tall = BASE_H + 0.23,
    yaw = -0.42,
    dirty = true;
  const layersOf = (n: number) => Math.ceil(Math.min(n, PER_STACK) / PER_LAYER);
  const heightOf = (n: number) => BASE_H + 0.03 + layersOf(n) * PITCH;

  function place(b: Bag) {
    if (!b.mesh) return;
    const fall = 1 - Math.min(1, b.p),
      size = smooth(0, 0.22, b.p);
    o.position.set(b.x + b.stack * GAP, b.y + 0.75 * fall * fall, b.z);
    if (b.p <= 0) o.scale.setScalar(0);
    else
      o.scale.set(
        size,
        size * (1 - 0.09 * Math.sin(Math.PI * clamp((b.p - 1) / 0.35, 0, 1))),
        size,
      ); // it gives a little on landing
    o.rotation.set(0, b.yaw, b.tilt + 0.1 * fall);
    o.updateMatrix();
    b.mesh.setMatrixAt(b.slot, o.matrix);
    b.mesh.instanceMatrix.needsUpdate = true;
  }
  list.forEach(place);

  return {
    canvas: renderer.domElement,
    height: heightOf, // meters, for a number of bags
    // Bags come and go one after another. A big order takes under two seconds
    set(n: number, now = false) {
      const from = count;
      count = clamp(Math.round(n), 1, MAX);
      const step = Math.min(0.09, 1.3 / Math.max(1, Math.abs(count - from)));
      list.forEach((b, i) => {
        const on = i < count;
        if (now) {
          b.p = on ? 1.35 : 0;
          b.wait = 0;
          place(b);
        } else if (on && b.p < 1.35 && i >= from) b.wait = (i - from) * step;
        else if (!on && i < from) b.wait = (from - 1 - i) * step * 0.5;
        b.on = on;
      });
      if (now) {
        second = count > PER_STACK ? 1 : 0;
        tall = heightOf(count);
      }
      dirty = true;
    },
    turn(r: number) {
      yaw += r;
      dirty = true;
    },
    // Moves everything by dt seconds. True while something still moves
    step(dt: number) {
      let busy = false;
      for (const b of list) {
        if (b.wait > 0) {
          b.wait -= dt;
          busy = true;
          continue;
        }
        if (b.on ? b.p >= 1.35 : b.p <= 0) continue;
        b.p = b.on ? Math.min(1.35, b.p + dt / 0.42) : Math.max(0, Math.min(1, b.p) - dt / 0.22);
        place(b);
        busy = dirty = true;
      }
      const s = count > PER_STACK ? 1 : 0,
        h = heightOf(count),
        ease = 1 - Math.exp(-5 * dt);
      const follow = (now: number, goal: number) => {
        if (now === goal) return goal;
        busy = dirty = true;
        const next = now + (goal - now) * ease;
        return Math.abs(goal - next) < 0.002 ? goal : next;
      };
      second = follow(second, s);
      tall = follow(tall, h);
      return busy;
    },
    // Draws, and returns where the height mark goes, in pixels
    draw(w: number, h: number, room: number) {
      const c = renderer.domElement,
        pr = renderer.getPixelRatio();
      if (c.width !== Math.floor(w * pr) || c.height !== Math.floor(h * pr))
        renderer.setSize(w, h, false);
      bases[1].visible = second > 0.01;
      bases[1].scale.setScalar(Math.max(0.001, smooth(0, 0.6, second)));
      const half = 0.91 + (second * GAP) / 2,
        wide = Math.hypot(half, DEEP),
        up = Math.max(tall, 0.62),
        el = 0.4;
      turntable.position.set(
        (-Math.cos(yaw) * second * GAP) / 2,
        0,
        (Math.sin(yaw) * second * GAP) / 2,
      );
      turntable.rotation.y = yaw;
      camera.aspect = w / h;
      const k = Math.tan((camera.fov * Math.PI) / 360); // the mark stands in `room`, on the left
      const d =
        Math.max(
          (wide + room / 2) / (k * camera.aspect),
          ((up / 2) * Math.cos(el) + wide * 0.8 * Math.sin(el)) / k,
        ) +
        wide * 0.3;
      camera.position.set(-room / 2, up / 2 + d * Math.sin(el), d * Math.cos(el));
      camera.lookAt(-room / 2, up / 2 + 0.07, 0);
      camera.updateMatrixWorld();
      camera.updateProjectionMatrix();
      if (dirty) {
        renderer.shadowMap.needsUpdate = true;
        dirty = false;
      }
      renderer.render(scene, camera);
      // The mark stands beside the corner that is furthest to the left
      const corner = [
        [half, DEEP],
        [half, -DEEP],
        [-half, DEEP],
        [-half, -DEEP],
      ]
        .map(([x, z]) => [
          x * Math.cos(yaw) + z * Math.sin(yaw),
          z * Math.cos(yaw) - x * Math.sin(yaw),
        ])
        .sort((a, b) => a[0] - b[0])[0];
      const px = (y: number) => {
        const v = new THREE.Vector3(corner[0] - 0.12, y, corner[1]).project(camera);
        return [((v.x + 1) / 2) * w, ((1 - v.y) / 2) * h];
      };
      const [x, bottom] = px(0),
        [, top] = px(tall);
      return { x, top, bottom };
    },
    dispose() {
      scene.traverse((o) => {
        if (!(o instanceof THREE.Mesh)) return;
        o.geometry.dispose();
        o.material.dispose();
      });
      for (const texture of textures) texture.dispose();
      renderer.dispose();
    },
  };
}

export type Stack = ReturnType<typeof createStack>;
