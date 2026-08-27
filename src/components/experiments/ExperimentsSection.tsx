import React, { useState } from 'react';
import { experimentsData } from '../../data/experiments';
import type { Experiment } from '../../types';
import { DynamicShaderCanvas } from './ShaderViewers';
import { LabModal } from './LabModal';
import { sound } from '../../sound/audioEngine';
import { Beaker, SlidersHorizontal } from 'lucide-react';
import { GlitchText } from '../ui/GlitchText';

interface ExperimentsSectionProps {
  onHoverState: (isHovered: boolean, text?: string) => void;
}

export const ExperimentsSection: React.FC<ExperimentsSectionProps> = ({ onHoverState }) => {
  const [selectedExperiment, setSelectedExperiment] = useState<Experiment | null>(null);

  const handleSelect = (exp: Experiment) => {
    sound.playClickSound();
    setSelectedExperiment(exp);
  };

  return (
    <section id="experiments" className="relative w-full px-6 md:px-16 py-28 z-10">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-12 border-b border-white/10 gap-8">
        <div>
          <div className="flex items-center space-x-3 mb-4">
            <Beaker className="w-4 h-4 text-emerald-400" />
            <span className="font-mono text-xs text-white/50 tracking-widest uppercase">
              R&D LABORATORY // 01 — 06
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-white uppercase">
            <GlitchText text="CREATIVE LABS" />
          </h2>
        </div>

        <p className="font-sans text-sm sm:text-base text-white/60 font-light max-w-md">
          Internal computational research, WebGL / WebGPU experiments, particle physics, and autonomous algorithmic systems.
        </p>
      </div>

      {/* Grid of 6 Interactive Labs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-12">
        {experimentsData.map((exp) => (
          <div
            key={exp.id}
            onClick={() => handleSelect(exp)}
            onMouseEnter={() => {
              sound.playHoverSound();
              onHoverState(true, 'INSPECT');
            }}
            onMouseLeave={() => onHoverState(false)}
            className="group relative rounded-lg border border-white/10 bg-white/[0.02] hover:border-white/40 transition-all duration-500 overflow-hidden flex flex-col justify-between p-6 cursor-pointer"
          >
            {/* Top Lab Telemetry */}
            <div className="flex items-center justify-between font-mono text-[10px] text-white/50 mb-4 z-10">
              <span className="text-white/80 font-medium">{exp.number}</span>
              <span className="px-2 py-0.5 rounded-full border border-white/10 text-emerald-400 bg-emerald-400/10 flex items-center space-x-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>{exp.status}</span>
              </span>
            </div>

            {/* Live 3D WebGL Shader Canvas Preview */}
            <div className="relative aspect-square w-full rounded border border-white/5 bg-black/60 overflow-hidden mb-6 group-hover:scale-[1.02] transition-transform duration-500">
              <DynamicShaderCanvas
                shaderType={exp.shaderType}
                params={exp.defaultParams}
              />
              <div className="absolute inset-0 bg-black/10 pointer-events-none group-hover:opacity-0 transition-opacity" />
              
              {/* Quick Prompt Overlay on Hover */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="px-4 py-2 rounded-full border border-white/30 bg-black/80 font-mono text-xs text-white tracking-widest flex items-center space-x-2">
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>TWEAK SHADER</span>
                </span>
              </div>
            </div>

            {/* Lab Metadata & Info */}
            <div className="space-y-3 z-10">
              <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase block">
                {exp.category}
              </span>
              <h3 className="font-display text-xl font-bold text-white uppercase group-hover:text-white transition-colors">
                <GlitchText text={exp.title} glitchOnHover={false} />
              </h3>
              <p className="font-sans text-xs text-white/60 font-light leading-relaxed line-clamp-2">
                {exp.description}
              </p>

              {/* Tech Tags */}
              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5 font-mono text-[9px] text-white/40">
                {exp.tech.map((t, i) => (
                  <span key={i} className="px-2 py-0.5 rounded bg-white/[0.03] border border-white/5">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Corner Decorative Accent */}
            <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-white/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          </div>
        ))}
      </div>

      {/* Lab Modal Inspection */}
      <LabModal
        experiment={selectedExperiment}
        onClose={() => setSelectedExperiment(null)}
        onHoverState={onHoverState}
      />

    </section>
  );
};
