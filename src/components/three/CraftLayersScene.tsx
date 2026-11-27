'use client';

import { Component, useEffect, useRef, useState, type ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

interface LayerInspectorProps {
  expanded: boolean;
}

class LayersErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

const LAYER_SPECS = [
  { color: '#18181B', emissive: '#27272A', size: [2.6, 1.5, 0.04] as [number, number, number] },
  { color: '#111114', emissive: '#065F46', size: [2.25, 1.25, 0.04] as [number, number, number] },
  { color: '#0F172A', emissive: '#0E7490', size: [1.85, 0.95, 0.04] as [number, number, number] },
  { color: '#10B981', emissive: '#10B981', size: [1.1, 0.34, 0.05] as [number, number, number] },
];

function ExplodedLayers({ expanded }: LayerInspectorProps) {
  const stackRef = useRef<THREE.Group>(null);
  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (stackRef.current) {
      stackRef.current.rotation.y = Math.sin(t * 0.35) * 0.32 - 0.35;
      stackRef.current.rotation.x = 0.22;
    }
    meshRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const targetZ = expanded ? (idx - 1.5) * 0.48 : (idx - 1.5) * 0.08;
      mesh.position.z = THREE.MathUtils.lerp(mesh.position.z, targetZ, Math.min(1, delta * 6));
    });
  });

  return (
    <group ref={stackRef}>
      {LAYER_SPECS.map((layer, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            meshRefs.current[idx] = el;
          }}
          position={[0, idx === 3 ? -0.22 : 0, (idx - 1.5) * 0.45]}
        >
          <boxGeometry args={layer.size} />
          <meshStandardMaterial
            color={layer.color}
            emissive={layer.emissive}
            emissiveIntensity={idx === 3 ? 0.55 : 0.25}
            metalness={0.5}
            roughness={0.25}
            transparent
            opacity={idx === 3 ? 0.92 : 0.78}
          />
        </mesh>
      ))}
    </group>
  );
}

export function CraftLayersScene({ expanded }: LayerInspectorProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const fallback = (
    <div className="flex h-full items-center justify-center bg-zinc-950 font-mono text-xs text-zinc-500">
      3D UI Layer Inspector
    </div>
  );

  return (
    <div className="relative h-60 w-full overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950">
      <div className="pointer-events-none absolute top-2.5 left-3 z-10 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
        3D Z-DEPTH LAYER STACK ({expanded ? 'CRAFTED SEPARATION' : 'FLAT AI STACK'})
      </div>
      {mounted ? (
        <LayersErrorBoundary fallback={fallback}>
          <Canvas
            dpr={[1, 1.75]}
            style={{ width: '100%', height: '100%' }}
            camera={{ position: [0, 0.2, 4.1], fov: 38 }}
          >
            <ambientLight intensity={0.55} />
            <directionalLight position={[3, 4, 4]} intensity={1.4} />
            <pointLight position={[-3, 1, 2]} intensity={1} color="#22D3EE" />
            <ExplodedLayers expanded={expanded} />
            <OrbitControls enableZoom={false} enablePan={false} />
          </Canvas>
        </LayersErrorBoundary>
      ) : (
        fallback
      )}
    </div>
  );
}
