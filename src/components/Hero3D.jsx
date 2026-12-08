// 3D scene built from Three.js primitives (no external model files).
// Swap any primitive for a GLB with useGLTF from @react-three/drei; see docs/PORTFOLIO_DOCS.md section 7.
import { useRef } from 'react';

const reduceMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';

const ORBS = Array.from({ length: 6 }, (_, i) => {
  const a = (i / 6) * Math.PI * 2;
  return [Math.cos(a) * 2.7, Math.sin(a * 2) * 0.6, Math.sin(a) * 2.7];
});

function Core({ color }) {
  const ref = useRef();
  useFrame((_, d) => {
    ref.current.rotation.x += d * 0.15;
    ref.current.rotation.y += d * 0.22;
  });
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[1.1, 1]} />
      <meshBasicMaterial color={color} wireframe />
    </mesh>
  );
}

function Ring({ color, radius, rotation, speed }) {
  const ref = useRef();
  useFrame((_, d) => {
    ref.current.rotation.z += d * speed;
  });
  return (
    <mesh ref={ref} rotation={rotation}>
      <torusGeometry args={[radius, 0.012, 16, 256]} />
      <meshBasicMaterial color={color} transparent opacity={0.85} />
    </mesh>
  );
}

function Rig({ children }) {
  const ref = useRef();
  useFrame((state) => {
    ref.current.rotation.y += (state.pointer.x * 0.35 - ref.current.rotation.y) * 0.05;
    ref.current.rotation.x += (-state.pointer.y * 0.25 - ref.current.rotation.x) * 0.05;
  });
  return <group ref={ref}>{children}</group>;
}

export default function Hero3D({ theme }) {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }} frameloop={reduceMotion ? 'demand' : 'always'}>
      <Rig>
        <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.8}>
          <Core color={theme.accent} />
        </Float>
        <Ring color={theme.accent2} radius={2} rotation={[Math.PI / 2.4, 0, 0]} speed={0.2} />
        <Ring color={theme.accent} radius={2.6} rotation={[0, Math.PI / 3, 0]} speed={-0.12} />
        {ORBS.map((p, i) => (
          <mesh key={i} position={p}>
            <octahedronGeometry args={[0.09, 0]} />
            <meshBasicMaterial color={i % 2 ? theme.accent2 : theme.accent} />
          </mesh>
        ))}
      </Rig>
      <Sparkles count={150} scale={9} size={2} speed={0.3} color={theme.accent} />
    </Canvas>
  );
}
