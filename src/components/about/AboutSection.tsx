import React from 'react';
import { Sparkles, Globe, Terminal, Infinity as InfinityIcon } from 'lucide-react';
import { GlitchText } from '../ui/GlitchText';

interface AboutSectionProps {
  onHoverState: (isHovered: boolean, text?: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onHoverState }) => {
  const stats = [
    { value: '12+', label: 'Years creating digital experiences', icon: Terminal },
    { value: '50+', label: 'Experiments & interactive projects', icon: Sparkles },
    { value: '20+', label: 'Global collaborators & partners', icon: Globe },
    { value: '∞', label: 'Ideas worth exploring', icon: InfinityIcon },
  ];

  const pillars = [
    {
      number: '01',
      title: 'SPATIAL & REAL-TIME 3D',
      desc: 'We treat the browser not as a flat document, but as an infinite canvas for real-time light, volume, and physics.',
    },
    {
      number: '02',
      title: 'ALGORITHMIC ARTISTRY',
      desc: 'We merge mathematical precision with cinematic emotion, turning code into sensory visual experiences.',
    },
    {
      number: '03',
      title: 'AUDIO-VISUAL HARMONY',
      desc: 'Sound is not an afterthought. We build procedural Web Audio engines that synthesize reactive acoustic feedback.',
    },
    {
      number: '04',
      title: 'ZERO-COMPROMISE SPEED',
      desc: 'Every millisecond matters. We optimize GPU shaders, vertex budgets, and frame times for 60fps fluidity.',
    },
  ];

  return (
    <section id="about" className="relative w-full px-6 md:px-16 py-32 border-t border-white/10 z-10">
      
      {/* Editorial Headline */}
      <div className="max-w-5xl mb-24">
        <div className="flex items-center space-x-3 mb-6">
          <span className="font-mono text-xs text-white/40 tracking-widest uppercase">
            STUDIO MANIFESTO // PHILOSOPHY
          </span>
        </div>

        <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white uppercase leading-[1.02] mb-10">
          <GlitchText text="WE ARE A CREATIVE" />{' '}
          <span className="text-stroke hover:text-white transition-colors duration-500">
            TECHNOLOGY
          </span>{' '}
          <GlitchText text="STUDIO." />
        </h2>

        <p className="font-sans text-xl sm:text-2xl md:text-3xl text-white/80 font-light leading-relaxed">
          We combine design, technology, storytelling and experimentation to create digital experiences that people remember.
        </p>
      </div>

      {/* Numerical Stats Matrix */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-16 border-y border-white/10">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              onMouseEnter={() => onHoverState(true)}
              onMouseLeave={() => onHoverState(false)}
              className="flex flex-col space-y-4 group"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-5xl sm:text-6xl font-bold tracking-tight text-white group-hover:scale-105 transition-transform duration-300">
                  {stat.value}
                </span>
                <Icon className="w-5 h-5 text-white/30 group-hover:text-white transition-colors" />
              </div>
              <p className="font-mono text-xs text-white/60 tracking-wider uppercase leading-snug">
                {stat.label}
              </p>
            </div>
          );
        })}
      </div>

      {/* Core Architectural Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pt-16">
        {pillars.map((pillar) => (
          <div
            key={pillar.number}
            className="p-8 rounded-lg bg-white/[0.02] border border-white/10 hover:border-white/25 transition-colors duration-300 flex flex-col justify-between space-y-6"
          >
            <span className="font-mono text-xs text-white/40">{pillar.number} //</span>
            <div>
              <h3 className="font-display text-lg font-bold text-white uppercase tracking-tight mb-3">
                {pillar.title}
              </h3>
              <p className="font-sans text-xs text-white/60 font-light leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};
