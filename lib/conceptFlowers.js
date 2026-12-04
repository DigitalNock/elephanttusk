import * as THREE from 'three';
import { gsap } from './gsap';

/* Three.js bougainvillea (petals + leaves) swaying in the wind.
   Wind gusts follow the speed of the horizontal scroll of `track`.
   Returns a cleanup function. */

const VS = `attribute vec4 aSeed;uniform float uTime,uGust,uLean,uReach;uniform vec2 uAnchor;varying vec2 vUv;varying vec4 vS;
void main(){vUv=uv;vS=aSeed;vec4 lp=instanceMatrix*vec4(position,1.);
float h=clamp(length(lp.xy-uAnchor)/uReach,0.,1.);float t=uTime;
float sw=sin(t*1.2+aSeed.x*6.2831+lp.y*.008+lp.x*.004)*5.+sin(t*2.7+aSeed.x*17.+lp.x*.01)*2.2;
float sv=cos(t*1.5+aSeed.x*6.2831+lp.x*.006)*3.;
float k=(.2+h*1.1)*(1.+uGust*1.6);
lp.x+=sw*k+uLean*h*h*38.;lp.y+=sv*k*.6;
lp.x+=sin(t*3.+aSeed.x*40.)*position.y*2.5*(1.+uGust);
gl_Position=projectionMatrix*viewMatrix*modelMatrix*lp;}`;

const FS = `uniform float uType;varying vec2 vUv;varying vec4 vS;
void main(){float y=vUv.y,x=abs(vUv.x-.5);
float w=uType<.5?.5*pow(sin(3.14159*pow(y,.75)),.75):.3*pow(sin(3.14159*pow(y,.9)),.9);
float a=1.-smoothstep(w-.05,w,x);if(a<.01)discard;vec3 col;
if(uType<.5){vec3 A=vec3(.76,.08,.49),B=vec3(.88,.19,.62),C=vec3(.96,.42,.75),D=vec3(.56,.06,.39);
 col=mix(A,B,vS.y);col=mix(col,C,smoothstep(.78,1.,vS.y)*.8);col=mix(col,D,vS.z*.5);col*=.78+.3*y;col+=.06*(1.-x*3.);}
else{vec3 G1=vec3(.12,.36,.18),G2=vec3(.3,.58,.25);col=mix(G1,G2,vS.y);col*=.7+.4*y;col+=.06*(1.-x*6.);}
gl_FragColor=vec4(col,a);}`;

const rnd = (a, b) => a + Math.random() * (b - a);
const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;

export function initConceptFlowers(sec, cv, track) {
  let rend;
  try {
    rend = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true });
  } catch (e) {
    cv.style.display = 'none';
    return () => {};
  }
  rend.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const U = { uTime: { value: 0 }, uGust: { value: 0 }, uLean: { value: 0 } };
  let cam;
  let groups = [];
  let W = 0;
  let H = 0;

  function mesh(type, n, place, size, anchorReach, flowerMode) {
    const geo = new THREE.PlaneGeometry(1, 1);
    geo.translate(0, 0.5, 0);
    const seed = new Float32Array(n * 4);
    const m = new THREE.InstancedMesh(geo, undefined, n);
    const o = new THREE.Object3D();
    let i = 0;
    while (i < n) {
      const p = place();
      const s = size();
      const cnt = flowerMode ? 3 : 1;
      const a0 = Math.random() * 6.283;
      for (let j = 0; j < cnt && i < n; j++, i++) {
        o.position.set(p[0], p[1], 0);
        o.rotation.z = flowerMode ? a0 + j * 2.094 + rnd(-0.35, 0.35) : rnd(0, 6.283);
        const sl = s * rnd(0.8, 1.1);
        o.scale.set(sl * (flowerMode ? rnd(0.55, 0.85) : rnd(0.4, 0.55)), sl, 1);
        o.updateMatrix();
        m.setMatrixAt(i, o.matrix);
        seed[i * 4] = Math.random();
        seed[i * 4 + 1] = Math.random();
        seed[i * 4 + 2] = Math.pow(Math.random(), 2);
        seed[i * 4 + 3] = 0;
      }
    }
    geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seed, 4));
    m.material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: U.uTime, uGust: U.uGust, uLean: U.uLean,
        uType: { value: type },
        uAnchor: { value: new THREE.Vector2(0, 0) },
        uReach: { value: anchorReach },
      },
      vertexShader: VS,
      fragmentShader: FS,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    m.frustumCulled = false;
    m.renderOrder = type < 0.5 ? 2 : 1;
    return m;
  }

  function cluster(c) {
    const k = Math.min(1, W / 1440 + 0.35);
    const f = Math.round(c.n * (W < 700 ? 0.55 : 1));
    const seed = Math.random() * 10;
    const rx = c.rx * W;
    const ry = c.ry * H;
    const g = new THREE.Group();
    const place = c.hang
      ? () => {
          const t = Math.pow(Math.random(), 1.7);
          return [gauss() * rx * (1 - 0.55 * t) + Math.sin(t * 9 + seed) * rx * 0.15, -t * ry];
        }
      : () => {
          const th = Math.random() * Math.PI;
          const u = Math.pow(Math.random(), 0.55);
          const b = 1 + 0.14 * Math.sin(th * 6 + seed) + 0.08 * Math.sin(th * 11);
          return [Math.cos(th) * rx * u * b, Math.sin(th) * ry * u * b - ry * 0.05];
        };
    g.add(mesh(1, Math.round(f * 1.4), place, () => rnd(22, 38) * k, ry, false));
    g.add(mesh(0, f * 3, place, () => rnd(24, 44) * k, ry, true));
    g.userData = { f: c.f, bx: c.x * W };
    g.position.y = c.hang ? H : c.y * H;
    g.position.x = g.userData.bx;
    scene.add(g);
    groups.push(g);
  }

  function disposeGroups() {
    groups.forEach((g) => {
      scene.remove(g);
      g.children.forEach((m) => {
        m.geometry.dispose();
        m.material.dispose();
      });
    });
    groups = [];
  }

  function build() {
    disposeGroups();
    W = sec.clientWidth;
    H = sec.clientHeight;
    rend.setSize(W, H, false);
    cam = new THREE.OrthographicCamera(0, W, H, 0, -100, 100);
    cluster({ x: 0.07, rx: 0.17, ry: 0.5, n: 260, f: 1, hang: true });
    cluster({ x: 0.96, y: 0, rx: 0.11, ry: 0.28, n: 110, f: 1 });
    cluster({ x: 1.5, y: -0.03, rx: 0.4, ry: 0.2, n: 520, f: 1.12 });
    cluster({ x: 1.93, rx: 0.12, ry: 0.38, n: 170, f: 1, hang: true });
  }

  build();
  let rz;
  const onResize = () => {
    clearTimeout(rz);
    rz = setTimeout(build, 250);
  };
  window.addEventListener('resize', onResize);

  let vis = true;
  let last = performance.now();
  let clock = 0;
  let prev = 0;
  let gust = 0;
  let lean = 0;
  let raf;
  const io = new IntersectionObserver((e) => (vis = e[0].isIntersecting), { threshold: 0 });
  io.observe(sec);

  const loop = (now) => {
    raf = requestAnimationFrame(loop);
    if (!vis) return;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    const sc = Math.max(0, Math.min(1, -gsap.getProperty(track, 'x') / W));
    const v = ((sc - prev) * W) / dt;
    prev = sc;
    const a = Math.min(Math.abs(v) / 1200, 1.6);
    gust += (a - gust) * 0.08;
    lean += (Math.sign(v) * Math.min(a, 1.2) - lean) * 0.06;
    U.uTime.value = clock;
    U.uGust.value = gust;
    U.uLean.value = lean;
    groups.forEach((g) => (g.position.x = g.userData.bx - sc * W * g.userData.f));
    rend.render(scene, cam);
  };
  raf = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(raf);
    clearTimeout(rz);
    window.removeEventListener('resize', onResize);
    io.disconnect();
    disposeGroups();
    rend.dispose();
  };
}
