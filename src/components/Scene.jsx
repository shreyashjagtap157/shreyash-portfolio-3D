// "Lattice" scene (see docs/SCENE_SPEC.md). Procedural geometry only: no external models or textures.
import { Suspense, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { scrollState } from '../scrollState.js';

const reduceMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const CHAPTERS = 6;
const PER_CHAPTER = 8;
const NODE_COUNT = CHAPTERS * PER_CHAPTER;

// Deterministic pseudo-random generator, so the lattice is identical on every visit.
function mulberry32(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Nodes sit on a loose shell. Node i belongs to chapter floor(i / 8) and links to its two nearest earlier nodes.
function buildLattice() {
  const rnd = mulberry32(20261209);
  const nodes = [];
  for (let i = 0; i < NODE_COUNT; i++) {
    const u = rnd() * 2 - 1;
    const t = rnd() * Math.PI * 2;
    const r = 1.6 + rnd() * 0.9;
    const s = Math.sqrt(1 - u * u);
    nodes.push(new THREE.Vector3(r * s * Math.cos(t), r * u * 0.8, r * s * Math.sin(t)));
  }
  const edgesByChapter = Array.from({ length: CHAPTERS }, () => []);
  for (let i = 1; i < NODE_COUNT; i++) {
    const chapter = Math.floor(i / PER_CHAPTER);
    const nearest = nodes
      .slice(0, i)
      .map((n, j) => ({ j, d: n.distanceToSquared(nodes[i]) }))
      .sort((a, b) => a.d - b.d)
      .slice(0, 2);
    nearest.forEach((c) => edgesByChapter[chapter].push(nodes[c.j], nodes[i]));
  }
  return { nodes, edgesByChapter };
}

// Smoothly eases a number toward a target, frame by frame.
const ease = (v, target, k) => v + (target - v) * k;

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

function Crystal({ theme }) {
  const ref = useRef();
  useFrame((_, delta) => {
    if (reduceMotion) return;
    ref.current.rotation.x += delta * 0.1;
    ref.current.rotation.y += delta * 0.1;
  });
  return (
    <group>
      <mesh ref={ref}>
        <icosahedronGeometry args={[0.9, 0]} />
        <meshPhysicalMaterial color="#0b0a1a" metalness={0.4} roughness={0.18} clearcoat={1} flatShading emissive={theme.accent} emissiveIntensity={0.35} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.35, 32, 32]} />
        <meshBasicMaterial color={theme.accent} transparent opacity={0.08} depthWrite={false} />
      </mesh>
    </group>
  );
}

function Lattice({ theme }) {
  const { nodes, edgesByChapter } = useMemo(buildLattice, []);
  const nodeRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const level = useRef(new Array(CHAPTERS).fill(0));

  const edgeMaterials = useMemo(
    () => Array.from({ length: CHAPTERS }, () => new THREE.LineBasicMaterial({ color: theme.accent, transparent: true, opacity: 0, depthWrite: false })),
    []
  );
  const edgeGeometries = useMemo(
    () => edgesByChapter.map((pts) => new THREE.BufferGeometry().setFromPoints(pts)),
    [edgesByChapter]
  );

  useEffect(() => {
    edgeMaterials.forEach((m) => m.color.set(theme.accent));
    const m = nodeRef.current;
    const a = new THREE.Color(theme.accent);
    const b = new THREE.Color(theme.accent2);
    for (let i = 0; i < NODE_COUNT; i++) m.setColorAt(i, i % 2 ? a : b);
    m.instanceColor.needsUpdate = true;
  }, [theme, edgeMaterials]);

  useEffect(() => () => {
    edgeMaterials.forEach((m) => m.dispose());
    edgeGeometries.forEach((g) => g.dispose());
  }, [edgeMaterials, edgeGeometries]);

  useFrame(() => {
    const lv = level.current;
    for (let c = 0; c < CHAPTERS; c++) lv[c] = ease(lv[c], scrollState.chapter >= c ? 1 : 0, 0.05);
    const m = nodeRef.current;
    for (let i = 0; i < NODE_COUNT; i++) {
      const s = Math.max(0.0001, lv[Math.floor(i / PER_CHAPTER)]);
      dummy.position.copy(nodes[i]);
      dummy.scale.setScalar(s * 0.09);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
    edgeMaterials.forEach((mat, c) => { mat.opacity = 0.6 * lv[c]; });
  });

  return (
    <group>
      <instancedMesh ref={nodeRef} args={[undefined, undefined, NODE_COUNT]}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
      {edgeGeometries.map((g, c) => (
        <lineSegments key={c} geometry={g} material={edgeMaterials[c]} />
      ))}
    </group>
  );
}

function Dust({ theme }) {
  const geometry = useMemo(() => {
    const rnd = mulberry32(7);
    const pos = new Float32Array(300 * 3);
    for (let i = 0; i < pos.length; i++) pos[i] = (rnd() - 0.5) * 16;
    return new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(pos, 3));
  }, []);
  return (
    <points geometry={geometry}>
      <pointsMaterial color={theme.accent} size={0.02} transparent opacity={0.5} depthWrite={false} />
    </points>
  );
}

// Stage group: placed right on wide screens, below the text on narrow ones. Pointer and scroll add gentle motion.
function Stage({ children }) {
  const outer = useRef();
  const inner = useRef();
  const yaw = useRef(0);
  useFrame((state, delta) => {
    const wide = window.innerWidth > 900;
    const o = outer.current;
    o.position.x = ease(o.position.x, wide ? 2.3 : 0, 0.08);
    o.position.y = ease(o.position.y, wide ? 0 : -1.4, 0.08);
    if (reduceMotion) return;
    yaw.current += delta * 0.08;
    const g = inner.current;
    g.rotation.y = ease(g.rotation.y, state.pointer.x * 0.4 + yaw.current, 0.05);
    g.rotation.x = ease(g.rotation.x, -state.pointer.y * 0.25, 0.05);
    g.rotation.z = ease(g.rotation.z, scrollState.p * 0.15, 0.05);
  });
  return (
    <group ref={outer}>
      <group ref={inner}>{children}</group>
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
      <fog attach="fog" args={[theme.bg, 6, 18]} />
      <ambientLight intensity={0.15} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} />
      <pointLight position={[-3, -2, 3]} color={theme.accent} intensity={14} />
      <Suspense fallback={null}>
        <Stage>
          <Crystal theme={theme} />
          <Lattice theme={theme} />
        </Stage>
        <Dust theme={theme} />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.6, 0]}>
          <planeGeometry args={[60, 60]} />
          <meshStandardMaterial color={theme.bg} metalness={0.6} roughness={0.22} />
        </mesh>
      </Suspense>
    </Canvas>
  );
}
