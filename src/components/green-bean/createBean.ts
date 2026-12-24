// The bean itself: shape, surface and light. No outside files; everything is computed here.
import * as THREE from "three";

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// Half sizes, relative to the half length. y is the long axis, +z is the flat side.
const WIDTH = 0.71,
  BACK = 0.54,
  FRONT = 0.27;
const crease = (y: number) =>
  0.045 * Math.sin(y * 2.7 + 0.5) + 0.011 * Math.sin(y * 9 + 1) + 0.005 * Math.sin(y * 23 + 2);

// Point of the surface in the direction (x, y, z). `out` also gets the distance to the crease and how much it is on the flat side.
function surface(x: number, y: number, z: number, out: number[]) {
  const len = Math.hypot(x, y, z);
  x /= len;
  y /= len;
  z /= len;
  const n = 2 + 0.9 * smooth(0, 0.35, z),
    depth = z > 0 ? FRONT : BACK;
  const r =
    ((Math.abs(x / WIDTH) ** 2.25 + Math.abs(y) ** 2.25) ** (n / 2.25) +
      (Math.abs(z) / depth) ** n) **
    (-1 / n);
  let X = x * r,
    Y = y * r,
    Z = z * r;
  X *= 1 + 0.045 * Y; // one end a little wider
  X += 0.02 * Y * Y; // slight bend
  const lump =
    Math.sin(X * 5.1 + Y * 2.3) * Math.sin(Y * 4.3 + Z * 3.1 + 1) +
    0.6 * Math.sin(Y * 7.7 - X * 4.9 + 2) * Math.cos(Z * 6 + X * 5);
  const k = 1 + 0.007 * lump;
  X *= k;
  Y *= k;
  Z *= k;
  const flat = smooth(-0.12, 0.3, z),
    u = X - crease(Y);
  const gap = 0.021 + 0.007 * Math.sin(Y * 5 + 1) + 0.004 * Math.sin(Y * 17); // it opens and closes along the way
  const cut = 0.125 * (0.85 + 0.2 * Math.sin(Y * 6 + 2)) * Math.exp(-((u / gap) ** 2)); // the narrow cleft
  const roll = 0.07 * Math.exp(-Math.abs(u) / 0.15); // both lobes roll into it
  Z -= flat * (cut + roll);
  Y -= flat * (cut + roll) * 0.45 * Y * Math.abs(Y); // notch at the tips
  out[0] = X;
  out[1] = Y;
  out[2] = Z;
  out[3] = u;
  out[4] = flat;
}

function geometry() {
  const g = new THREE.BoxGeometry(2, 2, 2, 180, 120, 64);
  const pos = g.attributes.position,
    nor = g.attributes.normal,
    info = new Float32Array(pos.count * 2);
  const p: number[] = [],
    a: number[] = [],
    b: number[] = [],
    e = 0.002,
    c = new THREE.Vector3(),
    d = new THREE.Vector3(),
    s = new THREE.Vector3(),
    t = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    d.set(x * (0.3 + 0.7 * x * x), pos.getY(i), pos.getZ(i)).normalize(); // more triangles near the crease
    s.set(Math.abs(d.x) < 0.9 ? 1 : 0, Math.abs(d.x) < 0.9 ? 0 : 1, 0)
      .cross(d)
      .normalize();
    t.crossVectors(d, s);
    surface(d.x, d.y, d.z, p);
    surface(d.x + s.x * e, d.y + s.y * e, d.z + s.z * e, a);
    surface(d.x + t.x * e, d.y + t.y * e, d.z + t.z * e, b);
    pos.setXYZ(i, p[0], p[1], p[2]);
    c.set(a[0] - p[0], a[1] - p[1], a[2] - p[2])
      .cross(s.set(b[0] - p[0], b[1] - p[1], b[2] - p[2]))
      .normalize();
    nor.setXYZ(i, c.x, c.y, c.z);
    info[i * 2] = p[3];
    info[i * 2 + 1] = p[4];
  }
  g.setAttribute("info", new THREE.BufferAttribute(info, 2));
  return g;
}

// Colour and relief of the skin, per pixel. Noise returns its slope too, so the relief stays sharp at any size.
const NOISE = `
varying vec3 vP; varying vec2 vInfo;
uniform mat3 normalMatrix;
vec3 gNormal; float gRough, gShade;
float hash(vec3 p){ uvec3 q=uvec3(ivec3(p)+512)*uvec3(1597334673u,3812015801u,2798796415u); uint n=(q.x^q.y^q.z)*1597334673u; n^=n>>15; n*=2246822519u; return float(n>>8)/16777215.; }
vec4 noise(vec3 x){
  vec3 i=floor(x), f=fract(x), u=f*f*f*(f*(f*6.-15.)+10.), du=30.*f*f*(f*(f-2.)+1.);
  float a=hash(i),b=hash(i+vec3(1,0,0)),c=hash(i+vec3(0,1,0)),d=hash(i+vec3(1,1,0)),
        e=hash(i+vec3(0,0,1)),g=hash(i+vec3(1,0,1)),h=hash(i+vec3(0,1,1)),k=hash(i+vec3(1,1,1));
  float k1=b-a,k2=c-a,k3=e-a,k4=a-b-c+d,k5=a-c-e+h,k6=a-b-e+g,k7=-a+b+c-d+e-g-h+k;
  return vec4(a+k1*u.x+k2*u.y+k3*u.z+k4*u.x*u.y+k5*u.y*u.z+k6*u.z*u.x+k7*u.x*u.y*u.z,
    du*vec3(k1+k4*u.y+k6*u.z+k7*u.y*u.z, k2+k5*u.z+k4*u.x+k7*u.z*u.x, k3+k6*u.x+k5*u.y+k7*u.x*u.y));
}
// tilted, so the grid of the noise never lines up with the bean
const mat3 TILT=mat3(.36,.48,-.8,-.8,.6,0.,.48,.64,.6);
vec4 scaled(vec3 p, vec3 s){ vec4 n=noise(TILT*(p*s)+7.3); return vec4(n.x-.5, (n.yzw*TILT)*s); }
vec3 srgb(float r,float g,float b){ return pow(vec3(r,g,b)/255., vec3(2.2)); }
`;
const SURFACE = `
{
  vec3 p=vP; float u=vInfo.x, flat_=vInfo.y;
  float px=length(fwidth(p));                       // detail smaller than a pixel fades out
  vec4 big=scaled(p,vec3(2.6)), mid=scaled(p,vec3(7.)), sml=scaled(p,vec3(19.)), fin=scaled(p,vec3(47.));
  float fade=1.-smoothstep(.004,.016,px);
  vec4 grain=scaled(p,vec3(95.,60.,95.))*fade, spark=scaled(p,vec3(170.))*(1.-smoothstep(.002,.009,px));
  // silver skin: covers most of the bean, with torn edges
  vec4 cover=big+.3*mid+.13*sml+.06*fin;
  float t=cover.x+.27+.08*flat_, w=.018+px;
  float skin=smoothstep(-w,w,t), rim=exp(-pow(t/.03,2.));
  // papery creases, mostly on the flat side and running away from the cleft
  vec4 wr=scaled(p+.05*mid.yzw/7.,vec3(4.5,13.,6.));
  float ridge=1.-smoothstep(0.,.13,abs(wr.x));
  float near=exp(-abs(u)/.05)*flat_, deep=exp(-pow(u/.022,2.))*flat_;

  vec3 bare=mix(srgb(134.,146.,124.),srgb(150.,159.,136.),smoothstep(-.35,.35,big.x+.5*mid.x));
  vec3 paper=mix(srgb(160.,170.,143.),srgb(186.,190.,164.),smoothstep(-.45,.45,big.x+.5*mid.x+.5*sml.x));
  paper=mix(paper,srgb(158.,170.,131.),.5*flat_*smoothstep(-.1,.3,-big.x+.4*mid.x));
  paper*=1.+.3*grain.x+.14*fin.x;
  paper+=.13*smoothstep(.2,.42,spark.x);
  bare*=1.+.14*fin.x+.08*grain.x;
  vec3 c=mix(bare,paper,skin);
  c=mix(c,srgb(205.,196.,158.),.35*rim*skin);
  c*=1.-.1*ridge*skin*(.3+.7*flat_);
  c=mix(c,srgb(196.,163.,104.),near*clamp(.6+1.1*sml.x+.5*mid.x,0.,1.));
  diffuseColor.rgb=c;
  gRough=mix(.4,.6,skin)-.12*skin*smoothstep(.1,.4,spark.x);
  gShade=(1.-.62*deep)*(1.-.22*exp(-abs(u)/.07)*flat_);

  vec3 slope=skin*(.0013*grain.yzw+.0016*fin.yzw+.0022*sml.yzw)+.0012*sml.yzw+.008*mid.yzw
    +cover.yzw*rim*.03+wr.yzw*ridge*sign(wr.x)*.008*skin*(.25+.75*flat_);
  vec3 n=normalize(vN);
  gNormal=normalize(normalMatrix*normalize(n-(slope-dot(slope,n)*n)));
}
`;

function material() {
  const m = new THREE.MeshStandardMaterial({ roughness: 0.75, metalness: 0 });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader
      .replace(
        "#include <common>",
        "#include <common>\nattribute vec2 info; varying vec3 vP; varying vec3 vN; varying vec2 vInfo;",
      )
      .replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nvP=position; vN=normal; vInfo=info;",
      );
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vN;" + NOISE)
      .replace("#include <color_fragment>", SURFACE)
      .replace("#include <roughnessmap_fragment>", "float roughnessFactor=gRough;")
      .replace("#include <normal_fragment_maps>", "normal=gNormal;")
      .replace(
        "#include <aomap_fragment>",
        `reflectedLight.indirectDiffuse*=gShade; reflectedLight.indirectSpecular*=gShade*gShade;
        reflectedLight.directDiffuse*=mix(1.,gShade,.7); reflectedLight.directSpecular*=gShade;`,
      );
  };
  return m;
}

// A small photo studio: a large soft window, a weaker one on the other side and a pale table. Only used as reflected light.
function studio(renderer: THREE.WebGLRenderer) {
  const s = new THREE.Scene();
  s.background = new THREE.Color(0.13, 0.14, 0.14);
  const panel = (w: number, h: number, power: number, x: number, y: number, z: number) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(power, power * 0.98, power * 0.94),
        side: THREE.DoubleSide,
      }),
    );
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    s.add(m);
  };
  panel(6, 6, 5, -5, 5, 4);
  panel(3, 6, 2.2, 6, 1, 1);
  panel(5, 2, 3, 1, 4, -6);
  panel(12, 12, 0.35, 0, -6, 0);
  const gen = new THREE.PMREMGenerator(renderer),
    tex = gen.fromScene(s, 0.03).texture;
  gen.dispose();
  return tex;
}

export function createBean() {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const environment = studio(renderer);
  scene.environment = environment;
  scene.environmentIntensity = 0.72;
  const sun = new THREE.DirectionalLight(0xfff3df, 2.6);
  sun.position.set(-3, 3.2, 3);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, {
    left: -1.2,
    right: 1.2,
    top: 1.2,
    bottom: -1.2,
    near: 1,
    far: 9,
  });
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.normalBias = 0.012;
  sun.shadow.bias = -0.0006;
  sun.shadow.radius = 3;
  scene.add(sun);
  const bean = new THREE.Mesh(geometry(), material());
  bean.castShadow = bean.receiveShadow = true;
  scene.add(bean);
  const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 50);

  const spin = new THREE.Quaternion();
  const up = new THREE.Vector3(0, 1, 0);
  const right = new THREE.Vector3(1, 0, 0);
  bean.quaternion.setFromEuler(new THREE.Euler(-0.3, 0.35, -0.5)); // the pose of green-bean.webp

  return {
    canvas: renderer.domElement,
    // Radians, around the axes of the screen: any direction works from any position
    turn(x: number, y: number) {
      bean.quaternion
        .premultiply(spin.setFromAxisAngle(up, x))
        .premultiply(spin.setFromAxisAngle(right, y))
        .normalize();
    },
    draw(size: number) {
      renderer.setSize(size, size, false);
      camera.position.z = 1.2 / Math.tan((camera.fov * Math.PI) / 360);
      renderer.render(scene, camera);
    },
    dispose() {
      bean.geometry.dispose();
      bean.material.dispose();
      environment.dispose();
      renderer.dispose();
    },
  };
}

export type Bean = ReturnType<typeof createBean>;
