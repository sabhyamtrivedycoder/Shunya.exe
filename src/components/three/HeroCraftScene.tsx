'use client';

import { Component, useEffect, useRef, useState, type ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

export type SceneCraftMode = 'vibe' | 'crafted';

interface WebGLBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface WebGLBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<WebGLBoundaryProps, WebGLBoundaryState> {
  state: WebGLBoundaryState = { hasError: false };

  static getDerivedStateFromError(): WebGLBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function CraftSculpture({ mode }: { mode: SceneCraftMode }) {
  const groupRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  const isCrafted = mode === 'crafted';

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * (isCrafted ? 0.28 : 0.65);
    }
    if (ringARef.current) {
      ringARef.current.rotation.x = Math.sin(t * 0.5) * 0.4 + 0.6;
      ringARef.current.rotation.z += delta * 0.35;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.y = Math.cos(t * 0.4) * 0.4 - 0.5;
      ringBRef.current.rotation.x -= delta * 0.25;
    }
    if (coreRef.current) {
      const pulse = 1 + Math.sin(t * 2) * (isCrafted ? 0.03 : 0.08);
      coreRef.current.scale.setScalar(pulse);
    }
  });

  const panelPositions: [number, number, number][] = [
    [-1.45, 0.55, 0.4],
    [1.45, -0.45, 0.35],
    [0.2, 1.35, -0.5],
  ];

  return (
    <group ref={groupRef}>
      <Float speed={isCrafted ? 1.6 : 3.2} rotationIntensity={0.25} floatIntensity={0.45}>
        {/* Central architectural core */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[0.92, isCrafted ? 1 : 0]} />
          <meshStandardMaterial
            color={isCrafted ? '#0F172A' : '#581C87'}
            emissive={isCrafted ? '#10B981' : '#C026D3'}
            emissiveIntensity={isCrafted ? 0.55 : 0.85}
            metalness={0.85}
            roughness={0.2}
            wireframe={!isCrafted}
          />
        </mesh>

        {/* Inner wireframe overlay in crafted mode for technical precision */}
        {isCrafted && (
          <mesh scale={1.06}>
            <icosahedronGeometry args={[0.92, 1]} />
            <meshBasicMaterial color="#22D3EE" wireframe transparent opacity={0.28} />
          </mesh>
        )}

        {/* Precision orbital rings */}
        <mesh ref={ringARef}>
          <torusGeometry args={[1.55, 0.022, 16, 96]} />
          <meshStandardMaterial
            color={isCrafted ? '#10B981' : '#A855F7'}
            emissive={isCrafted ? '#10B981' : '#A855F7'}
            emissiveIntensity={0.6}
            metalness={0.9}
            roughness={0.15}
          />
        </mesh>

        <mesh ref={ringBRef}>
          <torusGeometry args={[1.85, 0.016, 16, 96]} />
          <meshStandardMaterial
            color={isCrafted ? '#22D3EE' : '#EC4899'}
            emissive={isCrafted ? '#22D3EE' : '#EC4899'}
            emissiveIntensity={0.5}
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>

        {/* Orbiting UI plane shards */}
        {panelPositions.map((pos, idx) => (
          <mesh key={idx} position={pos} rotation={[0.2 * idx, 0.5 * idx, 0.1]}>
            <boxGeometry args={[0.68, 0.42, 0.03]} />
            <meshStandardMaterial
              color={isCrafted ? '#18181B' : '#3B0764'}
              emissive={isCrafted ? '#10B981' : '#E879F9'}
              emissiveIntensity={isCrafted ? 0.18 : 0.45}
              metalness={0.65}
              roughness={0.25}
              wireframe={!isCrafted}
            />
          </mesh>
        ))}
      </Float>

      <Sparkles
        count={isCrafted ? 48 : 30}
        scale={5.2}
        size={isCrafted ? 1.8 : 2.5}
        speed={isCrafted ? 0.35 : 0.9}
        color={isCrafted ? '#10B981' : '#D946EF'}
      />
    </group>
  );
}

export function HeroCraftScene() {
  const [mode, setMode] = useState<SceneCraftMode>('crafted');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const fallbackView = (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#0D0D10] p-6 text-center font-mono text-xs text-zinc-400">
      <div className="h-16 w-16 rounded-full border border-emerald-500/40 bg-emerald-500/10" />
      <p className="mt-4 text-zinc-200">shunya.exe Spatial Craft Core</p>
      <p className="mt-1 text-zinc-500">Interactive 3D WebGL preview active in WebGL-enabled browsers.</p>
    </div>
  );

  return (
    <div className="relative h-[400px] w-full overflow-hidden rounded-xl border border-zinc-800 bg-[#0D0D10] shadow-2xl sm:h-[450px]">
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between border-b border-zinc-800/80 bg-[#09090B]/75 px-4 py-2.5 font-mono text-[11px] backdrop-blur-sm">
        <div className="flex items-center gap-2 text-zinc-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span>WEBGL // SPATIAL CRAFT ENGINE</span>
        </div>
        <span className="text-zinc-500">DRAG TO ORBIT</span>
      </div>

      <div className="h-full w-full">
        {mounted ? (
          <WebGLErrorBoundary fallback={fallbackView}>
            <Canvas
              dpr={[1, 2]}
              style={{ width: '100%', height: '100%' }}
              camera={{ position: [0, 0.3, 4.9], fov: 42 }}
              gl={{ antialias: true, alpha: true }}
            >
              <ambientLight intensity={0.45} />
              <directionalLight position={[4, 5, 4]} intensity={1.6} color="#FAFAFA" />
              <pointLight
                position={[-3, -2, 3]}
                intensity={1.4}
                color={mode === 'crafted' ? '#10B981' : '#D946EF'}
              />
              <pointLight
                position={[3, 2, -2]}
                intensity={1.1}
                color={mode === 'crafted' ? '#22D3EE' : '#8B5CF6'}
              />
              <CraftSculpture mode={mode} />
              <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.7} />
            </Canvas>
          </WebGLErrorBoundary>
        ) : (
          fallbackView
        )}
      </div>

      <div className="absolute inset-x-3 bottom-3 z-10 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-zinc-800 bg-[#09090B]/85 px-3 py-2 font-mono text-[11px] backdrop-blur-md">
        <span className="text-zinc-400">
          PASS: <span className="text-zinc-100">{mode === 'crafted' ? 'CRAFTED SURFACE' : 'RAW AI WIREFRAME'}</span>
        </span>
        <div className="inline-flex rounded border border-zinc-800 bg-zinc-950 p-0.5">
          <button
            type="button"
            onClick={() => setMode('vibe')}
            className={`rounded px-2.5 py-1 transition-colors cursor-pointer ${
              mode === 'vibe' ? 'bg-purple-500/20 text-purple-300' : 'text-zinc-500 hover:text-zinc-200'
            }`}
          >
            WIREFRAME
          </button>
          <button
            type="button"
            onClick={() => setMode('crafted')}
            className={`rounded px-2.5 py-1 transition-colors cursor-pointer ${
              mode === 'crafted'
                ? 'bg-emerald-500/20 text-emerald-400'
                : 'text-zinc-500 hover:text-zinc-200'
            }`}
          >
            CRAFTED
          </button>
        </div>
      </div>
    </div>
  );
}
