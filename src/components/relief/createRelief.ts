import {
  BufferGeometry,
  Color,
  DoubleSide,
  Float32BufferAttribute,
  LinearSRGBColorSpace,
  Mesh,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  Vector3,
  WebGLRenderer,
} from "three";

// A block of land around Kainantu, cut from the Copernicus DEM GLO-30.
// The file has 256 x 256 heights in meters, from the north-west corner, row by row
const FILE = "/models/kainantu.bin";
const POINTS = 256;
const SIDE = 50.9; // km
const LOWEST = 390; // m
const EXAGGERATION = 3;
const BASE = -1.2; // bottom of the block, in km
const TOWN = { x: -0.445, z: 0, height: 1568 }; // Kainantu, in km from the middle

// Below, inside and above the altitudes of the coffee farms. The legend in
// ReliefSection.module.scss repeats these colors
const LOW = "#2b5254";
const BAND = "#e3d3ae";
const HIGH = "#7f9a96";
const CUT = "#24474a"; // the sides of the block

const up = (meters: number) => ((meters - LOWEST) / 1000) * EXAGGERATION;

// The number of the hex goes to the screen as it is, like a CSS color
const uniform = (hex: string) => ({ value: new Color().setStyle(hex, LinearSRGBColorSpace) });

export async function createRelief() {
  const response = await fetch(FILE);
  if (!response.ok) throw new Error(`${FILE}: ${response.status}`);
  const heights = new Int16Array(await response.arrayBuffer());

  const land = new PlaneGeometry(SIDE, SIDE, POINTS - 1, POINTS - 1).rotateX(-Math.PI / 2);
  const position = land.attributes.position;
  heights.forEach((height, i) => position.setY(i, up(height)));
  land.setAttribute("height", new Float32BufferAttribute(heights, 1));
  land.computeVertexNormals();

  const landMaterial = new ShaderMaterial({
    uniforms: { low: uniform(LOW), band: uniform(BAND), high: uniform(HIGH) },
    vertexShader: `
      attribute float height;
      varying float h;
      varying vec3 n;
      void main() {
        h = height;
        n = normal;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,
    fragmentShader: `
      uniform vec3 low, band, high;
      varying float h;
      varying vec3 n;
      void main() {
        float w = fwidth(h);
        vec3 color = mix(low, band, smoothstep(1300. - w, 1300. + w, h));
        color = mix(color, high, smoothstep(1850. - w, 1850. + w, h));
        // A contour line every 250 m
        float line = abs(fract(h / 250. - .5) - .5) * 250. / max(w, .001);
        color *= 1. - .16 * (1. - clamp(line, 0., 1.));
        float light = max(dot(normalize(n), normalize(vec3(-.6, .65, -.45))), 0.);
        gl_FragColor = vec4(color * (.5 + .72 * light), 1.);
      }`,
  });

  // The cut sides go from the border of the land down to the base
  const last = POINTS - 1;
  const border: number[] = [];
  for (let i = 0; i < last; i++) border.push(i); // north
  for (let i = 0; i < last; i++) border.push(i * POINTS + last); // east
  for (let i = last; i > 0; i--) border.push(last * POINTS + i); // south
  for (let i = last; i >= 0; i--) border.push(i * POINTS); // west
  const corners: number[] = [];
  const top = new Vector3();
  const next = new Vector3();
  for (let i = 1; i < border.length; i++) {
    top.fromBufferAttribute(position, border[i - 1]);
    next.fromBufferAttribute(position, border[i]);
    corners.push(...top, top.x, BASE, top.z, ...next);
    corners.push(...next, top.x, BASE, top.z, next.x, BASE, next.z);
  }
  const cut = new BufferGeometry();
  cut.setAttribute("position", new Float32BufferAttribute(corners, 3));
  const cutMaterial = new ShaderMaterial({
    side: DoubleSide,
    uniforms: { color: uniform(CUT) },
    vertexShader: `
      varying float x;
      void main() {
        x = abs(position.x);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,
    // East and west are a little darker, so the corners can be seen
    fragmentShader: `
      uniform vec3 color;
      varying float x;
      void main() {
        gl_FragColor = vec4(color * (x > ${(SIDE / 2 - 0.01).toFixed(2)} ? .84 : 1.), 1.);
      }`,
  });

  const scene = new Scene();
  scene.add(new Mesh(land, landMaterial), new Mesh(cut, cutMaterial));
  const camera = new PerspectiveCamera(28, 1, 1, 600);
  const renderer = new WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

  const town = new Vector3(TOWN.x, up(TOWN.height), TOWN.z);
  let around = 0; // radians. 0 has the north at the back
  let rise = 0.6; // height of the camera, in radians

  return {
    canvas: renderer.domElement,

    face(radians: number) {
      around = radians;
    },

    turn(sideways: number, upward: number) {
      around += sideways;
      rise = Math.min(1.2, Math.max(0.35, rise + upward)); // never under the land
    },

    // Draws and tells where the town is, as parts of the frame
    draw(width: number, height: number) {
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      // Far enough for the block to fit, whatever the shape of the frame
      const half = Math.tan((camera.fov * Math.PI) / 360);
      const distance = Math.max(41 / (half * camera.aspect), 27 / half);
      camera.position.setFromSphericalCoords(distance, Math.PI / 2 - rise, around);
      camera.lookAt(0, 1.5, 0);
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
      const point = town.clone().project(camera);
      return { x: (point.x + 1) / 2, y: (1 - point.y) / 2 };
    },

    dispose() {
      for (const item of [land, landMaterial, cut, cutMaterial, renderer]) item.dispose();
    },
  };
}

export type ReliefModel = Awaited<ReturnType<typeof createRelief>>;
