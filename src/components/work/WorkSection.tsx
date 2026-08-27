import React, { useState } from 'react';
import type { Project } from '../../types';
import { projectsData } from '../../data/projects';
import { ProjectCard } from './ProjectCard';
import { sound } from '../../sound/audioEngine';
import { ArrowUpRight, Grid, List } from 'lucide-react';
import { GlitchText } from '../ui/GlitchText';

interface WorkSectionProps {
  onHoverState: (isHovered: boolean, text?: string) => void;
  onSelectProject: (project: Project) => void;
}

export const WorkSection: React.FC<WorkSectionProps> = ({ onHoverState, onSelectProject }) => {
  const [selectedFilter, setSelectedFilter] = useState('ALL');
  const [viewMode, setViewMode] = useState<'cinematic' | 'index'>('cinematic');

  const categories = ['ALL', 'WEBGL / 3D', 'BRAND', 'AI', 'AUDIO'];

  const filteredProjects = projectsData.filter((p) => {
    if (selectedFilter === 'ALL') return true;
    if (selectedFilter === 'WEBGL / 3D') return p.category.includes('WebGL') || p.category.includes('3D');
    if (selectedFilter === 'BRAND') return p.category.includes('Brand');
    if (selectedFilter === 'AI') return p.category.includes('AI');
    if (selectedFilter === 'AUDIO') return p.category.includes('Music') || p.category.includes('Audio');
    return true;
  });

  return (
    <section id="work" className="relative w-full px-6 md:px-16 py-24 z-10">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-12 border-b border-white/10 gap-8">
        <div>
          <div className="flex items-center space-x-3 mb-4">
            <span className="font-mono text-xs text-white/40 tracking-widest uppercase">
              INDEX // 01 — 08
            </span>
            <span className="h-[1px] w-6 bg-white/20" />
            <span className="font-mono text-xs text-white/70 tracking-widest">
              SELECTED EXPERIENCES
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-white uppercase">
            <GlitchText text="FLAGSHIP WORKS" />
          </h2>
        </div>

        {/* View Mode & Filter Switcher */}
        <div className="flex flex-wrap items-center gap-4">
          {/* Categories */}
          <div className="flex items-center space-x-1 p-1 rounded-full border border-white/10 bg-white/[0.02]">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  sound.playClickSound();
                  setSelectedFilter(cat);
                }}
                onMouseEnter={() => {
                  sound.playHoverSound();
                  onHoverState(true);
                }}
                onMouseLeave={() => onHoverState(false)}
                className={`px-3 py-1 rounded-full font-mono text-[11px] tracking-wider transition-colors ${
                  selectedFilter === cat
                    ? 'bg-white text-black font-semibold'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Toggle Display */}
          <div className="hidden sm:flex items-center space-x-1 p-1 rounded-full border border-white/10 bg-white/[0.02]">
            <button
              onClick={() => {
                sound.playClickSound();
                setViewMode('cinematic');
              }}
              aria-label="Cinematic View"
              className={`p-1.5 rounded-full transition-colors ${
                viewMode === 'cinematic' ? 'bg-white text-black' : 'text-white/60 hover:text-white'
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => {
                sound.playClickSound();
                setViewMode('index');
              }}
              aria-label="Index List View"
              className={`p-1.5 rounded-full transition-colors ${
                viewMode === 'index' ? 'bg-white text-black' : 'text-white/60 hover:text-white'
              }`}
            >
              <List className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Cinematic Showcase Cards */}
      {viewMode === 'cinematic' ? (
        <div className="flex flex-col">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onHoverState={onHoverState}
              onSelectProject={onSelectProject}
            />
          ))}
        </div>
      ) : (
        /* Minimalist Editorial Index Table */
        <div className="w-full divide-y divide-white/10 font-mono text-xs">
          <div className="grid grid-cols-12 py-4 text-white/40 tracking-widest uppercase">
            <span className="col-span-1">NO.</span>
            <span className="col-span-4">PROJECT TITLE</span>
            <span className="col-span-3">CATEGORY</span>
            <span className="col-span-2">CLIENT</span>
            <span className="col-span-2 text-right">ACTION</span>
          </div>

          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => {
                sound.playClickSound();
                onSelectProject(project);
              }}
              onMouseEnter={() => {
                sound.playHoverSound();
                onHoverState(true, 'VIEW');
              }}
              onMouseLeave={() => onHoverState(false)}
              className="grid grid-cols-12 py-6 text-white/70 hover:text-white hover:bg-white/[0.02] transition-colors items-center group cursor-pointer"
            >
              <span className="col-span-1 text-white/40">{project.number}</span>
              <span className="col-span-4 font-display text-lg sm:text-2xl font-bold uppercase text-white group-hover:translate-x-1 transition-transform">
                {project.title}
              </span>
              <span className="col-span-3 text-white/60">{project.category}</span>
              <span className="col-span-2 text-white/50">{project.client}</span>
              <div className="col-span-2 flex items-center justify-end space-x-2 text-white/60 group-hover:text-white">
                <span className="hidden sm:inline text-[10px] tracking-widest">INSPECT</span>
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      )}

    </section>
  );
};
