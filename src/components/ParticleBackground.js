import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function ParticleBackground() {
  const pointsRef = useRef();

  const particles = useMemo(() => {
    const count = 2000;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 200; // campo de estrellas grande
    }
    return positions;
  }, []);

  // rotación lenta para sensación inmersiva
  useFrame(() => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += 0.0005;
      pointsRef.current.rotation.x += 0.0002;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particles.length / 3}
          array={particles}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.3}
        color="yellow"
        transparent
        opacity={0.7}
        depthWrite={false} // ⭐ evita que las estrellas tapen la camiseta
      />
    </points>
  );
}
