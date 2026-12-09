// Full-page 3D scene. One fixed canvas behind all sections.
// Hero: procedural core (shader), halo, rings and particles. Other sections: real glTF models (CC0, Khronos sample assets).
// Uses only current APIs: three r160 (ShaderMaterial, InstancedMesh, PMREMGenerator.fromScene),
// React Three Fiber 8 (Canvas, useFrame, useThree) and RoomEnvironment from three/examples.
import { Suspense, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { useGLTF } from '@react-three/drei';
import { scrollState } from '../scrollState.js';

const reduceMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Ashima simplex noise (MIT). Used for vertex displacement of the core.
const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const CORE_VERT = `
uniform float uTime;
varying vec3 vN; varying vec3 vV; varying float vD;
${NOISE}
void main(){
  float d = snoise(normal * 1.25 + vec3(uTime * 0.22));
  vD = d;
  vec3 p = position + normal * d * 0.16;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vN = normalize(normalMatrix * normal);
  vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;

const CORE_FRAG = `
uniform vec3 uA; uniform vec3 uB;
varying vec3 vN; varying vec3 vV; varying float vD;
void main(){
  float f = pow(1.0 - max(dot(normalize(vN), normalize(vV)), 0.0), 2.6);
  vec3 base = mix(uB * 0.10, uA * 0.22, smoothstep(-0.5, 0.6, vD));
  vec3 col = base + uA * f * 1.5 + uB * pow(f, 4.0) * 0.8;
  gl_FragColor = vec4(col, 1.0);
}`;

const HALO_VERT = `
varying vec3 vN; varying vec3 vV;
void main(){
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * normal);
  vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;

const HALO_FRAG = `
uniform vec3 uA;
varying vec3 vN; varying vec3 vV;
void main(){
  float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.2);
  gl_FragColor = vec4(uA * f * 0.9, 1.0);
}`;

// Lights the scene with a neutral studio environment so PBR materials look physical.
function StudioEnvironment() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    return () => {
      scene.environment = null;
      env.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  return null;
}

function Core({ theme }) {
  const matRef = useRef();
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uA: { value: new THREE.Color(theme.accent) },
          uB: { value: new THREE.Color(theme.accent2) },
        },
        vertexShader: CORE_VERT,
        fragmentShader: CORE_FRAG,
      }),
    []
  );

  useEffect(() => {
    mat.uniforms.uA.value.set(theme.accent);
    mat.uniforms.uB.value.set(theme.accent2);
  }, [theme, mat]);

  useEffect(() => () => mat.dispose(), [mat]);

  useFrame((state, delta) => {
    if (!reduceMotion) mat.uniforms.uTime.value += Math.min(delta, 0.05);
  });

  return (
    <mesh material={mat}>
      <icosahedronGeometry args={[1.2, 48]} />
    </mesh>
  );
}

function Halo({ theme }) {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uA: { value: new THREE.Color(theme.accent) } },
        vertexShader: HALO_VERT,
        fragmentShader: HALO_FRAG,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false,
      }),
    []
  );
  useEffect(() => { mat.uniforms.uA.value.set(theme.accent); }, [theme, mat]);
  useEffect(() => () => mat.dispose(), [mat]);
  return (
    <mesh material={mat} scale={1.45}>
      <sphereGeometry args={[1.2, 48, 48]} />
    </mesh>
  );
}

function Ring({ theme, radius, tube, rotation, speed, colorKey }) {
  const ref = useRef();
  const color = theme[colorKey];
  useFrame((_, delta) => {
    if (reduceMotion) return;
    ref.current.rotation.z += delta * speed * (1 + scrollState.p * 3);
    const target = 1 + scrollState.p * 0.35;
    ref.current.scale.setScalar(ref.current.scale.x + (target - ref.current.scale.x) * 0.1);
  });
  return (
    <mesh ref={ref} rotation={rotation}>
      <torusGeometry args={[radius, tube, 24, 320]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6} metalness={0.9} roughness={0.25} />
    </mesh>
  );
}

const PARTICLES = 520;

// One InstancedMesh draws every particle in a single draw call.
function Particles({ theme }) {
  const meshRef = useRef();
  const data = useMemo(
    () =>
      Array.from({ length: PARTICLES }, () => ({
        r: 2.4 + Math.random() * 2.2,
        theta: Math.random() * Math.PI * 2,
        phi: Math.acos(2 * Math.random() - 1),
        speed: (Math.random() * 0.12 + 0.03) * (Math.random() < 0.5 ? -1 : 1),
        scale: 0.6 + Math.random() * 1.4,
      })),
    []
  );
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    const m = meshRef.current;
    const a = new THREE.Color(theme.accent);
    const b = new THREE.Color(theme.accent2);
    for (let i = 0; i < PARTICLES; i++) m.setColorAt(i, i % 3 ? a : b);
    m.instanceColor.needsUpdate = true;
  }, [theme]);

  useFrame((_, delta) => {
    const m = meshRef.current;
    if (!m) return;
    for (let i = 0; i < PARTICLES; i++) {
      const p = data[i];
      if (!reduceMotion) p.theta += p.speed * delta;
      const x = p.r * Math.sin(p.phi) * Math.cos(p.theta);
      const y = p.r * Math.cos(p.phi);
      const z = p.r * Math.sin(p.phi) * Math.sin(p.theta);
      dummy.position.set(x, y, z);
      dummy.scale.setScalar(p.scale * 0.018);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, PARTICLES]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial toneMapped={false} />
    </instancedMesh>
  );
}

function Rig({ children }) {
  const ref = useRef();
  useFrame((state) => {
    if (reduceMotion) return;
    const g = ref.current;
    g.rotation.y += (state.pointer.x * 0.4 - g.rotation.y) * 0.05;
    const targetX = -state.pointer.y * 0.25 + scrollState.p * 0.6;
    g.rotation.x += (targetX - g.rotation.x) * 0.05;
    g.rotation.z += (scrollState.p * 0.15 - g.rotation.z) * 0.05;
  });
  return <group ref={ref}>{children}</group>;
}

// Chapter models, indexed to match CHAPTER_IDS. Index 0 is the hero (procedural core).
const CHAPTER_MODELS = [
  null,
  '/models/SheenChair.glb',
  '/models/ToyCar.glb',
  '/models/BoomBox.glb',
  '/models/WaterBottle.glb',
  '/models/Avocado.glb',
];

// Eases a group in and out depending on whether its chapter is active.
function useChapterFade(index, ref) {
  const level = useRef(index === 0 ? 1 : 0);
  useFrame(() => {
    const target = scrollState.chapter === index ? 1 : 0;
    level.current += (target - level.current) * 0.06;
    const v = level.current;
    ref.current.visible = v > 0.005;
    ref.current.scale.setScalar(0.0001 + v);
    return v;
  });
  return level;
}

function HeroCore({ theme }) {
  const ref = useRef();
  useChapterFade(0, ref);
  return (
    <group ref={ref}>
      <Core theme={theme} />
      <Halo theme={theme} />
    </group>
  );
}

// A real glTF model, normalised to a fixed size and centred, then faded in when its chapter is active.
function ChapterModel({ index, src }) {
  const { scene } = useGLTF(src, false, true);
  const outer = useRef();
  const fitted = useMemo(() => {
    const clone = scene.clone(true);
    const box = new THREE.Box3().setFromObject(clone);
    const size = box.getSize(new THREE.Vector3());
    const centre = box.getCenter(new THREE.Vector3());
    clone.position.sub(centre);
    const holder = new THREE.Group();
    holder.add(clone);
    holder.scale.setScalar(2.2 / Math.max(size.x, size.y, size.z, 1e-6));
    return holder;
  }, [scene]);

  const level = useRef(0);
  useFrame((_, delta) => {
    const g = outer.current;
    const target = scrollState.chapter === index ? 1 : 0;
    level.current += (target - level.current) * 0.06;
    const v = level.current;
    g.visible = v > 0.005;
    g.scale.setScalar(0.0001 + v);
    const wide = window.innerWidth > 900;
    const tx = wide ? 2.3 : 0;
    const ty = wide ? 0 : -1.4;
    g.position.x += (tx - g.position.x) * 0.08;
    g.position.y += (ty - g.position.y) * 0.08;
    if (!reduceMotion) g.rotation.y += delta * 0.35;
  });

  return (
    <group ref={outer}>
      <primitive object={fitted} />
    </group>
  );
}

export default function Scene({ theme }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 7.5], fov: 40 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.15 }}
      frameloop={reduceMotion ? 'demand' : 'always'}
      style={{ position: 'fixed', inset: 0 }}
    >
      <StudioEnvironment />
      <ambientLight intensity={0.25} />
      <directionalLight position={[3, 4, 5]} intensity={1.4} />
      <pointLight position={[-3, -2, 3]} color={theme.accent} intensity={18} />
      <Rig>
        <HeroCore theme={theme} />
        <Ring theme={theme} colorKey="accent2" radius={2.1} tube={0.012} rotation={[Math.PI / 2.4, 0, 0]} speed={0.18} />
        <Ring theme={theme} colorKey="accent" radius={2.7} tube={0.008} rotation={[0, Math.PI / 3, 0.4]} speed={-0.11} />
        <Ring theme={theme} colorKey="accent2" radius={3.3} tube={0.005} rotation={[Math.PI / 5, Math.PI / 6, 0]} speed={0.07} />
        <Particles theme={theme} />
      </Rig>
      <Suspense fallback={null}>
        {CHAPTER_MODELS.map((src, i) => (src ? <ChapterModel key={src} index={i} src={src} /> : null))}
      </Suspense>
    </Canvas>
  );
}
