"use client";

import { Suspense, useRef, useEffect, useState, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";
import AtlasCore from "./AtlasCore";
import AIAgents from "./AIAgents";
import { useAtlasStore } from "@/stores/useAtlasStore";

function CameraRig() {
  const { camera } = useThree();
  const scrollProgress = useAtlasStore((s) => s.scrollProgress);
  const mousePosition = useAtlasStore((s) => s.mousePosition);
  const target = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((state) => {
    const p = scrollProgress;
    // Cinematic easing — slow start, dramatic mid pull-back
    const eased = p * p * (3 - 2 * p); // smoothstep

    // STAGE-based dramatic zoom out: 8 (close) -> 34 (wide civilization reveal)
    const targetZ = 8 + eased * 26;
    // Camera rises and tilts down as it pulls back
    const targetY = 0.5 + eased * 7;
    // Slow cinematic orbit + mouse parallax
    const orbit = Math.sin(eased * Math.PI * 0.6) * 6;
    const targetX = orbit + mousePosition.x * (1.2 - eased * 0.8);

    camera.position.x += (targetX - camera.position.x) * 0.04;
    camera.position.y += (targetY - camera.position.y) * 0.04;
    camera.position.z += (targetZ - camera.position.z) * 0.04;

    // Look target drifts slightly for cinematic feel
    const lookY = mousePosition.y * 0.4 * (1 - eased);
    target.current.lerp(new THREE.Vector3(0, lookY, 0), 0.05);
    camera.lookAt(target.current);
  });

  return null;
}

function BackgroundParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 3500;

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
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.012;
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
        size={0.035}
        color="#66FFFF"
        transparent
        opacity={0.45}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Floating data ribbons / highways that grow as you scroll
function DataHighways() {
  const groupRef = useRef<THREE.Group>(null);
  const scrollProgress = useAtlasStore((s) => s.scrollProgress);

  const curves = useRef<THREE.TubeGeometry[]>([]);
  if (curves.current.length === 0) {
    for (let i = 0; i < 6; i++) {
      const pts: THREE.Vector3[] = [];
      const radius = 7 + i * 1.4;
      for (let j = 0; j <= 60; j++) {
        const a = (j / 60) * Math.PI * 2;
        pts.push(
          new THREE.Vector3(
            Math.cos(a) * radius,
            Math.sin(a * 3 + i) * 1.5,
            Math.sin(a) * radius
          )
        );
      }
      const curve = new THREE.CatmullRomCurve3(pts, true);
      curves.current.push(new THREE.TubeGeometry(curve, 120, 0.02, 8, true));
    }
  }

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.03;
      const scale = 0.4 + scrollProgress * 0.8;
      groupRef.current.scale.setScalar(scale);
      groupRef.current.children.forEach((child) => {
        const mat = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
        mat.opacity = 0.15 + scrollProgress * 0.35;
      });
    }
  });

  return (
    <group ref={groupRef}>
      {curves.current.map((geo, i) => (
        <mesh key={i} geometry={geo}>
          <meshBasicMaterial
            color={i % 2 === 0 ? "#00F5FF" : "#7B61FF"}
            transparent
            opacity={0.2}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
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
      <DataHighways />
      <BackgroundParticles />
      <Stars
        radius={40}
        depth={70}
        count={2500}
        factor={3.5}
        saturation={0}
        fade
        speed={0.6}
      />

      {/* Volumetric depth fog */}
      <fog attach="fog" args={["#050816", 18, 55]} />
    </>
  );
}

export default function HeroScene() {
  const setMousePosition = useAtlasStore((s) => s.setMousePosition);
  const setScrollProgress = useAtlasStore((s) => s.setScrollProgress);
  const [canvasOpacity, setCanvasOpacity] = useState(1);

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

      // Fade the 3D scene as we move into content so everything stays visible.
      // Keep a subtle living backdrop (min 0.18).
      const fade = Math.max(0.18, 1 - progress * 0.85);
      setCanvasOpacity(fade);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [setMousePosition, setScrollProgress]);

  return (
    <div
      className="fixed inset-0 w-full h-full z-0 pointer-events-none transition-opacity duration-300"
      style={{ opacity: canvasOpacity }}
    >
      <Canvas
        camera={{ position: [0, 0.5, 8], fov: 60, near: 0.1, far: 120 }}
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
