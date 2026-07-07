"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows } from "@react-three/drei";
import SneakerModel from "./SneakerModel";

export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 1.5, 12], fov: 45 }}
      style={{ background: "#1a1a1a" }}
      gl={{ antialias: true }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1} castShadow />
      <directionalLight position={[-5, 3, -5]} intensity={0.3} />

      <SneakerModel />

      <ContactShadows
        position={[0, -0.3, 0]}
        opacity={0.6}
        scale={5}
        blur={2}
        far={4}
      />

      <Environment preset="studio" />
      <OrbitControls
        enablePan={false}
        minDistance={5}
        maxDistance={25}
        minPolarAngle={0.3}
        maxPolarAngle={Math.PI / 1.8}
      />
    </Canvas>
  );
}
