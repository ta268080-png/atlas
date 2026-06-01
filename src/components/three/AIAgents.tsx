"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface AgentNode {
  position: THREE.Vector3;
  orbitRadius: number;
  orbitSpeed: number;
  orbitOffset: number;
  verticalOffset: number;
  scale: number;
  color: THREE.Color;
}

function EnergyStream({
  start,
  end,
  color,
}: {
  start: THREE.Vector3;
  end: THREE.Vector3;
  color: string;
}) {
  const lineRef = useRef<THREE.Line | null>(null);

  const geometry = useMemo(() => {
    const points = [];
    const segments = 20;
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const point = new THREE.Vector3().lerpVectors(start, end, t);
      // Add a slight curve
      point.y += Math.sin(t * Math.PI) * 0.3;
      points.push(point);
    }
    return new THREE.BufferGeometry().setFromPoints(points);
  }, [start, end]);

  useFrame((state) => {
    if (lineRef.current) {
      const material = lineRef.current.material as THREE.LineBasicMaterial;
      material.opacity = 0.3 + Math.sin(state.clock.elapsedTime * 2) * 0.2;
    }
  });

  return (
    <primitive
      object={new THREE.Line(geometry, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending }))}
      ref={lineRef}
    />
  );
}

function AgentSphere({
  node,
  index,
}: {
  node: AgentNode;
  index: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.elapsedTime;
      const angle = time * node.orbitSpeed + node.orbitOffset;

      meshRef.current.position.x = Math.cos(angle) * node.orbitRadius;
      meshRef.current.position.z = Math.sin(angle) * node.orbitRadius;
      meshRef.current.position.y =
        node.verticalOffset + Math.sin(time * 0.5 + index) * 0.3;

      // Pulse effect
      const pulse = 1 + Math.sin(time * 2 + index * 0.5) * 0.1;
      meshRef.current.scale.setScalar(node.scale * pulse);

      if (glowRef.current) {
        glowRef.current.position.copy(meshRef.current.position);
        glowRef.current.scale.setScalar(node.scale * pulse * 2);
      }
    }
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[0.12, 1]} />
        <meshStandardMaterial
          color={node.color}
          emissive={node.color}
          emissiveIntensity={0.8}
          transparent
          opacity={0.9}
        />
      </mesh>
      <mesh ref={glowRef}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshBasicMaterial
          color={node.color}
          transparent
          opacity={0.15}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

export default function AIAgents() {
  const groupRef = useRef<THREE.Group>(null);
  const agentCount = 80;

  const agents: AgentNode[] = useMemo(() => {
    const colors = [
      new THREE.Color("#00F5FF"),
      new THREE.Color("#7B61FF"),
      new THREE.Color("#00FFB2"),
      new THREE.Color("#66FFFF"),
    ];

    return Array.from({ length: agentCount }, (_, i) => {
      const layer = Math.floor(i / 20);
      const baseRadius = 5 + layer * 1.5;

      return {
        position: new THREE.Vector3(),
        orbitRadius: baseRadius + (Math.random() - 0.5) * 1,
        orbitSpeed: (0.1 + Math.random() * 0.15) * (i % 2 === 0 ? 1 : -1),
        orbitOffset: (i / agentCount) * Math.PI * 2,
        verticalOffset: (Math.random() - 0.5) * 3,
        scale: 0.8 + Math.random() * 0.5,
        color: colors[i % colors.length],
      };
    });
  }, []);

  // Connection lines (only a subset for performance)
  const connections = useMemo(() => {
    const lines: { start: THREE.Vector3; end: THREE.Vector3; color: string }[] = [];
    const center = new THREE.Vector3(0, 0, 0);

    for (let i = 0; i < 20; i++) {
      const angle = (i / 20) * Math.PI * 2;
      const radius = agents[i]?.orbitRadius || 5;
      const start = new THREE.Vector3(
        Math.cos(angle) * radius,
        agents[i]?.verticalOffset || 0,
        Math.sin(angle) * radius
      );
      lines.push({
        start: center,
        end: start,
        color: i % 2 === 0 ? "#00F5FF" : "#7B61FF",
      });
    }

    return lines;
  }, [agents]);

  return (
    <group ref={groupRef}>
      {agents.map((agent, i) => (
        <AgentSphere key={i} node={agent} index={i} />
      ))}
      {connections.map((conn, i) => (
        <EnergyStream
          key={`conn-${i}`}
          start={conn.start}
          end={conn.end}
          color={conn.color}
        />
      ))}
    </group>
  );
}
