"use client";

import { Suspense, useRef, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Stars } from "@react-three/drei";
import * as THREE from "three";
import AtlasCore from "./AtlasCore";
import AIAgents from "./AIAgents";
import { useAtlasStore } from "@/stores/useAtlasStore";

function CameraRig() {
  const { camera } = useThree();
  const scrollProgress = useAtlasStore((s) => s.scrollProgress);
  const mousePosition = useAtlasStore((s) => s.mousePosition);

  useFrame(() => {
    // Scroll-driven camera movement
    const targetZ = 12 - scrollProgress * 4;
    const targetY = 2 + scrollProgress * 1;
    const targetX = mousePosition.x * 0.5;

    camera.position.x += (targetX - camera.position.x) * 0.02;
    camera.position.y += (targetY - camera.position.y) * 0.02;
    camera.position.z += (targetZ - camera.position.z) * 0.02;

    camera.lookAt(0, 0, 0);
  });

  return null;
}

function BackgroundParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 3000;

  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 50;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 50;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 50;
  }

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.01;
      pointsRef.current.rotation.x = state.clock.elapsedTime * 0.005;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#66FFFF"
        transparent
        opacity={0.4}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function SceneContent() {
  return (
    <>
      <CameraRig />
      <ambientLight intensity={0.1} />
      <directionalLight position={[10, 10, 5]} intensity={0.3} color="#ffffff" />

      <AtlasCore />
      <AIAgents />
      <BackgroundParticles />
      <Stars
        radius={30}
        depth={60}
        count={2000}
        factor={3}
        saturation={0}
        fade
        speed={0.5}
      />

      {/* Volumetric fog effect */}
      <fog attach="fog" args={["#050816", 15, 40]} />
    </>
  );
}

export default function HeroScene() {
  const setMousePosition = useAtlasStore((s) => s.setMousePosition);
  const setScrollProgress = useAtlasStore((s) => s.setScrollProgress);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const heroHeight = window.innerHeight * 2;
      const progress = Math.min(scrollY / heroHeight, 1);
      setScrollProgress(progress);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [setMousePosition, setScrollProgress]);

  return (
    <div ref={containerRef} className="fixed inset-0 w-full h-full z-0">
      <Canvas
        camera={{ position: [0, 2, 12], fov: 60, near: 0.1, far: 100 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        dpr={[1, 1.5]}
      >
        <Suspense fallback={null}>
          <SceneContent />
        </Suspense>
      </Canvas>
    </div>
  );
}
