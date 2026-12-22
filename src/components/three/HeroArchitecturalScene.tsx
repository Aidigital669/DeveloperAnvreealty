"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function ArchitecturalMassing({ scrollProgress }: { scrollProgress: number }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = -0.45 + scrollProgress * 0.6 + Math.sin(t * 0.18) * 0.04;
    groupRef.current.position.y = -0.4 + Math.sin(t * 0.3) * 0.03;
  });

  return (
    <group ref={groupRef} position={[1.4, -0.4, 0]}>
      {/* Base Plinth */}
      <mesh position={[0, -1.25, 0]} receiveShadow castShadow>
        <boxGeometry args={[4.4, 0.28, 3.2]} />
        <meshStandardMaterial color="#1f2d28" roughness={0.7} metalness={0.15} />
      </mesh>

      {/* Primary Travertine Tower */}
      <mesh position={[-0.65, 0.45, 0.1]} castShadow receiveShadow>
        <boxGeometry args={[1.45, 3.2, 1.35]} />
        <meshStandardMaterial color="#D8D2C6" roughness={0.55} metalness={0.08} />
      </mesh>

      {/* Secondary Bronze-Glass Volume */}
      <mesh position={[0.75, 0.05, -0.2]} castShadow receiveShadow>
        <boxGeometry args={[1.25, 2.4, 1.15]} />
        <meshStandardMaterial
          color="#26332E"
          roughness={0.22}
          metalness={0.65}
        />
      </mesh>

      {/* Cantilevered Podium Wing */}
      <mesh position={[0.15, -0.65, 0.75]} castShadow receiveShadow>
        <boxGeometry args={[2.5, 0.85, 0.9]} />
        <meshStandardMaterial color="#e6dfd3" roughness={0.6} metalness={0.05} />
      </mesh>

      {/* Muted Gold Architectural Fin Accents */}
      {[-0.35, 0.15, 0.65, 1.15, 1.65].map((y, idx) => (
        <mesh key={idx} position={[-0.65, y, 0.79]}>
          <boxGeometry args={[1.48, 0.035, 0.04]} />
          <meshStandardMaterial color="#B9974F" roughness={0.3} metalness={0.85} />
        </mesh>
      ))}
    </group>
  );
}

export function HeroArchitecturalScene() {
  const [enabled, setEnabled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isDesktop = window.innerWidth >= 1024;

    if (!prefersReducedMotion && isDesktop) {
      setEnabled(true);
    }

    const onScroll = () => {
      const progress = Math.min(1, window.scrollY / window.innerHeight);
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!enabled) return null;

  return (
    <div
      className="pointer-events-none absolute inset-0 z-10 opacity-75"
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [4.2, 1.8, 6.2], fov: 36 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <ambientLight intensity={0.65} color="#f5f2ea" />
        <directionalLight
          position={[6, 8, 5]}
          intensity={1.65}
          color="#ffe8c2"
          castShadow
        />
        <directionalLight
          position={[-5, 3, -4]}
          intensity={0.45}
          color="#8ca39a"
        />
        <ArchitecturalMassing scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}
