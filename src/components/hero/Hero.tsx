import React, { useState } from 'react';
import { HeroScene } from './HeroScene';
import { MagneticButton } from '../ui/MagneticButton';
import { GlitchText } from '../ui/GlitchText';
import { ArrowDown, Sparkles, Compass } from 'lucide-react';

interface HeroProps {
  onHoverState: (isHovered: boolean, text?: string) => void;
  onExploreClick: () => void;
  onOpenLab: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onHoverState, onExploreClick, onOpenLab }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    // Normalized coordinates (-1 to 1)
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = -(e.clientY / window.innerHeight) * 2 + 1;
    setMousePos({ x, y });
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative w-full min-h-screen flex flex-col justify-between px-6 md:px-16 pt-32 pb-12 overflow-hidden select-none"
    >
      {/* 3D WebGL Background Scene */}
      <HeroScene mousePos={mousePos} />

      {/* Top Meta Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono text-white/50 tracking-widest uppercase">
        <div className="flex items-center space-x-3">
          <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
          <span className="text-white/80 font-medium">REPRESENTING DIGITAL FRONTIERS</span>
        </div>
        <div className="hidden sm:flex items-center space-x-6">
          <span>WebGL 2.0 / WEBGPU ARCHITECTURE</span>
          <span>EST. 2013</span>
        </div>
      </div>

      {/* Center Cinematic Statement */}
      <div className="relative z-10 my-auto py-12 max-w-6xl">
        <div className="flex items-center space-x-3 mb-6">
          <div className="px-2.5 py-1 rounded-sm border border-white/20 bg-white/5 backdrop-blur-sm text-[10px] font-mono text-white tracking-widest flex items-center space-x-2">
            <Sparkles className="w-3 h-3 text-white" />
            <span>2025 // EXPERIMENTAL ENGINE ACTIVE</span>
          </div>
        </div>

        <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-[88px] font-extrabold tracking-tight leading-[0.95] text-white uppercase mb-8">
          <span className="block overflow-hidden">
            <GlitchText text="WE BUILD DIGITAL" />
          </span>
          <span className="block text-stroke hover:text-white transition-colors duration-500">
            EXPERIENCES THAT
          </span>
          <span className="block text-white/95">
            <GlitchText text="SHOULDN'T EXIST." />
          </span>
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <p className="md:col-span-7 font-sans text-base md:text-xl text-white/70 font-light leading-relaxed max-w-xl">
            Creative technology, immersive experiences, interactive worlds and digital products engineered for the next era of computing.
          </p>

          <div className="md:col-span-5 flex flex-wrap items-center gap-4">
            <MagneticButton
              onClick={onExploreClick}
              onHoverState={(hovered) => onHoverState(hovered, 'EXPLORE')}
              className="px-7 py-3.5 bg-white text-black font-mono text-xs font-semibold tracking-widest uppercase rounded-full hover:bg-white/90 shadow-[0_0_30px_rgba(255,255,255,0.3)] group"
            >
              <span className="flex items-center space-x-2">
                <span>VIEW ARCHIVE</span>
                <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
              </span>
            </MagneticButton>

            <MagneticButton
              onClick={onOpenLab}
              onHoverState={(hovered) => onHoverState(hovered, 'LAB')}
              className="px-6 py-3.5 border border-white/20 hover:border-white/50 bg-black/40 backdrop-blur-md text-white font-mono text-xs tracking-widest uppercase rounded-full group"
            >
              <span className="flex items-center space-x-2">
                <Compass className="w-3.5 h-3.5 text-white/70 group-hover:rotate-45 transition-transform" />
                <span>EXPERIMENTS LAB</span>
              </span>
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Bottom Telemetry & Scroll Cue */}
      <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 pt-6 border-t border-white/10 text-xs font-mono text-white/50">
        <div className="flex items-center space-x-8">
          <div>
            <span className="block text-[9px] text-white/30 tracking-widest uppercase">LATENCY</span>
            <span className="text-white/80 font-mono">1.2ms // 60.0 FPS</span>
          </div>
          <div>
            <span className="block text-[9px] text-white/30 tracking-widest uppercase">PROJECTS RECOGNIZED</span>
            <span className="text-white/80 font-mono">54 GLOBAL AWARDS</span>
          </div>
        </div>

        <button
          onClick={onExploreClick}
          onMouseEnter={() => onHoverState(true, 'SCROLL')}
          onMouseLeave={() => onHoverState(false)}
          className="flex items-center space-x-3 text-white/60 hover:text-white transition-colors group"
        >
          <span className="text-[10px] tracking-widest uppercase">SCROLL TO DISCOVER</span>
          <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:border-white transition-colors">
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </div>
        </button>
      </div>
    </section>
  );
};
