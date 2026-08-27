import React, { useState, useRef } from 'react';
import type { Project } from '../../types';
import { sound } from '../../sound/audioEngine';
import { ArrowUpRight, Cpu, Layers } from 'lucide-react';
import { GlitchText } from '../ui/GlitchText';

interface ProjectCardProps {
  project: Project;
  index: number;
  onHoverState: (isHovered: boolean, text?: string) => void;
  onSelectProject: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  onHoverState,
  onSelectProject,
}) => {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setMousePos({ x, y });
  };

  const handleMouseEnter = () => {
    sound.playHoverSound();
    onHoverState(true, 'VIEW');
  };

  const handleMouseLeave = () => {
    onHoverState(false);
  };

  const handleClick = () => {
    sound.playClickSound();
    onSelectProject(project);
  };

  const isEven = index % 2 === 0;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      className="group relative w-full py-16 md:py-24 border-t border-white/10 transition-colors duration-500 hover:border-white/30 select-none"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        
        {/* Project Meta Column */}
        <div className={`lg:col-span-5 flex flex-col justify-between space-y-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
          <div className="flex flex-col space-y-3">
            <div className="flex items-center space-x-4">
              <span className="font-mono text-xs font-semibold tracking-widest text-white/50 group-hover:text-white transition-colors">
                PROJECT // {project.number}
              </span>
              <span className="h-[1px] w-8 bg-white/20 group-hover:w-16 transition-all duration-500" />
              <span className="font-mono text-xs tracking-widest text-white/40 uppercase">
                {project.year}
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white uppercase leading-none group-hover:text-white transition-colors">
              <GlitchText text={project.title} glitchOnHover={false} />
            </h2>
            <span className="text-xs font-mono tracking-widest text-white/60 uppercase">
              {project.category}
            </span>
          </div>

          <p className="font-sans text-sm sm:text-base text-white/70 font-light leading-relaxed max-w-md">
            {project.description}
          </p>

          {/* Technical Specs & Metrics Bar */}
          {project.metrics && (
            <div className="grid grid-cols-3 gap-2 py-3 px-4 rounded-lg bg-white/[0.03] border border-white/5 font-mono text-[10px] text-white/60">
              <div>
                <span className="block text-white/30 text-[8px] uppercase">PERF</span>
                <span className="text-white font-medium">{project.metrics.fps}</span>
              </div>
              <div>
                <span className="block text-white/30 text-[8px] uppercase">GEOMETRY</span>
                <span className="text-white font-medium">{project.metrics.triangles}</span>
              </div>
              <div>
                <span className="block text-white/30 text-[8px] uppercase">SCALE</span>
                <span className="text-white font-medium">{project.metrics.users}</span>
              </div>
            </div>
          )}

          {/* Tags & Action */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex flex-wrap gap-2">
              {project.techStack.slice(0, 3).map((tag, i) => (
                <span
                  key={i}
                  className="px-2 py-0.5 rounded-full border border-white/10 text-[10px] font-mono text-white/50"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="inline-flex items-center space-x-2 font-mono text-xs font-semibold tracking-widest text-white group-hover:translate-x-1 transition-transform">
              <span>VIEW CASE</span>
              <ArrowUpRight className="w-4 h-4 text-white" />
            </div>
          </div>
        </div>

        {/* Cinematic Visual Area */}
        <div className={`lg:col-span-7 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
          <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden rounded-sm border border-white/10 bg-black group-hover:border-white/40 transition-all duration-700 shadow-2xl">
            
            {/* Image with Parallax / Scale on Hover */}
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="w-full h-full object-cover object-center filter grayscale contrast-125 brightness-90 group-hover:filter-none group-hover:scale-105 transition-all duration-700 ease-out"
              style={{
                transformOrigin: `${mousePos.x * 100}% ${mousePos.y * 100}%`
              }}
            />

            {/* Subtle Gradient & CRT scanlines overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
            <div className="absolute inset-0 scanline-grid opacity-30 pointer-events-none" />

            {/* Visual HUD Corner Indicators */}
            <div className="absolute top-4 left-4 font-mono text-[9px] tracking-widest text-white/70 flex items-center space-x-2 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded border border-white/10">
              <Cpu className="w-3 h-3 text-white/80" />
              <span>LIVE SHADER // {project.interactiveShader.toUpperCase()}</span>
            </div>

            <div className="absolute bottom-4 right-4 font-mono text-[9px] tracking-widest text-white/80 flex items-center space-x-2 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded border border-white/10 group-hover:border-white/30 transition-colors">
              <Layers className="w-3 h-3 text-white" />
              <span>INSPECT CASE STUDY →</span>
            </div>

            {/* Dynamic Ambient Color Glow on Hover */}
            <div
              className={`absolute inset-0 pointer-events-none transition-opacity duration-700 opacity-0 group-hover:opacity-20`}
              style={{
                background: `radial-gradient(circle at ${mousePos.x * 100}% ${mousePos.y * 100}%, ${project.color}, transparent 65%)`
              }}
            />
          </div>
        </div>

      </div>
    </div>
  );
};
