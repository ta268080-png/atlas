"use client";

import { Suspense, useRef, useEffect, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import AtlasCore from "./AtlasCore";
import AIAgents from "./AIAgents";
import DigitalCity from "./DigitalCity";
import { useAtlasStore } from "@/stores/useAtlasStore";

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.min(Math.max((x - edge0) / (edge1 - edge0), 0), 1);
  return t * t * (3 - 2 * t);
}

// Cinematic camera choreography driven by hero-local scroll progress.
function CameraRig() {
  const { camera } = useThree();
  const target = useRef(new THREE.Vector3(0, 0, 0));

  useFrame(() => {
    const { scrollProgress: p, mousePosition: mouse } =
      useAtlasStore.getState();

    // Per-phase zoom: close power-on -> wide civilization reveal
    const z =
      7 +
      smoothstep(0.2, 0.4, p) * 2 + // phase 2
      smoothstep(0.4, 0.6, p) * 3 + // phase 3
      smoothstep(0.6, 0.8, p) * 6 + // phase 4
      smoothstep(0.8, 1.0, p) * 14; // phase 5 dramatic pull-back

    // Camera rises mainly in the final reveal to show the city beneath
    const y = 1 + smoothstep(0.6, 1.0, p) * 6 + mouse.y * 0.4 * (1 - p);

    // Slow cinematic orbit + subtle mouse parallax (premium, not excessive)
    const orbit = Math.sin(p * Math.PI * 0.75) * 5;
    const x = orbit + mouse.x * (1.0 - p * 0.7);

    camera.position.x += (x - camera.position.x) * 0.045;
    camera.position.y += (y - camera.position.y) * 0.045;
    camera.position.z += (z - camera.position.z) * 0.045;

    // Look slightly down toward the core as we rise
    const lookY = -smoothstep(0.7, 1.0, p) * 1.5;
    target.current.lerp(new THREE.Vector3(0, lookY, 0), 0.05);
    camera.lookAt(target.current);
  });

  return null;
}

function BackgroundParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 2600;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 60;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 60;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 60;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.01;
      const p = useAtlasStore.getState().scrollProgress;
      const mat = pointsRef.current.material as THREE.PointsMaterial;
      // Particles "awaken" in phase 1
      mat.opacity = 0.1 + smoothstep(0, 0.25, p) * 0.4;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#66FFFF"
        transparent
        opacity={0.2}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function SceneContent() {
  return (
    <>
      <CameraRig />
      <ambientLight intensity={0.12} />
      <directionalLight position={[10, 10, 5]} intensity={0.3} color="#ffffff" />

      <AtlasCore />
      <AIAgents />
      <DigitalCity />
      <BackgroundParticles />
      <Stars
        radius={45}
        depth={70}
        count={2200}
        factor={3.5}
        saturation={0}
        fade
        speed={0.6}
      />

      {/* Volumetric depth fog */}
      <fog attach="fog" args={["#050816", 16, 60]} />

      {/* Post processing — dynamic bloom + cinematic vignette */}
      <EffectComposer>
        <Bloom
          intensity={1.1}
          luminanceThreshold={0.2}
          luminanceSmoothing={0.9}
          mipmapBlur
          radius={0.8}
        />
        <Vignette eskil={false} offset={0.25} darkness={0.85} />
      </EffectComposer>
    </>
  );
}

export default function HeroScene() {
  const setMousePosition = useAtlasStore((s) => s.setMousePosition);

  // Mouse tracking only lives while the hero scene is mounted.
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [setMousePosition]);

  return (
    <Canvas
      className="!absolute inset-0"
      camera={{ position: [0, 1, 7], fov: 60, near: 0.1, far: 140 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      dpr={[1, 1.6]}
    >
      <Suspense fallback={null}>
        <SceneContent />
      </Suspense>
    </Canvas>
  );
}
