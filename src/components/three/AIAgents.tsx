"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Billboard, Text } from "@react-three/drei";
import * as THREE from "three";
import { useAtlasStore } from "@/stores/useAtlasStore";

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.min(Math.max((x - edge0) / (edge1 - edge0), 0), 1);
  return t * t * (3 - 2 * t);
}

const AGENT_NAMES = [
  "Sales AI",
  "Marketing AI",
  "Voice AI",
  "CRM AI",
  "Analytics AI",
  "Research AI",
  "Finance AI",
  "Operations AI",
  "Support AI",
  "Content AI",
  "Recruitment AI",
  "Automation AI",
  "Insights AI",
  "Strategy AI",
];

const PALETTE = [
  new THREE.Color("#00F5FF"),
  new THREE.Color("#7B61FF"),
  new THREE.Color("#00FFB2"),
  new THREE.Color("#66FFFF"),
];

interface PrimaryAgent {
  orbitRadius: number;
  orbitSpeed: number;
  orbitOffset: number;
  verticalOffset: number;
  color: THREE.Color;
  reveal: number; // scroll threshold for sequential appearance
}

export default function AIAgents() {
  const COUNT = AGENT_NAMES.length;
  const AMBIENT = 90;
  const PARTICLES_PER_LINE = 6;

  // Primary named agents
  const agents: PrimaryAgent[] = useMemo(() => {
    return AGENT_NAMES.map((_, i) => {
      const ring = i % 2; // two inner rings
      const radius = 3.3 + ring * 1.1;
      return {
        orbitRadius: radius,
        orbitSpeed: (0.12 + (i % 3) * 0.04) * (i % 2 === 0 ? 1 : -1),
        orbitOffset: (i / COUNT) * Math.PI * 2,
        verticalOffset: ((i % 5) - 2) * 0.5,
        color: PALETTE[i % PALETTE.length],
        // staggered reveal across phase 3 (0.4 -> 0.62)
        reveal: 0.4 + (i / COUNT) * 0.22,
      };
    });
  }, [COUNT]);

  // Refs to each agent group
  const agentGroups = useRef<(THREE.Group | null)[]>([]);

  // Energy streams (core -> agent), one segment each
  const linesRef = useRef<THREE.LineSegments>(null);
  const linePositions = useMemo(
    () => new Float32Array(COUNT * 2 * 3),
    [COUNT]
  );

  // Traveling light particles along the streams
  const travelRef = useRef<THREE.Points>(null);
  const travelPositions = useMemo(
    () => new Float32Array(COUNT * PARTICLES_PER_LINE * 3),
    [COUNT]
  );
  const travelOffsets = useMemo(() => {
    const arr = new Float32Array(COUNT * PARTICLES_PER_LINE);
    for (let i = 0; i < arr.length; i++) arr[i] = Math.random();
    return arr;
  }, [COUNT]);

  // Ambient instanced nodes (density for phase 4)
  const ambientRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const ambientData = useMemo(() => {
    return Array.from({ length: AMBIENT }, (_, i) => {
      const layer = Math.floor(i / 30);
      const radius = 5.5 + layer * 1.6 + Math.random();
      return {
        radius,
        speed: (0.05 + Math.random() * 0.1) * (i % 2 === 0 ? 1 : -1),
        offset: Math.random() * Math.PI * 2,
        vy: (Math.random() - 0.5) * 5,
        scale: 0.5 + Math.random() * 0.6,
        reveal: 0.6 + Math.random() * 0.25,
      };
    });
  }, []);

  const tmp = useMemo(() => new THREE.Vector3(), []);
  const corePos = useMemo(() => new THREE.Vector3(0, 0, 0), []);

  useFrame((state) => {
    const p = useAtlasStore.getState().scrollProgress;
    const time = state.clock.elapsedTime;
    const streamActivate = smoothstep(0.4, 0.6, p);

    // --- Primary agents ---
    for (let i = 0; i < COUNT; i++) {
      const a = agents[i];
      const angle = time * a.orbitSpeed + a.orbitOffset;
      const x = Math.cos(angle) * a.orbitRadius;
      const z = Math.sin(angle) * a.orbitRadius;
      const y = a.verticalOffset + Math.sin(time * 0.5 + i) * 0.3;

      const g = agentGroups.current[i];
      const reveal = smoothstep(a.reveal - 0.05, a.reveal + 0.08, p);
      const pulse = 1 + Math.sin(time * 2 + i * 0.5) * 0.12;
      if (g) {
        g.position.set(x, y, z);
        g.scale.setScalar(reveal * pulse);
      }

      // line: core -> agent
      linePositions[i * 6 + 0] = 0;
      linePositions[i * 6 + 1] = 0;
      linePositions[i * 6 + 2] = 0;
      linePositions[i * 6 + 3] = x * reveal;
      linePositions[i * 6 + 4] = y * reveal;
      linePositions[i * 6 + 5] = z * reveal;

      // traveling particles along this line
      for (let k = 0; k < PARTICLES_PER_LINE; k++) {
        const idx = i * PARTICLES_PER_LINE + k;
        let t = (travelOffsets[idx] + time * 0.35) % 1;
        // bidirectional feel: alternate direction
        if (i % 2 === 1) t = 1 - t;
        tmp.set(0, 0, 0).lerp(new THREE.Vector3(x, y, z), t);
        tmp.y += Math.sin(t * Math.PI) * 0.35;
        travelPositions[idx * 3 + 0] = tmp.x * reveal;
        travelPositions[idx * 3 + 1] = tmp.y * reveal;
        travelPositions[idx * 3 + 2] = tmp.z * reveal;
      }
    }

    if (linesRef.current) {
      linesRef.current.geometry.attributes.position.needsUpdate = true;
      const mat = linesRef.current.material as THREE.LineBasicMaterial;
      mat.opacity = 0.35 * streamActivate;
    }
    if (travelRef.current) {
      travelRef.current.geometry.attributes.position.needsUpdate = true;
      const mat = travelRef.current.material as THREE.PointsMaterial;
      mat.opacity = streamActivate;
    }

    // --- Ambient instanced nodes ---
    if (ambientRef.current) {
      for (let i = 0; i < AMBIENT; i++) {
        const d = ambientData[i];
        const angle = time * d.speed + d.offset;
        const x = Math.cos(angle) * d.radius;
        const z = Math.sin(angle) * d.radius;
        const y = d.vy + Math.sin(time * 0.4 + i) * 0.4;
        const reveal = smoothstep(d.reveal - 0.05, d.reveal + 0.1, p);
        dummy.position.set(x, y, z);
        dummy.scale.setScalar(d.scale * reveal * 0.18);
        dummy.updateMatrix();
        ambientRef.current.setMatrixAt(i, dummy.matrix);
      }
      ambientRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* Primary agents */}
      {agents.map((agent, i) => (
        <group
          key={i}
          ref={(el) => {
            agentGroups.current[i] = el;
          }}
          scale={0}
        >
          <mesh>
            <icosahedronGeometry args={[0.16, 1]} />
            <meshStandardMaterial
              color={agent.color}
              emissive={agent.color}
              emissiveIntensity={0.9}
              transparent
              opacity={0.95}
            />
          </mesh>
          {/* glow halo */}
          <mesh scale={2.2}>
            <sphereGeometry args={[0.16, 16, 16]} />
            <meshBasicMaterial
              color={agent.color}
              transparent
              opacity={0.12}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
          {/* holographic label */}
          <Billboard position={[0, 0.42, 0]}>
            <Text
              fontSize={0.16}
              color="#ffffff"
              anchorX="center"
              anchorY="middle"
              outlineWidth={0.004}
              outlineColor="#00F5FF"
            >
              {AGENT_NAMES[i]}
            </Text>
          </Billboard>
        </group>
      ))}

      {/* Ambient instanced nodes */}
      <instancedMesh ref={ambientRef} args={[undefined, undefined, AMBIENT]}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#66FFFF"
          emissive="#00F5FF"
          emissiveIntensity={0.8}
          transparent
          opacity={0.9}
        />
      </instancedMesh>

      {/* Energy stream lines */}
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#00F5FF"
          transparent
          opacity={0}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>

      {/* Traveling light particles */}
      <points ref={travelRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[travelPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.09}
          color="#00FFB2"
          transparent
          opacity={0}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}
