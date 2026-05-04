import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useRef, Suspense, useMemo, useState } from "react";
import * as THREE from "three";

const ShieldMesh = ({ color = "#7b1fa2", goldColor = "#c9952b", hovered = false }: { color?: string; goldColor?: string; hovered?: boolean }) => {
  const groupRef = useRef<THREE.Group>(null);
  const targetRotY = useRef(0);
  const targetRotX = useRef(0);

  const shieldShape = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 1.4);
    shape.bezierCurveTo(0.6, 1.35, 1.1, 1.0, 1.2, 0.6);
    shape.bezierCurveTo(1.3, 0.1, 1.1, -0.4, 0.8, -0.8);
    shape.bezierCurveTo(0.5, -1.15, 0.2, -1.35, 0, -1.5);
    shape.bezierCurveTo(-0.2, -1.35, -0.5, -1.15, -0.8, -0.8);
    shape.bezierCurveTo(-1.1, -0.4, -1.3, 0.1, -1.2, 0.6);
    shape.bezierCurveTo(-1.1, 1.0, -0.6, 1.35, 0, 1.4);
    return shape;
  }, []);

  const extrudeSettings = useMemo(() => ({
    depth: 0.3,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.05,
    bevelSegments: 12,
  }), []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    
    targetRotY.current = hovered 
      ? Math.sin(t * 1.2) * 0.6 
      : Math.sin(t * 0.3) * 0.25;
    targetRotX.current = hovered
      ? Math.cos(t * 0.8) * 0.15
      : Math.sin(t * 0.2) * 0.06;
    
    groupRef.current.rotation.y += (targetRotY.current - groupRef.current.rotation.y) * delta * 3;
    groupRef.current.rotation.x += (targetRotX.current - groupRef.current.rotation.x) * delta * 3;
  });

  return (
    <Float speed={1.2} rotationIntensity={0.1} floatIntensity={0.4}>
      <group ref={groupRef}>
        {/* Shield body - deep metallic */}
        <mesh position={[0, 0, -0.15]}>
          <extrudeGeometry args={[shieldShape, extrudeSettings]} />
          <meshPhysicalMaterial
            color={color}
            metalness={0.92}
            roughness={0.12}
            clearcoat={1}
            clearcoatRoughness={0.05}
            envMapIntensity={2}
            reflectivity={1}
          />
        </mesh>

        {/* Gold border - outer */}
        <mesh position={[0, 0, 0.2]} scale={[1.06, 1.06, 1]}>
          <extrudeGeometry args={[shieldShape, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.015, bevelSegments: 8 }]} />
          <meshPhysicalMaterial
            color={goldColor}
            metalness={1}
            roughness={0.05}
            clearcoat={1}
            envMapIntensity={3}
          />
        </mesh>

        {/* Inner shield - smaller gold inlay */}
        <mesh position={[0, 0, 0.22]} scale={[0.65, 0.65, 1]}>
          <extrudeGeometry args={[shieldShape, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.01, bevelSegments: 6 }]} />
          <meshPhysicalMaterial
            color={goldColor}
            metalness={1}
            roughness={0.08}
            clearcoat={0.8}
            envMapIntensity={2.5}
            transparent
            opacity={0.5}
          />
        </mesh>

        {/* Vertical bar */}
        <mesh position={[0, 0, 0.24]}>
          <boxGeometry args={[0.05, 2.4, 0.03]} />
          <meshPhysicalMaterial color={goldColor} metalness={1} roughness={0.08} clearcoat={1} />
        </mesh>
        {/* Horizontal bar */}
        <mesh position={[0, 0.1, 0.24]}>
          <boxGeometry args={[1.8, 0.05, 0.03]} />
          <meshPhysicalMaterial color={goldColor} metalness={1} roughness={0.08} clearcoat={1} />
        </mesh>

        {/* Corner accents */}
        {[[-0.4, 0.7], [0.4, 0.7], [-0.4, -0.5], [0.4, -0.5]].map(([x, y], i) => (
          <mesh key={i} position={[x, y, 0.25]}>
            <sphereGeometry args={[0.04, 16, 16]} />
            <meshPhysicalMaterial color={goldColor} metalness={1} roughness={0.05} envMapIntensity={3} />
          </mesh>
        ))}

        {/* Ambient glow ring */}
        {[...Array(8)].map((_, i) => (
          <GlowOrb key={i} index={i} total={8} color={goldColor} hovered={hovered} />
        ))}
      </group>
    </Float>
  );
};

const GlowOrb = ({ index, total, color, hovered }: { index: number; total: number; color: string; hovered: boolean }) => {
  const ref = useRef<THREE.Mesh>(null);
  const offset = (index * Math.PI * 2) / total;
  const baseRadius = 1.9;

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * (hovered ? 0.8 : 0.35) + offset;
    const r = baseRadius + Math.sin(t * 2) * 0.2;
    ref.current.position.x = Math.cos(t) * r;
    ref.current.position.y = Math.sin(t) * r;
    ref.current.position.z = Math.sin(t * 1.3) * 0.4;
    const s = hovered ? 1.2 : 0.7 + Math.sin(t * 3) * 0.3;
    ref.current.scale.setScalar(s);
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.02, 8, 8]} />
      <meshBasicMaterial color={color} transparent opacity={hovered ? 0.8 : 0.4} />
    </mesh>
  );
};

interface FloatingShield3DProps {
  className?: string;
  primaryColor?: string;
  accentColor?: string;
}

const FloatingShield3D = ({ className = "", primaryColor = "#7b1fa2", accentColor = "#c9952b" }: FloatingShield3DProps) => {
  const [hovered, setHovered] = useState(false);
  
  return (
    <div 
      className={className} 
      onMouseEnter={() => setHovered(true)} 
      onMouseLeave={() => setHovered(false)}
    >
      <Suspense fallback={<div className="w-full h-full" />}>
        <Canvas camera={{ position: [0, 0, 5], fov: 38 }} dpr={[1, 2]}>
          <ambientLight intensity={0.3} />
          <directionalLight position={[5, 5, 5]} intensity={1.5} color="#ffffff" />
          <directionalLight position={[-3, -2, 4]} intensity={0.5} color={primaryColor} />
          <spotLight position={[0, 4, 4]} intensity={0.8} angle={0.4} penumbra={0.6} color={accentColor} />
          <spotLight position={[-3, -3, 3]} intensity={0.3} angle={0.6} penumbra={1} color="#ffffff" />
          <pointLight position={[0, -3, 2]} intensity={0.2} color="#ffffff" />
          <ShieldMesh color={primaryColor} goldColor={accentColor} hovered={hovered} />
        </Canvas>
      </Suspense>
    </div>
  );
};

export default FloatingShield3D;
