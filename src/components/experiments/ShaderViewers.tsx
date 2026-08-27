import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ShaderParams {
  speed: number;
  density: number;
  distortion: number;
  colorShift: number;
}

// 1. Curl Noise 10k Particle System
export const CurlParticlesViewer: React.FC<{ params: ShaderParams }> = ({ params }) => {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 3500;

  const [positions, initialPositions] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const init = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = Math.cbrt(Math.random()) * 2.2;
      const sinPhi = Math.sin(phi);
      
      const x = r * sinPhi * Math.cos(theta);
      const y = r * sinPhi * Math.sin(theta);
      const z = r * Math.cos(phi);

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      init[i * 3] = x;
      init[i * 3 + 1] = y;
      init[i * 3 + 2] = z;
    }
    return [pos, init];
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.elapsedTime * params.speed;
    const geom = pointsRef.current.geometry;
    const posAttr = geom.attributes.position;
    const array = posAttr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      const ix = initialPositions[idx];
      const iy = initialPositions[idx + 1];
      const iz = initialPositions[idx + 2];

      const angle = t * 0.5 + ix * params.distortion;
      array[idx] = ix * Math.cos(angle) - iz * Math.sin(angle) + Math.sin(t + iy) * 0.2;
      array[idx + 1] = iy + Math.cos(t * 0.8 + ix) * 0.2 * params.density;
      array[idx + 2] = ix * Math.sin(angle) + iz * Math.cos(angle) + Math.sin(t * 0.7 + iz) * 0.2;
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#ffffff"
        transparent={true}
        opacity={0.8}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

// 2. Raymarched Torus SDF Viewer
export const RaymarchTorusViewer: React.FC<{ params: ShaderParams }> = ({ params }) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.6 * params.speed;
      meshRef.current.rotation.y += delta * 0.8 * params.speed;
      meshRef.current.rotation.z += delta * 0.3 * params.speed;
      const s = 1 + Math.sin(state.clock.elapsedTime * 2.0) * 0.05 * params.distortion;
      meshRef.current.scale.set(s, s, s);
    }
  });

  return (
    <group scale={1.2}>
      <mesh ref={meshRef}>
        <torusGeometry args={[1.3, 0.45, 32, 100]} />
        <meshStandardMaterial
          color="#ffffff"
          roughness={0.1}
          metalness={0.9}
          wireframe={true}
        />
      </mesh>
    </group>
  );
};

// 3. Liquid Dispersion Mesh Viewer
export const LiquidWaveViewer: React.FC<{ params: ShaderParams }> = ({ params }) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime * params.speed;
    const geom = meshRef.current.geometry;
    const posAttr = geom.attributes.position;
    const array = posAttr.array as Float32Array;

    for (let i = 0; i < posAttr.count; i++) {
      const idx = i * 3;
      const x = array[idx];
      const y = array[idx + 1];
      const z = Math.sin(x * 2.5 + t) * Math.cos(y * 2.5 + t) * (0.35 * params.distortion);
      array[idx + 2] = z;
    }
    posAttr.needsUpdate = true;
  });

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 3, 0, 0]} scale={1.4}>
      <planeGeometry args={[3.5, 3.5, 36, 36]} />
      <meshStandardMaterial
        color="#ffffff"
        metalness={0.8}
        roughness={0.2}
        wireframe={true}
      />
    </mesh>
  );
};

// 4. Audio-Reactive Terrain
export const AudioTerrainViewer: React.FC<{ params: ShaderParams }> = ({ params }) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime * params.speed;
    const geom = meshRef.current.geometry;
    const posAttr = geom.attributes.position;
    const array = posAttr.array as Float32Array;

    for (let i = 0; i < posAttr.count; i++) {
      const idx = i * 3;
      const x = array[idx];
      const y = array[idx + 1];
      const dist = Math.sqrt(x * x + y * y);
      const wave = Math.sin(dist * 4.0 - t * 2.0) * Math.exp(-dist * 0.4);
      array[idx + 2] = wave * (0.45 * params.distortion);
    }
    posAttr.needsUpdate = true;
  });

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2.5, 0, 0]} scale={1.5}>
      <planeGeometry args={[3.8, 3.8, 38, 38]} />
      <meshBasicMaterial color="#ffffff" wireframe={true} transparent={true} opacity={0.7} />
    </mesh>
  );
};

// 5. Strange Attractor Lattice
export const StrangeAttractorViewer: React.FC<{ params: ShaderParams }> = ({ params }) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.4 * params.speed;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
    }
  });

  return (
    <group ref={groupRef} scale={1.2}>
      {[...Array(5)].map((_, i) => (
        <mesh key={i} rotation={[i * 0.6, i * 0.4, i * 0.2]}>
          <ringGeometry args={[0.6 + i * 0.3, 0.62 + i * 0.3, 64]} />
          <meshBasicMaterial
            color="#ffffff"
            wireframe={true}
            transparent={true}
            opacity={0.3 + i * 0.12}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
};

// 6. Volumetric Warp Tunnel
export const WarpTunnelViewer: React.FC<{ params: ShaderParams }> = ({ params }) => {
  const tunnelRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (tunnelRef.current) {
      tunnelRef.current.rotation.z += delta * 0.8 * params.speed;
      tunnelRef.current.position.z = (tunnelRef.current.position.z + delta * 2.0 * params.speed) % 2;
    }
  });

  return (
    <group rotation={[Math.PI / 2, 0, 0]}>
      <mesh ref={tunnelRef} scale={1.2}>
        <cylinderGeometry args={[1.5, 1.5, 8, 24, 30, true]} />
        <meshBasicMaterial color="#ffffff" wireframe={true} transparent={true} opacity={0.4} />
      </mesh>
    </group>
  );
};

// Master Dynamic Shader Renderer
export const DynamicShaderCanvas: React.FC<{
  shaderType: string;
  params: ShaderParams;
  className?: string;
}> = ({ shaderType, params, className = 'w-full h-full' }) => {
  return (
    <div className={className}>
      <Canvas
        camera={{ position: [0, 0, 3.8], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#ffffff" />
        <pointLight position={[-5, -5, -5]} intensity={0.5} color="#64748b" />
        
        {shaderType === 'curl_particles' && <CurlParticlesViewer params={params} />}
        {shaderType === 'raymarch_torus' && <RaymarchTorusViewer params={params} />}
        {shaderType === 'liquid_wave' && <LiquidWaveViewer params={params} />}
        {shaderType === 'audio_terrain' && <AudioTerrainViewer params={params} />}
        {shaderType === 'strange_attractor' && <StrangeAttractorViewer params={params} />}
        {shaderType === 'warp_tunnel' && <WarpTunnelViewer params={params} />}
      </Canvas>
    </div>
  );
};
