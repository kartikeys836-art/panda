import React from 'react';
import { MagneticButton } from '../ui/MagneticButton';
import { GlitchText } from '../ui/GlitchText';
import { sound } from '../../sound/audioEngine';
import { ArrowUpRight, ArrowUp } from 'lucide-react';

interface FooterProps {
  onHoverState: (isHovered: boolean, text?: string) => void;
  onOpenInquiry: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onHoverState, onOpenInquiry }) => {
  const scrollToTop = () => {
    sound.playClickSound();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socials = [
    { name: 'INSTAGRAM', url: 'https://instagram.com' },
    { name: 'LINKEDIN', url: 'https://linkedin.com' },
    { name: 'X / TWITTER', url: 'https://x.com' },
    { name: 'GITHUB', url: 'https://github.com' },
    { name: 'ARE.NA', url: 'https://are.na' },
  ];

  return (
    <footer id="contact" className="relative w-full px-6 md:px-16 pt-32 pb-16 border-t border-white/10 z-10 select-none">
      
      {/* Massive Typographic Call to Action */}
      <div className="max-w-6xl mb-24">
        <div className="flex items-center space-x-3 mb-8">
          <span className="w-2 h-2 bg-white rounded-full animate-ping" />
          <span className="font-mono text-xs text-white/50 tracking-widest uppercase">
            NOW ACCEPTING NEW COMMISSIONED VENTURES // Q3-Q4
          </span>
        </div>

        <h2 className="font-display text-4xl sm:text-7xl md:text-8xl lg:text-[100px] font-extrabold tracking-tight text-white uppercase leading-[0.92] mb-12">
          <span className="block">LET'S MAKE</span>
          <span className="block text-stroke hover:text-white transition-colors duration-500">
            SOMETHING
          </span>
          <span className="block text-white/95">
            <GlitchText text="IMPOSSIBLE." />
          </span>
        </h2>

        {/* Start Project Trigger Button */}
        <div>
          <MagneticButton
            onClick={onOpenInquiry}
            onHoverState={(hovered) => onHoverState(hovered, 'START')}
            className="px-10 py-5 bg-white text-black font-mono text-sm font-bold tracking-widest uppercase rounded-full hover:bg-white/90 shadow-[0_0_50px_rgba(255,255,255,0.4)] group"
          >
            <span className="flex items-center space-x-3">
              <span>START A PROJECT</span>
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </span>
          </MagneticButton>
        </div>
      </div>

      {/* Social Links & Studio Contacts */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 py-16 border-y border-white/10 font-mono text-xs">
        
        {/* Direct Inquiries */}
        <div className="md:col-span-4 space-y-4">
          <span className="text-[10px] text-white/40 tracking-widest uppercase block">
            GENERAL & NEW BUSINESS INQUIRIES
          </span>
          <a
            href="mailto:contact@aetherlabs.tech"
            onMouseEnter={() => {
              sound.playHoverSound();
              onHoverState(true, 'EMAIL');
            }}
            onMouseLeave={() => onHoverState(false)}
            className="text-lg text-white hover:underline block font-display tracking-tight"
          >
            contact@aetherlabs.tech
          </a>
          <p className="text-white/50 text-[11px] leading-relaxed">
            San Francisco • Tokyo • Berlin • Remote
          </p>
        </div>

        {/* Social Channels */}
        <div className="md:col-span-5 space-y-4">
          <span className="text-[10px] text-white/40 tracking-widest uppercase block">
            TRANSMISSION CHANNELS
          </span>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => {
                  sound.playHoverSound();
                  onHoverState(true);
                }}
                onMouseLeave={() => onHoverState(false)}
                className="text-white/70 hover:text-white transition-colors flex items-center space-x-1 group"
              >
                <span>{s.name}</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
              </a>
            ))}
          </div>
        </div>

        {/* Back to Top Cue */}
        <div className="md:col-span-3 flex md:justify-end items-start">
          <button
            onClick={scrollToTop}
            onMouseEnter={() => {
              sound.playHoverSound();
              onHoverState(true, 'TOP');
            }}
            onMouseLeave={() => onHoverState(false)}
            className="flex items-center space-x-2 text-white/60 hover:text-white transition-colors group p-3 rounded-lg border border-white/10 hover:border-white/30"
          >
            <span className="text-[10px] tracking-widest uppercase">BACK TO TOP</span>
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

      </div>

      {/* Bottom Technical Copyright Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-10 font-mono text-[10px] text-white/40 tracking-widest">
        <div>
          © {new Date().getFullYear()} AETHER // LABS. ALL DIGITAL RIGHTS RESERVED.
        </div>
        <div className="flex items-center space-x-4">
          <span>HIGH-PRECISION WEBGL PIPELINE</span>
          <span>•</span>
          <span>LATENCY: ZERO</span>
        </div>
      </div>

    </footer>
  );
};
