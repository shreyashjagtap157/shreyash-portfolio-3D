// "Lattice" scene (see docs/SCENE_SPEC.md). Procedural geometry only: no external models or textures.
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { PORTFOLIO_CHAPTERS } from '../chapters.js';
import { scrollState } from '../scrollState.js';

const CHAPTERS = PORTFOLIO_CHAPTERS.length;
const PER_CHAPTER = 8;
const NODE_COUNT = CHAPTERS * PER_CHAPTER;

// Deterministic pseudo-random generator, so the lattice is identical on every visit.
function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Nodes sit on a loose shell. The first node anchors to the crystal; every later node
// connects to its two nearest earlier nodes, keeping the generated structure connected.
function buildLattice() {
  const rnd = mulberry32(20261209);
  const nodes = [];
  for (let i = 0; i < NODE_COUNT; i++) {
    const u = rnd() * 2 - 1;
    const angle = rnd() * Math.PI * 2;
    const radius = 1.6 + rnd() * 0.9;
    const horizontal = Math.sqrt(1 - u * u);
    nodes.push(new THREE.Vector3(
      radius * horizontal * Math.cos(angle),
      radius * u * 0.8,
      radius * horizontal * Math.sin(angle)
    ));
  }

  const edgesByChapter = Array.from({ length: CHAPTERS }, () => []);
  edgesByChapter[0].push(new THREE.Vector3(0, 0, 0), nodes[0]);

  for (let i = 1; i < NODE_COUNT; i++) {
    const chapter = Math.floor(i / PER_CHAPTER);
    const nearest = nodes
      .slice(0, i)
      .map((node, index) => ({ index, distance: node.distanceToSquared(nodes[i]) }))
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 2);
    nearest.forEach(({ index }) => edgesByChapter[chapter].push(nodes[index], nodes[i]));
  }

  return { nodes, edgesByChapter };
}

function usePrefersReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(() => (
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ));

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = (event) => setReducedMotion(event.matches);
    setReducedMotion(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  return reducedMotion;
}

function ScrollInvalidator({ reducedMotion }) {
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    const requestFrame = () => invalidate();
    window.addEventListener('scroll', requestFrame, { passive: true });
    window.addEventListener('resize', requestFrame, { passive: true });
    invalidate();
    return () => {
      window.removeEventListener('scroll', requestFrame);
      window.removeEventListener('resize', requestFrame);
    };
  }, [invalidate, reducedMotion]);

  return null;
}

function StudioEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const environment = pmrem.fromScene(room, 0.04).texture;
    scene.environment = environment;

    return () => {
      scene.environment = null;
      environment.dispose();
      room.traverse((object) => {
        object.geometry?.dispose();
        if (Array.isArray(object.material)) object.material.forEach((material) => material.dispose());
        else object.material?.dispose();
      });
      pmrem.dispose();
    };
  }, [gl, scene]);

  return null;
}

function Crystal({ theme, reducedMotion }) {
  const ref = useRef();
  const materialRef = useRef();
  const auraMaterialRef = useRef();

  useFrame((_, delta) => {
    const focus = scrollState.chapter === 0 ? 1 : 0.42;
    if (materialRef.current) materialRef.current.emissiveIntensity = 0.35 * focus;
    if (auraMaterialRef.current) auraMaterialRef.current.opacity = 0.08 * focus;
    if (reducedMotion) return;
    ref.current.rotation.x += delta * 0.1;
    ref.current.rotation.y += delta * 0.1;
  });

  return (
    <group>
      <mesh ref={ref}>
        <icosahedronGeometry args={[0.9, 0]} />
        <meshPhysicalMaterial
          ref={materialRef}
          color="#0b0a1a"
          metalness={0.4}
          roughness={0.18}
          clearcoat={1}
          flatShading
          emissive={theme.accent}
          emissiveIntensity={0.35}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.35, 32, 32]} />
        <meshBasicMaterial ref={auraMaterialRef} color={theme.accent} transparent opacity={0.08} depthWrite={false} />
      </mesh>
    </group>
  );
}

function Lattice({ theme, reducedMotion }) {
  const { nodes, edgesByChapter } = useMemo(buildLattice, []);
  const nodeRef = useRef();
  const nodeMaterialRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const level = useRef(new Array(CHAPTERS).fill(0));
  const invalidate = useThree((state) => state.invalidate);

  const edgeMaterials = useMemo(
    () => Array.from({ length: CHAPTERS }, () => new THREE.LineBasicMaterial({
      color: theme.accent,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    })),
    []
  );
  const edgeGeometries = useMemo(
    () => edgesByChapter.map((points) => new THREE.BufferGeometry().setFromPoints(points)),
    [edgesByChapter]
  );

  useEffect(() => {
    edgeMaterials.forEach((material) => material.color.set(theme.accent));
    const mesh = nodeRef.current;
    if (mesh) {
      const primary = new THREE.Color(theme.accent);
      const secondary = new THREE.Color(theme.accent2);
      for (let i = 0; i < NODE_COUNT; i++) mesh.setColorAt(i, i % 2 ? primary : secondary);
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }
    invalidate();
  }, [theme, edgeMaterials, invalidate]);

  useEffect(() => () => {
    edgeMaterials.forEach((material) => material.dispose());
    edgeGeometries.forEach((geometry) => geometry.dispose());
  }, [edgeMaterials, edgeGeometries]);

  useFrame((_, delta) => {
    let hasPendingReveal = false;
    for (let chapter = 0; chapter < CHAPTERS; chapter++) {
      const target = scrollState.chapter >= chapter ? 1 : 0;
      level.current[chapter] = THREE.MathUtils.damp(level.current[chapter], target, 6, delta);
      if (Math.abs(level.current[chapter] - target) > 0.001) hasPendingReveal = true;
    }

    const mesh = nodeRef.current;
    const contentFocus = scrollState.chapter === 0 ? 1 : 0.34;
    if (nodeMaterialRef.current) nodeMaterialRef.current.opacity = 0.72 * contentFocus;
    for (let i = 0; i < NODE_COUNT; i++) {
      const chapter = Math.floor(i / PER_CHAPTER);
      dummy.position.copy(nodes[i]);
      dummy.scale.setScalar(Math.max(0.0001, level.current[chapter] * 0.09));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    edgeMaterials.forEach((material, chapter) => {
      material.opacity = 0.5 * contentFocus * level.current[chapter];
    });

    // Demand rendering needs another frame while the chapter reveal is still easing.
    if (reducedMotion && hasPendingReveal) invalidate();
  });

  return (
    <group>
      <instancedMesh ref={nodeRef} args={[undefined, undefined, NODE_COUNT]}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial ref={nodeMaterialRef} toneMapped={false} transparent opacity={0.72} depthWrite={false} />
      </instancedMesh>
      {edgeGeometries.map((geometry, chapter) => (
        <lineSegments key={chapter} geometry={geometry} material={edgeMaterials[chapter]} />
      ))}
    </group>
  );
}

function Dust({ theme }) {
  const geometry = useMemo(() => {
    const random = mulberry32(7);
    const positions = new Float32Array(300 * 3);
    for (let i = 0; i < positions.length; i++) positions[i] = (random() - 0.5) * 16;
    return new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(positions, 3));
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <points geometry={geometry}>
      <pointsMaterial color={theme.accent} size={0.02} transparent opacity={0.5} depthWrite={false} />
    </points>
  );
}

// Keep the procedural object in a text-safe area on desktop and scale it down on narrow screens.
function Stage({ children, reducedMotion }) {
  const outer = useRef();
  const inner = useRef();
  const yaw = useRef(0);

  useFrame((_, delta) => {
    const width = window.innerWidth;
    const hero = scrollState.chapter === 0;
    const layout = width >= 1200
      ? (hero ? { x: 2.2, y: 0, scale: 0.72 } : { x: 3.35, y: 0.25, scale: 0.48 })
      : width >= 768
        ? (hero ? { x: 0, y: -1.85, scale: 0.3 } : { x: 1.35, y: -0.45, scale: 0.44 })
        : (hero ? { x: 0, y: -2.05, scale: 0.22 } : { x: 0, y: -1.65, scale: 0.3 });

    const group = outer.current;
    if (reducedMotion) {
      group.position.set(layout.x, layout.y, 0);
      group.scale.setScalar(layout.scale);
      inner.current.rotation.set(0, 0, 0);
      return;
    }

    group.position.x = THREE.MathUtils.damp(group.position.x, layout.x, 5, delta);
    group.position.y = THREE.MathUtils.damp(group.position.y, layout.y, 5, delta);
    group.scale.setScalar(THREE.MathUtils.damp(group.scale.x, layout.scale, 5, delta));

    yaw.current += delta * 0.08;
    const stage = inner.current;
    stage.rotation.y = THREE.MathUtils.damp(stage.rotation.y, scrollState.pointerX * 0.28 + yaw.current, 4, delta);
    stage.rotation.x = THREE.MathUtils.damp(stage.rotation.x, -scrollState.pointerY * 0.16, 4, delta);
    stage.rotation.z = THREE.MathUtils.damp(stage.rotation.z, scrollState.p * 0.15, 4, delta);
  });

  return (
    <group ref={outer}>
      <group ref={inner}>{children}</group>
    </group>
  );
}

export default function Scene({ theme }) {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <Canvas
      camera={{ position: [0, 0, 7.5], fov: 40 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.15 }}
      frameloop={reducedMotion ? 'demand' : 'always'}
      style={{ position: 'fixed', inset: 0 }}
    >
      <ScrollInvalidator reducedMotion={reducedMotion} />
      <StudioEnvironment />
      <fog attach="fog" args={[theme.bg, 6, 18]} />
      <ambientLight intensity={0.15} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} />
      <pointLight position={[-3, -2, 3]} color={theme.accent} intensity={14} />
      <Suspense fallback={null}>
        <Stage reducedMotion={reducedMotion}>
          <Crystal theme={theme} reducedMotion={reducedMotion} />
          <Lattice theme={theme} reducedMotion={reducedMotion} />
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
