import React, { useState, useRef } from 'react';
import { servicesData } from '../../data/services';
import type { Service } from '../../types';
import { sound } from '../../sound/audioEngine';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { GlitchText } from '../ui/GlitchText';

// Floating 3D Geometric Mesh for active service
const FloatingGeometryPreview: React.FC<{ type: string }> = ({ type }) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.5;
      meshRef.current.rotation.y += delta * 0.8;
    }
  });

  return (
    <mesh ref={meshRef} scale={1.5}>
      {type === 'octahedron' && <octahedronGeometry args={[1.2, 0]} />}
      {type === 'torus' && <torusGeometry args={[1, 0.35, 16, 32]} />}
      {type === 'knot' && <torusKnotGeometry args={[0.8, 0.25, 64, 16]} />}
      {type === 'icosahedron' && <icosahedronGeometry args={[1.1, 0]} />}
      {type === 'sphere' && <sphereGeometry args={[1.1, 16, 16]} />}
      {type === 'box' && <boxGeometry args={[1.4, 1.4, 1.4]} />}
      {type === 'cylinder' && <cylinderGeometry args={[0.9, 0.9, 1.6, 16]} />}
      {type === 'ring' && <ringGeometry args={[0.6, 1.2, 16]} />}
      <meshBasicMaterial color="#ffffff" wireframe={true} transparent={true} opacity={0.6} />
    </mesh>
  );
};

interface ServicesSectionProps {
  onHoverState: (isHovered: boolean, text?: string) => void;
  onContactClick: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onHoverState, onContactClick }) => {
  const [activeService, setActiveService] = useState<Service>(servicesData[0]);

  return (
    <section id="services" className="relative w-full px-6 md:px-16 py-32 border-t border-white/10 z-10">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-12 border-b border-white/10 gap-8">
        <div>
          <div className="flex items-center space-x-3 mb-4">
            <span className="font-mono text-xs text-white/40 tracking-widest uppercase">
              CAPABILITIES // 01 — 08
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-white uppercase">
            <GlitchText text="STUDIO SERVICES" />
          </h2>
        </div>

        <p className="font-sans text-sm sm:text-base text-white/60 font-light max-w-md">
          End-to-end technical direction and creative engineering from initial R&D prototypes to global enterprise deployments.
        </p>
      </div>

      {/* Services Interactive Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12 items-start">
        
        {/* Left Interactive Services List */}
        <div className="lg:col-span-7 divide-y divide-white/10">
          {servicesData.map((service) => {
            const isSelected = activeService.id === service.id;
            return (
              <div
                key={service.id}
                onMouseEnter={() => {
                  setActiveService(service);
                  sound.playHoverSound();
                  onHoverState(true);
                }}
                onMouseLeave={() => onHoverState(false)}
                onClick={() => {
                  setActiveService(service);
                  sound.playClickSound();
                }}
                className={`py-6 sm:py-8 flex items-baseline justify-between transition-all duration-300 group cursor-pointer ${
                  isSelected ? 'text-white' : 'text-white/40 hover:text-white/80'
                }`}
              >
                <div className="flex items-baseline space-x-4 sm:space-x-8">
                  <span className="font-mono text-xs text-white/40">
                    {service.number}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight uppercase group-hover:translate-x-2 transition-transform duration-300">
                    {service.title}
                  </h3>
                </div>

                <div className="flex items-center space-x-3">
                  <span className="hidden sm:inline-block font-mono text-[10px] tracking-widest text-white/30 group-hover:text-white/70">
                    EXPLORE
                  </span>
                  <ArrowUpRight className={`w-5 h-5 transition-transform duration-300 ${isSelected ? 'text-white rotate-45' : 'text-white/30 group-hover:text-white'}`} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Dynamic 3D Geometry Preview & Capabilities Card */}
        <div className="lg:col-span-5 sticky top-28 p-8 rounded-xl bg-white/[0.02] border border-white/10 backdrop-blur-xl flex flex-col justify-between space-y-8">
          
          {/* 3D Wireframe Canvas */}
          <div className="relative aspect-square w-full rounded-lg bg-black/60 border border-white/5 overflow-hidden flex items-center justify-center">
            <Canvas camera={{ position: [0, 0, 3.5], fov: 45 }}>
              <ambientLight intensity={0.5} />
              <FloatingGeometryPreview type={activeService.geometryType} />
            </Canvas>

            <div className="absolute top-3 left-3 font-mono text-[9px] text-white/40 tracking-widest bg-black/80 px-2 py-1 rounded border border-white/10">
              GEOM // {activeService.geometryType.toUpperCase()}
            </div>
          </div>

          {/* Active Service Details */}
          <div className="space-y-4">
            <div>
              <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase block mb-1">
                {activeService.subtitle}
              </span>
              <h4 className="font-display text-2xl font-bold text-white uppercase tracking-tight">
                {activeService.title}
              </h4>
            </div>

            <p className="font-sans text-xs text-white/70 font-light leading-relaxed">
              {activeService.description}
            </p>

            {/* Capabilities */}
            <div className="space-y-2 pt-4 border-t border-white/10 font-mono text-xs">
              <span className="text-[10px] text-white/40 uppercase tracking-widest block mb-2">
                CORE DELIVERABLES
              </span>
              <div className="grid grid-cols-1 gap-2 mb-6">
                {activeService.capabilities.map((cap, i) => (
                  <div key={i} className="flex items-center space-x-2 text-white/80">
                    <CheckCircle2 className="w-3.5 h-3.5 text-white/50" />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => {
                  sound.playClickSound();
                  onContactClick();
                }}
                onMouseEnter={() => {
                  sound.playHoverSound();
                  onHoverState(true, 'INQUIRE');
                }}
                onMouseLeave={() => onHoverState(false)}
                className="w-full py-3 rounded-lg border border-white/20 hover:border-white hover:bg-white hover:text-black font-mono text-xs tracking-widest uppercase text-white transition-all flex items-center justify-center space-x-2"
              >
                <span>REQUEST {activeService.title} SCOPE</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};
