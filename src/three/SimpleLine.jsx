import { useMemo } from "react";
import * as THREE from "three";

// Lightweight straight-line renderer using native THREE.Line instead of
// drei's <Line>, which pulls in the much heavier meshline dependency.
// Fine for simple 2-point connector lines like these constellation/graph edges.
export default function SimpleLine({ points, color, opacity = 1 }) {
  const geometry = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    geom.setFromPoints(points);
    return geom;
  }, [points]);

  return (
    <line geometry={geometry}>
      <lineBasicMaterial color={color} transparent opacity={opacity} />
    </line>
  );
}
