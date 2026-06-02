"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useAtlasStore } from "@/stores/useAtlasStore";

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.min(Math.max((x - edge0) / (edge1 - edge0), 0), 1);
  return t * t * (3 - 2 * t);
}

const FLOOR_Y = -7;

// Glowing holographic grid floor
function GridFloor() {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uReveal: { value: 0 },
      uColor: { value: new THREE.Color("#00F5FF") },
      uColor2: { value: new THREE.Color("#7B61FF") },
    }),
    []
  );

  const vertexShader = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

  const fragmentShader = `
    varying vec2 vUv;
    uniform float uTime;
    uniform float uReveal;
    uniform vec3 uColor;
    uniform vec3 uColor2;

    float grid(vec2 uv, float scale) {
      vec2 g = abs(fract(uv * scale - 0.5) - 0.5) / fwidth(uv * scale);
      float line = min(g.x, g.y);
      return 1.0 - min(line, 1.0);
    }

    void main() {
      // animated travel along z
      vec2 uv = vUv;
      uv.y += uTime * 0.03;

      float g1 = grid(uv, 40.0);
      float g2 = grid(uv, 10.0) * 1.5;
      float lines = max(g1, g2);

      // radial fade from center
      float d = distance(vUv, vec2(0.5));
      float fade = smoothstep(0.5, 0.05, d);

      vec3 col = mix(uColor, uColor2, vUv.y);
      float alpha = lines * fade * uReveal * 0.8;
      gl_FragColor = vec4(col * (1.0 + lines), alpha);
    }
  `;

  useFrame((state) => {
    const p = useAtlasStore.getState().scrollProgress;
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      matRef.current.uniforms.uReveal.value = smoothstep(0.55, 0.85, p);
    }
  });

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, FLOOR_Y, 0]}>
      <planeGeometry args={[120, 120, 1, 1]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        side={THREE.DoubleSide}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

// Skyscrapers / data towers as instanced meshes
function Skyline() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const color = useMemo(() => new THREE.Color(), []);

  const buildings = useMemo(() => {
    const arr: {
      x: number;
      z: number;
      h: number;
      w: number;
      reveal: number;
      tower: boolean;
      c: THREE.Color;
    }[] = [];
    const gridN = 11;
    const spacing = 6;
    for (let ix = 0; ix < gridN; ix++) {
      for (let iz = 0; iz < gridN; iz++) {
        const x = (ix - gridN / 2) * spacing + (Math.random() - 0.5) * 2;
        const z = (iz - gridN / 2) * spacing + (Math.random() - 0.5) * 2;
        // keep a clearing under the core
        if (Math.sqrt(x * x + z * z) < 9) continue;
        const tower = Math.random() > 0.82;
        const h = tower ? 6 + Math.random() * 8 : 1.5 + Math.random() * 4;
        const w = 0.8 + Math.random() * 1.4;
        const dist = Math.sqrt(x * x + z * z);
        arr.push({
          x,
          z,
          h,
          w,
          reveal: 0.6 + Math.min(dist / 80, 0.3),
          tower,
          c: Math.random() > 0.5
            ? new THREE.Color("#00F5FF")
            : new THREE.Color("#7B61FF"),
        });
      }
    }
    return arr;
  }, []);

  const count = buildings.length;

  useFrame((state) => {
    const p = useAtlasStore.getState().scrollProgress;
    const time = state.clock.elapsedTime;
    if (!meshRef.current) return;
    for (let i = 0; i < count; i++) {
      const b = buildings[i];
      const reveal = smoothstep(b.reveal - 0.05, b.reveal + 0.12, p);
      const h = b.h * reveal;
      const bob = b.tower ? Math.sin(time * 0.5 + i) * 0.15 : 0;
      dummy.position.set(b.x, FLOOR_Y + h / 2 + bob, b.z);
      dummy.scale.set(b.w, Math.max(h, 0.001), b.w);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
      color.copy(b.c).multiplyScalar(0.4 + reveal * 0.6);
      meshRef.current.setColorAt(i, color);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
    if (meshRef.current.instanceColor)
      meshRef.current.instanceColor.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        emissive="#00F5FF"
        emissiveIntensity={0.4}
        color="#0a1030"
        transparent
        opacity={0.9}
        metalness={0.6}
        roughness={0.3}
      />
    </instancedMesh>
  );
}

export default function DigitalCity() {
  return (
    <group>
      <GridFloor />
      <Skyline />
    </group>
  );
}
