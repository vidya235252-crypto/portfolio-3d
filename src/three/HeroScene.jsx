import { useRef, useMemo, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import SimpleLine from "./SimpleLine";
import * as THREE from "three";
import { heroNodes } from "../data/portfolio";

function Core({ reducedMotion }) {
  const meshRef = useRef();
  useFrame((_, delta) => {
    if (meshRef.current && !reducedMotion) {
      meshRef.current.rotation.y += delta * 0.15;
      meshRef.current.rotation.x += delta * 0.04;
    }
  });
  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[0.66, 2]} />
      <MeshDistortMaterial
        color="#f0508a"
        emissive="#7a1f45"
        emissiveIntensity={0.6}
        roughness={0.25}
        metalness={0.35}
        distort={0.32}
        speed={1.4}
      />
    </mesh>
  );
}

function OrbitNode({ node, index, total, radius, onNavigate, reducedMotion }) {
  const groupRef = useRef();
  const [hovered, setHovered] = useState(false);
  const angleOffset = (index / total) * Math.PI * 2;

  useFrame(({ clock }) => {
    if (reducedMotion) {
      if (groupRef.current) {
        const x = Math.cos(angleOffset) * radius;
        const z = Math.sin(angleOffset) * radius;
        groupRef.current.position.set(x, 0, z);
      }
      return;
    }
    const t = clock.getElapsedTime() * 0.18 + angleOffset;
    const x = Math.cos(t) * radius;
    const z = Math.sin(t) * radius;
    const y = Math.sin(t * 1.3 + index) * 0.35;
    if (groupRef.current) {
      groupRef.current.position.set(x, y, z);
    }
  });

  return (
    <group ref={groupRef}>
      <mesh
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={() => onNavigate(node.href)}
      >
        <sphereGeometry args={[0.26, 8, 8]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      <mesh scale={hovered ? 1.4 : 1} raycast={() => null}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshStandardMaterial
          color={hovered ? "#2dd4bf" : "#7fe8dc"}
          emissive={hovered ? "#2dd4bf" : "#1a4d47"}
          emissiveIntensity={hovered ? 1.4 : 0.7}
        />
      </mesh>
      <Html center style={{ pointerEvents: "none" }}>
        <div
          className={`font-mono text-[10px] tracking-wider whitespace-nowrap select-none px-2 py-1 rounded-full border transition-opacity duration-200 ${
            hovered
              ? "opacity-100 text-teal border-teal/50 bg-black/70"
              : "opacity-0"
          }`}
        >
          {node.label.toUpperCase()}
        </div>
      </Html>
    </group>
  );
}

function ConnectingLines({ radius, total }) {
  // static-ish lines from core to a resting ring position, for visual scaffolding
  const points = useMemo(() => {
    const arr = [];
    for (let i = 0; i < total; i++) {
      const angle = (i / total) * Math.PI * 2;
      arr.push([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius),
      ]);
    }
    return arr;
  }, [radius, total]);

  return (
    <>
      {points.map((pair, i) => (
        <SimpleLine
          key={i}
          points={pair}
          color="#2dd4bf"
          transparent
          opacity={0.12}
        />
      ))}
    </>
  );
}

function MouseParallaxRig({ children, reducedMotion }) {
  const group = useRef();
  const { pointer } = useThree();
  useFrame(() => {
    if (!group.current || reducedMotion) return;
    group.current.rotation.y += (pointer.x * 0.35 - group.current.rotation.y) * 0.04;
    group.current.rotation.x += (-pointer.y * 0.2 - group.current.rotation.x) * 0.04;
  });
  return <group ref={group}>{children}</group>;
}

export default function HeroScene({ reducedMotion }) {
  const radius = 1.85;

  const handleNavigate = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7.4], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} intensity={40} color="#2dd4bf" />
      <pointLight position={[-5, -3, -5]} intensity={25} color="#f0508a" />

      {/* offset the whole cluster toward the right side of the frame so it
          sits clear of the headline / body copy on the left */}
      <group position={[2.7, 0.95, 0]}>
        <MouseParallaxRig reducedMotion={reducedMotion}>
          <Core reducedMotion={reducedMotion} />
          <ConnectingLines radius={radius} total={heroNodes.length} />
          {heroNodes.map((node, i) => (
            <OrbitNode
              key={node.id}
              node={node}
              index={i}
              total={heroNodes.length}
              radius={radius}
              onNavigate={handleNavigate}
              reducedMotion={reducedMotion}
            />
          ))}
        </MouseParallaxRig>
      </group>

      {!reducedMotion && (
        <Sparkles count={60} scale={7} size={1.4} speed={0.25} color="#8791a8" opacity={0.3} />
      )}
    </Canvas>
  );
}
