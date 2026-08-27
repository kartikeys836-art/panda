import React, { useState, useEffect } from 'react';
import { SoundVisualizer } from './SoundVisualizer';
import { sound } from '../../sound/audioEngine';
import { Menu, X, ArrowUpRight, Radio } from 'lucide-react';
import { GlitchText } from '../ui/GlitchText';

interface NavigationProps {
  onHoverState: (isHovered: boolean, text?: string) => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ onHoverState, activeSection, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toISOString().slice(11, 19) + ' UTC');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      clearInterval(interval);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navLinks = [
    { id: 'work', label: 'WORK', count: '08' },
    { id: 'experiments', label: 'EXPERIMENTS', count: '06' },
    { id: 'about', label: 'ABOUT', count: 'SYS' },
    { id: 'services', label: 'SERVICES', count: '08' },
    { id: 'contact', label: 'CONTACT', count: 'END' },
  ];

  const handleLinkClick = (id: string) => {
    sound.playClickSound();
    onNavigate(id);
    setIsMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 px-6 md:px-12 py-6 flex items-center justify-between transition-all duration-500 ${
          scrolled ? 'bg-black/60 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent'
        }`}
      >
        {/* Brand / Telemetry */}
        <div className="flex items-center space-x-6">
          <button
            onClick={() => handleLinkClick('hero')}
            onMouseEnter={() => {
              onHoverState(true);
              sound.playHoverSound();
            }}
            onMouseLeave={() => onHoverState(false)}
            className="flex items-center space-x-3 text-left group"
          >
            <div className="w-2.5 h-2.5 bg-white rounded-none rotate-45 group-hover:rotate-90 group-hover:scale-125 transition-transform duration-300 shadow-[0_0_8px_white]" />
            <div className="flex flex-col">
              <span className="font-mono text-xs md:text-sm font-semibold tracking-widest text-white group-hover:text-white/80 transition-colors">
                <GlitchText text="AETHER // LABS" />
              </span>
              <span className="text-[9px] font-mono tracking-widest text-white/40 hidden sm:inline-block">
                CREATIVE TECHNOLOGY STUDIO
              </span>
            </div>
          </button>

          {/* Realtime Telemetry Status */}
          <div className="hidden lg:flex items-center space-x-4 pl-6 border-l border-white/10 text-[10px] font-mono text-white/50 tracking-wider">
            <span className="flex items-center space-x-1.5">
              <Radio className="w-2.5 h-2.5 text-emerald-400 animate-pulse" />
              <span>ONLINE</span>
            </span>
            <span>{time}</span>
            <span className="text-white/30">•</span>
            <span>37.7749° N, 122.4194° W</span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8">
          <div className="flex items-center space-x-7 text-xs font-mono tracking-widest text-white/60">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  onMouseEnter={() => {
                    onHoverState(true);
                    sound.playHoverSound();
                  }}
                  onMouseLeave={() => onHoverState(false)}
                  className={`relative py-1 transition-colors group flex items-center space-x-1 ${
                    isActive ? 'text-white font-medium' : 'hover:text-white'
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="text-[9px] text-white/40 group-hover:text-white/80 transition-colors">
                    [{link.count}]
                  </span>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[1px] bg-white animate-fadeIn" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="pl-6 border-l border-white/10 flex items-center space-x-4">
            <SoundVisualizer onHoverState={onHoverState} />
          </div>
        </nav>

        {/* Mobile Menu & Sound Control */}
        <div className="flex items-center space-x-3 md:hidden">
          <SoundVisualizer onHoverState={onHoverState} />
          <button
            onClick={() => {
              sound.playClickSound();
              setIsMenuOpen(!isMenuOpen);
            }}
            aria-label="Toggle Menu"
            className="p-2 rounded-lg border border-white/10 bg-black/50 text-white"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Fullscreen Mobile / Immersive Overlay Navigation */}
      <div
        className={`fixed inset-0 z-40 bg-black/95 backdrop-blur-2xl transition-all duration-700 flex flex-col justify-between p-8 md:p-16 md:hidden ${
          isMenuOpen
            ? 'opacity-100 pointer-events-auto translate-y-0'
            : 'opacity-0 pointer-events-none -translate-y-full'
        }`}
      >
        <div className="pt-20 flex flex-col space-y-6">
          <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase">
            NAVIGATION INDEX // 2025
          </span>
          <div className="flex flex-col space-y-4">
            {navLinks.map((link, idx) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className="flex items-baseline justify-between py-3 border-b border-white/10 text-left group"
              >
                <div className="flex items-baseline space-x-4">
                  <span className="font-mono text-xs text-white/40">0{idx + 1}</span>
                  <span className="font-display text-2xl font-bold tracking-tight text-white group-hover:translate-x-2 transition-transform duration-300">
                    {link.label}
                  </span>
                </div>
                <ArrowUpRight className="w-5 h-5 text-white/40 group-hover:text-white transition-colors" />
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col space-y-3 pt-6 border-t border-white/10 text-xs font-mono text-white/50">
          <div className="flex justify-between">
            <span>LOCATION</span>
            <span>SAN FRANCISCO / TOKYO / BERLIN</span>
          </div>
          <div className="flex justify-between">
            <span>COORDINATES</span>
            <span>37.7749° N, 122.4194° W</span>
          </div>
        </div>
      </div>
    </>
  );
};
