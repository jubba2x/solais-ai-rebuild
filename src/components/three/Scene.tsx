"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import * as THREE from "three";

function HashLogo({ scrollProgress = 0 }: { scrollProgress?: number }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.3;
      groupRef.current.rotation.y += scrollProgress * 0.02;
      const s = 1 + Math.sin(Date.now() * 0.001) * 0.03;
      groupRef.current.scale.setScalar(s);
    }
  });

  const barGeo = new THREE.BoxGeometry(0.15, 2, 0.15);

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
      <group ref={groupRef}>
        {/* Two vertical bars */}
        <mesh geometry={barGeo} position={[-0.4, 0, 0]}>
          <meshStandardMaterial color="#8b3a4a" metalness={0.9} roughness={0.15} />
        </mesh>
        <mesh geometry={barGeo} position={[0.4, 0, 0]}>
          <meshStandardMaterial color="#8b3a4a" metalness={0.9} roughness={0.15} />
        </mesh>
        {/* Two horizontal bars */}
        <mesh position={[0, 0.35, 0]} rotation={[0, 0, Math.PI / 2]}>
          <boxGeometry args={[0.15, 1.4, 0.15]} />
          <meshStandardMaterial color="#6b2d3e" metalness={0.9} roughness={0.15} />
        </mesh>
        <mesh position={[0, -0.35, 0]} rotation={[0, 0, Math.PI / 2]}>
          <boxGeometry args={[0.15, 1.4, 0.15]} />
          <meshStandardMaterial color="#6b2d3e" metalness={0.9} roughness={0.15} />
        </mesh>
      </group>
    </Float>
  );
}

function FloatingCubes() {
  const cubes = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (cubes.current) {
      cubes.current.children.forEach((child, i) => {
        child.rotation.x += delta * (0.1 + i * 0.05);
        child.rotation.z += delta * (0.08 + i * 0.03);
        child.position.y += Math.sin(Date.now() * 0.001 + i) * 0.001;
      });
    }
  });

  const positions: [number, number, number][] = [
    [-2.5, 1.5, -1],
    [2.8, -1, -2],
    [-1.5, -2, -1.5],
    [1.8, 2.2, -3],
    [3, 0.5, -2.5],
    [-2.8, -0.5, -1.8],
  ];

  return (
    <group ref={cubes}>
      {positions.map((pos, i) => (
        <mesh key={i} position={pos} scale={0.08 + i * 0.02}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial
            color="#8b3a4a"
            metalness={0.8}
            roughness={0.2}
            transparent
            opacity={0.6}
          />
        </mesh>
      ))}
    </group>
  );
}

interface SceneProps {
  variant?: "hero" | "about" | "steps";
  className?: string;
}

export default function Scene({ variant = "hero", className = "" }: SceneProps) {
  return (
    <div className={`absolute inset-0 ${className}`} aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} />
          <directionalLight position={[5, 5, 5]} intensity={1} color="#f0ebe5" />
          <pointLight position={[-3, 2, 4]} intensity={0.8} color="#8b3a4a" />

          {variant === "hero" && <HashLogo />}
          {variant === "steps" && <FloatingCubes />}
          {variant === "about" && <HashLogo />}

          <Environment preset="studio" />
        </Suspense>
      </Canvas>
    </div>
  );
}
