import { useRef, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import SimpleLine from "./SimpleLine";
import * as THREE from "three";

function PatternNode({ label, position, reducedMotion, index }) {
  const ref = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }) => {
    if (!ref.current || reducedMotion) return;
    ref.current.position.y = position[1] + Math.sin(clock.getElapsedTime() * 0.8 + index) * 0.12;
  });

  return (
    <group ref={ref} position={position}>
      <mesh
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[0.26, 8, 8]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      <mesh scale={hovered ? 1.5 : 1} raycast={() => null}>
        <boxGeometry args={[0.14, 0.14, 0.14]} />
        <meshStandardMaterial
          color={hovered ? "#38bdf8" : "#2dd4bf"}
          emissive={hovered ? "#38bdf8" : "#12574f"}
          emissiveIntensity={hovered ? 1.3 : 0.6}
        />
      </mesh>
      <Html center style={{ pointerEvents: "none" }}>
        <div
          className={`font-mono text-[10px] whitespace-nowrap select-none px-2 py-0.5 rounded-full border transition-opacity duration-150 ${
            hovered
              ? "text-cyan border-cyan/50 bg-black/70 opacity-100"
              : "opacity-0"
          }`}
        >
          {label.toUpperCase()}
        </div>
      </Html>
    </group>
  );
}

function CenterCore({ reducedMotion }) {
  const ref = useRef();
  useFrame((_, delta) => {
    if (ref.current && !reducedMotion) ref.current.rotation.y += delta * 0.2;
  });
  return (
    <mesh ref={ref}>
      <tetrahedronGeometry args={[0.38, 0]} />
      <meshStandardMaterial
        color="#38bdf8"
        emissive="#0f4a6b"
        emissiveIntensity={0.7}
        metalness={0.3}
        roughness={0.35}
      />
    </mesh>
  );
}

export default function DSAScene({ patterns, reducedMotion }) {
  const positions = useMemo(() => {
    const radius = 1.9;
    return patterns.map((_, i) => {
      const angle = (i / patterns.length) * Math.PI * 2;
      const y = (i % 2 === 0 ? 1 : -1) * 0.3;
      return [Math.cos(angle) * radius, y, Math.sin(angle) * radius];
    });
  }, [patterns]);

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 1, 5.6], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.55} />
      <pointLight position={[4, 4, 4]} intensity={30} color="#38bdf8" />
      <pointLight position={[-4, -2, -4]} intensity={18} color="#2dd4bf" />

      <CenterCore reducedMotion={reducedMotion} />
      {positions.map((pos, i) => (
        <SimpleLine
          key={`line-${i}`}
          points={[new THREE.Vector3(0, 0, 0), new THREE.Vector3(...pos)]}
          color="#38bdf8"
          transparent
          opacity={0.16}
        />
      ))}
      {patterns.map((p, i) => (
        <PatternNode
          key={p}
          label={p}
          position={positions[i]}
          reducedMotion={reducedMotion}
          index={i}
        />
      ))}
    </Canvas>
  );
}
