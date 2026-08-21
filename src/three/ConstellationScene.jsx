import { useRef, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import SimpleLine from "./SimpleLine";
import * as THREE from "three";

const GROUP_COLORS = ["#2dd4bf", "#f0508a", "#f2b84b", "#38bdf8", "#a78bfa"];

function CenterNode({ label, reducedMotion }) {
  const ref = useRef();
  useFrame((_, delta) => {
    if (ref.current && !reducedMotion) ref.current.rotation.y += delta * 0.25;
  });
  return (
    <group>
      <mesh ref={ref}>
        <octahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial
          color="#f0508a"
          emissive="#7a1f45"
          emissiveIntensity={0.7}
          metalness={0.4}
          roughness={0.3}
        />
      </mesh>
      <Html center style={{ pointerEvents: "none" }}>
        <div className="font-mono text-[10px] tracking-wider text-pink whitespace-nowrap select-none">
          {label}
        </div>
      </Html>
    </group>
  );
}

function SkillNode({ item, position, color, dimmed, groupActive, onHover }) {
  const [hovered, setHovered] = useState(false);
  const showLabel = hovered || groupActive;
  return (
    <group position={position}>
      {/* larger invisible hit-target so hovering the tiny dot feels forgiving */}
      <mesh
        onPointerOver={() => {
          setHovered(true);
          onHover(item.group);
        }}
        onPointerOut={() => {
          setHovered(false);
          onHover(null);
        }}
      >
        <sphereGeometry args={[0.24, 8, 8]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      <mesh scale={hovered ? 1.6 : 1} raycast={() => null}>
        <sphereGeometry args={[0.075, 16, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={hovered ? 1.6 : 0.5}
          transparent
          opacity={dimmed ? 0.25 : 1}
        />
      </mesh>
      <Html center style={{ pointerEvents: "none" }}>
        <div
          className="font-mono text-[10px] whitespace-nowrap select-none px-1.5 py-0.5 rounded transition-opacity duration-150"
          style={{
            color: "#eef1f6",
            opacity: showLabel ? (hovered ? 1 : 0.85) : 0,
            background: hovered ? "rgba(0,0,0,0.65)" : "transparent",
          }}
        >
          {item.name}
        </div>
      </Html>
    </group>
  );
}

function Rig({ children, reducedMotion }) {
  const ref = useRef();
  useFrame((_, delta) => {
    if (ref.current && !reducedMotion) ref.current.rotation.y += delta * 0.06;
  });
  return <group ref={ref}>{children}</group>;
}

export default function ConstellationScene({ groups, centerLabel, reducedMotion }) {
  const [hoveredGroup, setHoveredGroup] = useState(null);

  // flatten groups into positioned items on a layered sphere-ish shell
  const items = useMemo(() => {
    const flat = [];
    groups.forEach((g, gi) => {
      const color = GROUP_COLORS[gi % GROUP_COLORS.length];
      const count = g.skills.length;
      g.skills.forEach((skillName, si) => {
        const groupAngle = (gi / groups.length) * Math.PI * 2;
        const localAngle = (si / count) * Math.PI * 2;
        const ringRadius = 2.1;
        const tilt = (gi % 2 === 0 ? 1 : -1) * 0.5;
        const x = Math.cos(groupAngle) * ringRadius + Math.cos(localAngle) * 0.55;
        const z = Math.sin(groupAngle) * ringRadius + Math.sin(localAngle) * 0.55;
        const y = tilt + Math.sin(localAngle + gi) * 0.3;
        flat.push({
          name: skillName,
          group: g.label,
          color,
          position: [x, y, z],
        });
      });
    });
    return flat;
  }, [groups]);

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 1.2, 6.4], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.55} />
      <pointLight position={[4, 4, 4]} intensity={35} color="#2dd4bf" />
      <pointLight position={[-4, -2, -4]} intensity={20} color="#f0508a" />

      <Rig reducedMotion={reducedMotion}>
        <CenterNode label={centerLabel} reducedMotion={reducedMotion} />
        {items.map((item, i) => (
          <SimpleLine
            key={`line-${i}`}
            points={[new THREE.Vector3(0, 0, 0), new THREE.Vector3(...item.position)]}
            color={item.color}
            transparent
            opacity={hoveredGroup && hoveredGroup !== item.group ? 0.03 : 0.14}
          />
        ))}
        {items.map((item, i) => (
          <SkillNode
            key={`node-${i}`}
            item={item}
            position={item.position}
            color={item.color}
            dimmed={hoveredGroup && hoveredGroup !== item.group}
            groupActive={hoveredGroup === item.group}
            onHover={setHoveredGroup}
          />
        ))}
      </Rig>
    </Canvas>
  );
}
