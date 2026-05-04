import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, Suspense, useState } from "react";
import * as THREE from "three";

const WireGlobe = ({ hovered, gold = "#c9952b" }: { hovered: boolean; gold?: string }) => {
  const group = useRef<THREE.Group>(null);
  const targetRotY = useRef(0);
  const targetRotX = useRef(0);

  useFrame((state, delta) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    // base spin
    group.current.rotation.y += delta * (hovered ? 0.55 : 0.18);
    // cursor-influenced tilt + bob
    targetRotX.current = hovered ? Math.sin(t * 1.1) * 0.18 : Math.sin(t * 0.4) * 0.06;
    group.current.rotation.x += (targetRotX.current - group.current.rotation.x) * delta * 2.5;
    group.current.position.y = Math.sin(t * 0.6) * 0.05;
  });

  return (
    <group ref={group}>
      {/* Solid soft inner sphere */}
      <mesh>
        <sphereGeometry args={[1, 48, 48]} />
        <meshPhysicalMaterial
          color="#1a0220"
          metalness={0.7}
          roughness={0.35}
          clearcoat={0.6}
          envMapIntensity={1}
          transparent
          opacity={0.85}
        />
      </mesh>
      {/* Wireframe overlay */}
      <mesh scale={1.005}>
        <sphereGeometry args={[1, 36, 24]} />
        <meshBasicMaterial color={gold} wireframe transparent opacity={0.55} />
      </mesh>
      {/* Outer thin ring (equatorial halo) */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.18, 0.004, 16, 128]} />
        <meshBasicMaterial color={gold} transparent opacity={0.7} />
      </mesh>
      {/* Tilted ring */}
      <mesh rotation={[Math.PI / 2.6, 0.4, 0]}>
        <torusGeometry args={[1.32, 0.0035, 16, 128]} />
        <meshBasicMaterial color={gold} transparent opacity={0.35} />
      </mesh>
      {/* Drifting orbital dots */}
      {[...Array(14)].map((_, i) => (
        <OrbitDot key={i} index={i} total={14} color={gold} hovered={hovered} />
      ))}
    </group>
  );
};

const OrbitDot = ({ index, total, color, hovered }: { index: number; total: number; color: string; hovered: boolean }) => {
  const ref = useRef<THREE.Mesh>(null);
  const offset = (index * Math.PI * 2) / total;
  const radius = 1.18 + (index % 3) * 0.06;
  const tilt = (index % 5) * 0.12;

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * (hovered ? 0.5 : 0.22) + offset;
    ref.current.position.x = Math.cos(t) * radius;
    ref.current.position.y = Math.sin(t) * radius * Math.cos(tilt);
    ref.current.position.z = Math.sin(t) * radius * Math.sin(tilt);
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.012, 8, 8]} />
      <meshBasicMaterial color={color} transparent opacity={hovered ? 0.95 : 0.6} />
    </mesh>
  );
};

interface Props {
  className?: string;
  goldColor?: string;
}

const Globe3D = ({ className = "", goldColor = "#c9952b" }: Props) => {
  const [hovered, setHovered] = useState(false);
  const mouseRef = useRef({ x: 0, y: 0 });

  return (
    <div
      className={className}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseRef.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        mouseRef.current.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      }}
    >
      <Suspense fallback={<div className="w-full h-full" />}>
        <Canvas camera={{ position: [0, 0, 3.6], fov: 40 }} dpr={[1, 2]}>
          <ambientLight intensity={0.45} />
          <directionalLight position={[3, 3, 4]} intensity={1.2} color="#ffffff" />
          <pointLight position={[-3, -2, 3]} intensity={0.7} color={goldColor} />
          <pointLight position={[2, -2, -2]} intensity={0.4} color="#9c27b0" />
          <WireGlobe hovered={hovered} gold={goldColor} />
        </Canvas>
      </Suspense>
    </div>
  );
};

export default Globe3D;