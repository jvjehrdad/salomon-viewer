"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

export default function SneakerModel() {
  const group = useRef<THREE.Group>(null);
  const { scene } = useGLTF("/salomon_xt6_sneaker_photo_scan.glb");

  useFrame(() => {
    if (group.current) {
      group.current.rotation.y += 0.002;
    }
  });

  return (
    <group ref={group} position={[0, 0, 0]}>
      <primitive object={scene} scale={0.15} />
    </group>
  );
}

useGLTF.preload("/salomon_xt6_sneaker_photo_scan.glb");
