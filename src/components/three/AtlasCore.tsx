"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useAtlasStore } from "@/stores/useAtlasStore";

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.min(Math.max((x - edge0) / (edge1 - edge0), 0), 1);
  return t * t * (3 - 2 * t);
}

// Inner Energy Sphere — living plasma
function EnergySphere() {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPower: { value: 0 }, // 0 = dormant, 1 = fully online
      uColor1: { value: new THREE.Color("#00F5FF") },
      uColor2: { value: new THREE.Color("#7B61FF") },
      uColor3: { value: new THREE.Color("#00FFB2") },
    }),
    []
  );

  const vertexShader = `
    varying vec3 vNormal;
    varying vec3 vPosition;
    varying vec2 vUv;
    uniform float uTime;
    uniform float uPower;

    vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
    vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

    float snoise(vec3 v) {
      const vec2 C = vec2(1.0/6.0, 1.0/3.0);
      const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
      vec3 i = floor(v + dot(v, C.yyy));
      vec3 x0 = v - i + dot(i, C.xxx);
      vec3 g = step(x0.yzx, x0.xyz);
      vec3 l = 1.0 - g;
      vec3 i1 = min(g.xyz, l.zxy);
      vec3 i2 = max(g.xyz, l.zxy);
      vec3 x1 = x0 - i1 + C.xxx;
      vec3 x2 = x0 - i2 + C.yyy;
      vec3 x3 = x0 - D.yyy;
      i = mod289(i);
      vec4 p = permute(permute(permute(
        i.z + vec4(0.0, i1.z, i2.z, 1.0))
        + i.y + vec4(0.0, i1.y, i2.y, 1.0))
        + i.x + vec4(0.0, i1.x, i2.x, 1.0));
      float n_ = 0.142857142857;
      vec3 ns = n_ * D.wyz - D.xzx;
      vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
      vec4 x_ = floor(j * ns.z);
      vec4 y_ = floor(j - 7.0 * x_);
      vec4 x = x_ * ns.x + ns.yyyy;
      vec4 y = y_ * ns.x + ns.yyyy;
      vec4 h = 1.0 - abs(x) - abs(y);
      vec4 b0 = vec4(x.xy, y.xy);
      vec4 b1 = vec4(x.zw, y.zw);
      vec4 s0 = floor(b0)*2.0 + 1.0;
      vec4 s1 = floor(b1)*2.0 + 1.0;
      vec4 sh = -step(h, vec4(0.0));
      vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
      vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
      vec3 p0 = vec3(a0.xy, h.x);
      vec3 p1 = vec3(a0.zw, h.y);
      vec3 p2 = vec3(a1.xy, h.z);
      vec3 p3 = vec3(a1.zw, h.w);
      vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
      p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
      vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
      m = m * m;
      return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
    }

    void main() {
      vUv = uv;
      vNormal = normal;
      float amp = 0.08 + uPower * 0.12;
      float noise = snoise(position * 2.0 + uTime * 0.3) * amp;
      float noise2 = snoise(position * 4.0 + uTime * 0.5) * amp * 0.4;
      vec3 newPosition = position + normal * (noise + noise2);
      vPosition = newPosition;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
    }
  `;

  const fragmentShader = `
    varying vec3 vNormal;
    varying vec3 vPosition;
    varying vec2 vUv;
    uniform float uTime;
    uniform float uPower;
    uniform vec3 uColor1;
    uniform vec3 uColor2;
    uniform vec3 uColor3;

    void main() {
      float fresnel = pow(1.0 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.0);
      float pattern = sin(vPosition.x * 10.0 + uTime) * sin(vPosition.y * 10.0 + uTime * 0.7) * sin(vPosition.z * 10.0 + uTime * 0.5);
      vec3 color = mix(uColor1, uColor2, vUv.y + sin(uTime * 0.5) * 0.3);
      color = mix(color, uColor3, pattern * 0.5 + 0.5);
      color += fresnel * uColor1 * 0.5;
      // Power level controls overall brightness (power-on effect)
      color *= (0.25 + uPower * 0.9);
      float alpha = (0.45 + fresnel * 0.4) * (0.4 + uPower * 0.6);
      gl_FragColor = vec4(color, alpha);
    }
  `;

  useFrame((state) => {
    const p = useAtlasStore.getState().scrollProgress;
    const power = smoothstep(0.0, 0.25, p);
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      materialRef.current.uniforms.uPower.value = power;
    }
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.1;
      meshRef.current.rotation.x =
        Math.sin(state.clock.elapsedTime * 0.05) * 0.1;
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 1.5) * 0.03 * power;
      meshRef.current.scale.setScalar((0.6 + power * 0.4) * pulse);
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1.2, 64, 64]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

// Quantum Rings — activate in phase 2
function QuantumRings() {
  const groupRef = useRef<THREE.Group>(null);
  const ringCount = 4;

  const rings = useMemo(() => {
    return Array.from({ length: ringCount }, (_, i) => ({
      radius: 1.8 + i * 0.5,
      rotationSpeed: (0.3 - i * 0.05) * (i % 2 === 0 ? 1 : -1),
      tilt: (i * Math.PI) / ringCount + Math.PI / 6,
      thickness: 0.02,
    }));
  }, []);

  useFrame((state) => {
    const p = useAtlasStore.getState().scrollProgress;
    const activate = smoothstep(0.2, 0.4, p);
    if (groupRef.current) {
      groupRef.current.children.forEach((child, i) => {
        child.rotation.z =
          state.clock.elapsedTime * rings[i].rotationSpeed * activate;
        child.rotation.x =
          rings[i].tilt + Math.sin(state.clock.elapsedTime * 0.2 + i) * 0.1;
        const mesh = child as THREE.Mesh;
        const mat = mesh.material as THREE.MeshStandardMaterial;
        mat.opacity = 0.7 * activate;
        mat.emissiveIntensity = 0.5 * activate;
        child.scale.setScalar(0.8 + activate * 0.2);
      });
    }
  });

  return (
    <group ref={groupRef}>
      {rings.map((ring, i) => (
        <mesh key={i} rotation={[ring.tilt, 0, 0]}>
          <torusGeometry args={[ring.radius, ring.thickness, 16, 128]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? "#00F5FF" : "#7B61FF"}
            emissive={i % 2 === 0 ? "#00F5FF" : "#7B61FF"}
            emissiveIntensity={0}
            transparent
            opacity={0}
          />
        </mesh>
      ))}
    </group>
  );
}

// Neural Processing Particles
function NeuralParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const particleCount = 1800;

  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 1.5 + Math.random() * 2.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = radius * Math.cos(phi);
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      const p = useAtlasStore.getState().scrollProgress;
      const activate = smoothstep(0.15, 0.45, p);
      const posArray = pointsRef.current.geometry.attributes.position
        .array as Float32Array;
      const time = state.clock.elapsedTime;
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        posArray[i3] += Math.sin(time * 0.5 + i * 0.01) * 0.002;
        posArray[i3 + 1] += Math.cos(time * 0.3 + i * 0.01) * 0.002;
        posArray[i3 + 2] += Math.sin(time * 0.4 + i * 0.02) * 0.002;
        const dist = Math.sqrt(
          posArray[i3] ** 2 + posArray[i3 + 1] ** 2 + posArray[i3 + 2] ** 2
        );
        if (dist > 4) {
          posArray[i3] *= 0.99;
          posArray[i3 + 1] *= 0.99;
          posArray[i3 + 2] *= 0.99;
        }
        if (dist < 1.3) {
          posArray[i3] *= 1.01;
          posArray[i3 + 1] *= 1.01;
          posArray[i3 + 2] *= 1.01;
        }
      }
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
      pointsRef.current.rotation.y = time * 0.05;
      const mat = pointsRef.current.material as THREE.PointsMaterial;
      mat.opacity = 0.6 * activate;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#00F5FF"
        transparent
        opacity={0}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// Outer Command Shell
function OuterShell() {
  const groupRef = useRef<THREE.Group>(null);

  const geometries = useMemo(() => {
    return Array.from({ length: 8 }, (_, i) => {
      const angle = (i / 8) * Math.PI * 2;
      const radius = 3.5;
      return {
        position: [
          Math.cos(angle) * radius,
          (Math.random() - 0.5) * 2,
          Math.sin(angle) * radius,
        ] as [number, number, number],
        scale: 0.15 + Math.random() * 0.15,
        speed: 0.2 + Math.random() * 0.3,
        type: i % 3,
      };
    });
  }, []);

  useFrame((state) => {
    const p = useAtlasStore.getState().scrollProgress;
    const activate = smoothstep(0.3, 0.6, p);
    if (groupRef.current) {
      const time = state.clock.elapsedTime;
      groupRef.current.children.forEach((child, i) => {
        child.rotation.x = time * geometries[i].speed;
        child.rotation.y = time * geometries[i].speed * 0.7;
        child.position.y = geometries[i].position[1] + Math.sin(time + i) * 0.3;
        const mat = (child as THREE.Mesh).material as THREE.MeshStandardMaterial;
        mat.opacity = 0.6 * activate;
        child.scale.setScalar(geometries[i].scale * activate);
      });
    }
  });

  return (
    <group ref={groupRef}>
      {geometries.map((geo, i) => (
        <mesh key={i} position={geo.position} scale={geo.scale}>
          {geo.type === 0 && <octahedronGeometry args={[1, 0]} />}
          {geo.type === 1 && <icosahedronGeometry args={[1, 0]} />}
          {geo.type === 2 && <dodecahedronGeometry args={[1, 0]} />}
          <meshStandardMaterial
            color={i % 2 === 0 ? "#00F5FF" : "#7B61FF"}
            emissive={i % 2 === 0 ? "#00F5FF" : "#7B61FF"}
            emissiveIntensity={0.3}
            wireframe
            transparent
            opacity={0}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function AtlasCore() {
  const groupRef = useRef<THREE.Group>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame(() => {
    const { scrollProgress: p, mousePosition: mouse } =
      useAtlasStore.getState();
    if (groupRef.current) {
      groupRef.current.rotation.y +=
        (mouse.x * 0.3 - groupRef.current.rotation.y) * 0.02;
      groupRef.current.rotation.x +=
        (mouse.y * 0.1 - groupRef.current.rotation.x) * 0.02;
    }
    if (lightRef.current) {
      lightRef.current.intensity = 0.3 + smoothstep(0, 0.25, p) * 2.2;
    }
  });

  return (
    <group ref={groupRef}>
      <EnergySphere />
      <QuantumRings />
      <NeuralParticles />
      <OuterShell />

      <pointLight ref={lightRef} color="#00F5FF" intensity={0.3} distance={12} decay={2} />
      <pointLight
        color="#7B61FF"
        intensity={1}
        distance={8}
        decay={2}
        position={[0, 2, 0]}
      />
    </group>
  );
}
