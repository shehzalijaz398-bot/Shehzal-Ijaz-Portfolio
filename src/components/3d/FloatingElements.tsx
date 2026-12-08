"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Deterministic particle positions computed once at module evaluation (pure & idempotent)
const PARTICLE_COUNT = 45;
const PARTICLE_POSITIONS = new Float32Array(PARTICLE_COUNT * 3);
for (let i = 0; i < PARTICLE_COUNT; i++) {
  const angle = i * 2.39996; // Golden angle in radians
  const r = 1.2 + (i / PARTICLE_COUNT) * 2.5;
  PARTICLE_POSITIONS[i * 3] = Math.cos(angle) * r;
  PARTICLE_POSITIONS[i * 3 + 1] = Math.sin(angle) * r;
  PARTICLE_POSITIONS[i * 3 + 2] = (((i * 7) % 19) / 19 - 0.5) * 2.5;
}

export const FloatingElements: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null!);
  const ring1Ref = useRef<THREE.Mesh>(null!);
  const ring2Ref = useRef<THREE.Mesh>(null!);
  const icosahedronRef = useRef<THREE.Mesh>(null!);
  const particlesRef = useRef<THREE.Points>(null!);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    // Mouse parallax tracking
    if (groupRef.current) {
      const targetRotationY = state.pointer.x * 0.25;
      const targetRotationX = -state.pointer.y * 0.2;
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        targetRotationY,
        4,
        delta
      );
      groupRef.current.rotation.x = THREE.MathUtils.damp(
        groupRef.current.rotation.x,
        targetRotationX,
        4,
        delta
      );
    }

    // Outer primary ring rotation
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = t * 0.15;
      ring1Ref.current.rotation.y = t * 0.22;
      ring1Ref.current.position.y = Math.sin(t * 0.8) * 0.15;
    }

    // Inner secondary ring rotation
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = -t * 0.18;
      ring2Ref.current.rotation.z = t * 0.25;
      ring2Ref.current.position.y = Math.cos(t * 0.7) * 0.18;
    }

    // Icosahedron orbital pulse
    if (icosahedronRef.current) {
      icosahedronRef.current.rotation.y = t * 0.35;
      icosahedronRef.current.rotation.x = t * 0.2;
      icosahedronRef.current.position.y = Math.sin(t * 1.1) * 0.2 + 0.2;
    }

    // Particles slow drift
    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.04;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Primary Floating Orbit Ring - Warm Orange */}
      <mesh ref={ring1Ref} position={[0, 0, -0.5]}>
        <torusGeometry args={[2.3, 0.02, 16, 80]} />
        <meshStandardMaterial
          color="#F28B42"
          emissive="#F28B42"
          emissiveIntensity={0.6}
          roughness={0.2}
          metalness={0.8}
          transparent
          opacity={0.65}
        />
      </mesh>

      {/* Secondary Orbit Ring - Soft Gold */}
      <mesh ref={ring2Ref} position={[0, 0, -0.3]}>
        <torusGeometry args={[2.7, 0.015, 16, 80]} />
        <meshStandardMaterial
          color="#D6AE78"
          emissive="#D6AE78"
          emissiveIntensity={0.4}
          roughness={0.3}
          metalness={0.9}
          transparent
          opacity={0.45}
        />
      </mesh>

      {/* Geometric Floating Accent - Warm Orange Wireframe */}
      <mesh ref={icosahedronRef} position={[1.8, 1.3, 0.2]}>
        <icosahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial
          color="#F28B42"
          wireframe
          emissive="#F28B42"
          emissiveIntensity={0.5}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>

      {/* Subtle Floating Starfield Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[PARTICLE_POSITIONS, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.035}
          color="#D6AE78"
          transparent
          opacity={0.7}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
};

export default FloatingElements;
