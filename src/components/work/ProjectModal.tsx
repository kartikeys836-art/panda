import React, { useEffect, useRef } from 'react';
import type { Project } from '../../types';
import { sound } from '../../sound/audioEngine';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { X, Award, ExternalLink, Cpu, Terminal, Sparkles, Activity } from 'lucide-react';
import { GlitchText } from '../ui/GlitchText';
import { MagneticButton } from '../ui/MagneticButton';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onHoverState: (isHovered: boolean, text?: string) => void;
}

// 3D Interactive Topology Artifact for Modal
const CaseStudy3DViewer: React.FC<{ accentColor: string }> = ({ accentColor }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireframeRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.4;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
    if (wireframeRef.current) {
      wireframeRef.current.rotation.y -= delta * 0.2;
      wireframeRef.current.rotation.z += delta * 0.1;
    }
  });

  return (
    <group scale={1.4}>
      <mesh ref={meshRef}>
        <torusKnotGeometry args={[1, 0.35, 128, 32]} />
        <meshStandardMaterial
          color="#18181b"
          metalness={0.9}
          roughness={0.15}
          wireframe={false}
        />
      </mesh>
      <mesh ref={wireframeRef} scale={1.15}>
        <torusKnotGeometry args={[1, 0.35, 64, 16]} />
        <meshBasicMaterial
          color={accentColor}
          wireframe={true}
          transparent={true}
          opacity={0.35}
        />
      </mesh>
    </group>
  );
};

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onHoverState }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-6 bg-black/90 backdrop-blur-2xl animate-fadeIn">
      {/* Container Drawer */}
      <div className="relative w-full h-full max-w-6xl max-h-[96vh] bg-[#09090b] border border-white/15 rounded-none md:rounded-xl overflow-y-auto flex flex-col justify-between shadow-[0_0_80px_rgba(0,0,0,0.9)]">
        
        {/* Top Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 md:px-10 py-5 bg-[#09090b]/90 backdrop-blur-md border-b border-white/10">
          <div className="flex items-center space-x-4">
            <span className="font-mono text-xs font-semibold tracking-widest text-white/50">
              CASE STUDY // {project.number}
            </span>
            <span className="text-white/20">•</span>
            <span className="font-mono text-xs text-white/80 tracking-widest uppercase">
              {project.category}
            </span>
          </div>

          <button
            onClick={() => {
              sound.playClickSound();
              onClose();
            }}
            onMouseEnter={() => {
              onHoverState(true, 'CLOSE');
              sound.playHoverSound();
            }}
            onMouseLeave={() => onHoverState(false)}
            aria-label="Close Case Study"
            className="p-2 rounded-full border border-white/20 hover:border-white text-white/70 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="px-6 md:px-12 py-8 space-y-12">
          
          {/* Main Hero Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-mono tracking-widest text-white/50 uppercase">
                {project.subtitle}
              </span>
              <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-white uppercase leading-none">
                <GlitchText text={project.title} />
              </h1>
              <p className="font-sans text-base md:text-lg text-white/80 font-light leading-relaxed">
                {project.description}
              </p>

              {/* Metadata Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-4 border-t border-white/10 font-mono text-xs">
                <div>
                  <span className="block text-[10px] text-white/40 tracking-widest uppercase mb-1">CLIENT</span>
                  <span className="text-white font-medium">{project.client}</span>
                </div>
                <div>
                  <span className="block text-[10px] text-white/40 tracking-widest uppercase mb-1">YEAR</span>
                  <span className="text-white font-medium">{project.year}</span>
                </div>
                <div>
                  <span className="block text-[10px] text-white/40 tracking-widest uppercase mb-1">ROLE</span>
                  <span className="text-white font-medium">{project.role}</span>
                </div>
              </div>
            </div>

            {/* Interactive 3D Case Study Topology Canvas */}
            <div className="lg:col-span-5 relative aspect-square w-full rounded-lg border border-white/10 bg-black/60 overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0">
                <Canvas camera={{ position: [0, 0, 4.2], fov: 45 }}>
                  <ambientLight intensity={0.5} />
                  <pointLight position={[10, 10, 10]} intensity={1.5} color={project.color} />
                  <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ffffff" />
                  <CaseStudy3DViewer accentColor={project.color} />
                </Canvas>
              </div>
              <div className="absolute bottom-3 left-3 font-mono text-[9px] text-white/50 tracking-widest flex items-center space-x-1.5 bg-black/80 px-2 py-1 rounded border border-white/10">
                <Activity className="w-3 h-3 text-emerald-400" />
                <span>INTERACTIVE GEOMETRY SHADER</span>
              </div>
            </div>
          </div>

          {/* Key Engineering Innovations */}
          <div className="space-y-6 pt-6 border-t border-white/10">
            <h3 className="font-mono text-xs tracking-widest text-white/50 uppercase flex items-center space-x-2">
              <Terminal className="w-4 h-4 text-white" />
              <span>CORE ARCHITECTURAL INNOVATIONS</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {project.details.map((detail, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-lg bg-white/[0.02] border border-white/10 flex flex-col justify-between space-y-4 hover:border-white/20 transition-colors"
                >
                  <span className="font-mono text-xs text-white/40">0{idx + 1} //</span>
                  <p className="font-sans text-sm text-white/80 font-light leading-relaxed">
                    {detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Telemetry & Awards */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-6 border-t border-white/10">
            {/* Tech Stack */}
            <div className="md:col-span-6 space-y-4">
              <span className="font-mono text-xs text-white/50 tracking-widest uppercase flex items-center space-x-2">
                <Cpu className="w-3.5 h-3.5 text-white" />
                <span>TECH STACK & LIBRARIES</span>
              </span>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-full border border-white/15 bg-white/5 font-mono text-xs text-white/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Recognitions & Awards */}
            <div className="md:col-span-6 space-y-4">
              <span className="font-mono text-xs text-white/50 tracking-widest uppercase flex items-center space-x-2">
                <Award className="w-3.5 h-3.5 text-white" />
                <span>RECOGNITION & AWARDS</span>
              </span>
              <div className="flex flex-wrap gap-2">
                {project.awards.map((award, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-full border border-white/15 bg-white/5 font-mono text-xs text-white/80 flex items-center space-x-1.5"
                  >
                    <Sparkles className="w-3 h-3 text-yellow-400" />
                    <span>{award}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Large High-Res Visual Showcase */}
          <div className="relative aspect-video w-full rounded-lg overflow-hidden border border-white/15 shadow-2xl">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 scanline-grid opacity-20 pointer-events-none" />
          </div>

        </div>

        {/* Modal Footer Bar */}
        <div className="sticky bottom-0 z-20 flex flex-wrap items-center justify-between gap-4 px-6 md:px-10 py-4 bg-[#09090b]/95 backdrop-blur-md border-t border-white/10">
          <div className="font-mono text-xs text-white/50">
            SECURE REPOSITORY ARCHIVE // 2025
          </div>

          <div className="flex items-center space-x-4">
            <MagneticButton
              onClick={() => {
                sound.playClickSound();
                alert(`Launching interactive prototype for ${project.title}...`);
              }}
              onHoverState={(hovered) => onHoverState(hovered, 'LAUNCH')}
              className="px-6 py-2.5 bg-white text-black font-mono text-xs font-semibold tracking-widest uppercase rounded-full hover:bg-white/90"
            >
              <span className="flex items-center space-x-2">
                <span>LAUNCH SIMULATOR</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </span>
            </MagneticButton>
          </div>
        </div>

      </div>
    </div>
  );
};
