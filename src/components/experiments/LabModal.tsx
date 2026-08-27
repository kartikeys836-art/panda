import React, { useState, useEffect } from 'react';
import type { Experiment } from '../../types';
import { DynamicShaderCanvas } from './ShaderViewers';
import { sound } from '../../sound/audioEngine';
import { X, Sliders, RefreshCw, Code, Play, Pause, Zap } from 'lucide-react';
import { GlitchText } from '../ui/GlitchText';

interface LabModalProps {
  experiment: Experiment | null;
  onClose: () => void;
  onHoverState: (isHovered: boolean, text?: string) => void;
}

export const LabModal: React.FC<LabModalProps> = ({ experiment, onClose, onHoverState }) => {
  const [params, setParams] = useState({
    speed: 1.0,
    density: 1.0,
    distortion: 1.0,
    colorShift: 0.5,
  });
  const [isPlaying, setIsPlaying] = useState(true);
  const [showCode, setShowCode] = useState(false);

  useEffect(() => {
    if (experiment) {
      setParams(experiment.defaultParams);
      document.body.style.overflow = 'hidden';
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [experiment, onClose]);

  if (!experiment) return null;

  const handleRandomize = () => {
    sound.playChirp(750, 0.08);
    setParams({
      speed: Number((Math.random() * 2 + 0.2).toFixed(2)),
      density: Number((Math.random() * 2 + 0.5).toFixed(2)),
      distortion: Number((Math.random() * 3 + 0.5).toFixed(2)),
      colorShift: Number(Math.random().toFixed(2)),
    });
  };

  const handleReset = () => {
    sound.playClickSound();
    setParams(experiment.defaultParams);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-6 bg-black/95 backdrop-blur-2xl animate-fadeIn">
      <div className="relative w-full h-full max-w-6xl max-h-[96vh] bg-[#070709] border border-white/20 rounded-none md:rounded-xl overflow-hidden flex flex-col justify-between shadow-2xl">
        
        {/* Lab Header */}
        <div className="flex items-center justify-between px-6 md:px-8 py-4 bg-black/80 backdrop-blur-md border-b border-white/10 z-20">
          <div className="flex items-center space-x-3">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="font-mono text-xs text-white/50 tracking-widest uppercase">
              EXPERIMENT SANDBOX // {experiment.number}
            </span>
            <span className="hidden sm:inline-block text-white/30">•</span>
            <span className="hidden sm:inline-block font-mono text-xs text-white font-medium">
              {experiment.title}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => {
                sound.playClickSound();
                setShowCode(!showCode);
              }}
              className="p-2 rounded-lg border border-white/15 bg-white/5 text-white/70 hover:text-white transition-colors"
              title="Toggle Shader Code"
            >
              <Code className="w-4 h-4" />
            </button>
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
              className="p-2 rounded-lg border border-white/20 hover:border-white text-white/80 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main Canvas & Controls Body */}
        <div className="relative flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          
          {/* Real-time 3D WebGL Canvas */}
          <div className="lg:col-span-8 relative w-full h-[50vh] lg:h-full bg-black/90 flex items-center justify-center overflow-hidden border-b lg:border-b-0 lg:border-r border-white/10">
            <DynamicShaderCanvas
              shaderType={experiment.shaderType}
              params={isPlaying ? params : { ...params, speed: 0 }}
            />

            {/* Canvas HUD Overlays */}
            <div className="absolute top-4 left-4 font-mono text-[10px] text-white/60 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded border border-white/10">
              <span className="text-white/40">BUFFER:</span> 32-BIT FLOAT // 60.0 FPS
            </div>

            <div className="absolute bottom-4 left-4 flex items-center space-x-2">
              <button
                onClick={() => {
                  sound.playClickSound();
                  setIsPlaying(!isPlaying);
                }}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/20 font-mono text-[10px] text-white hover:border-white transition-colors"
              >
                {isPlaying ? <Pause className="w-3 h-3 text-white" /> : <Play className="w-3 h-3 text-emerald-400" />}
                <span>{isPlaying ? 'PAUSE CLOCK' : 'RESUME'}</span>
              </button>
            </div>

            {/* Simulated Code Panel Drawer */}
            {showCode && (
              <div className="absolute inset-0 bg-[#050508]/95 backdrop-blur-xl p-6 font-mono text-xs text-white/80 overflow-y-auto z-10 animate-fadeIn">
                <div className="flex justify-between items-center pb-4 border-b border-white/10 mb-4 text-white/50">
                  <span>// GLSL VERTEX & FRAGMENT PIPELINE</span>
                  <button onClick={() => setShowCode(false)} className="text-white hover:underline">
                    HIDE
                  </button>
                </div>
                <pre className="text-[11px] text-white/70 leading-relaxed overflow-x-auto">
{`// Precision declarations
precision highp float;
uniform float uTime;
uniform vec2 uResolution;
uniform float uDistortion;

varying vec3 vNormal;
varying vec3 vPosition;

// Simplex Noise Function
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }

void main() {
  vec3 p = vPosition * ${params.density.toFixed(2)};
  float displacement = sin(p.x * 2.0 + uTime * ${params.speed.toFixed(2)}) * ${params.distortion.toFixed(2)};
  vec3 color = vec3(0.1) + vec3(displacement * 0.5 + 0.5);
  gl_FragColor = vec4(color, 1.0);
}`}
                </pre>
              </div>
            )}
          </div>

          {/* Interactive Parameters Sidebar */}
          <div className="lg:col-span-4 p-6 lg:p-8 bg-[#0a0a0d] flex flex-col justify-between space-y-6 overflow-y-auto">
            
            <div className="space-y-6">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase">
                  {experiment.category}
                </span>
                <h3 className="font-display text-2xl font-bold text-white uppercase tracking-tight mt-1">
                  <GlitchText text={experiment.title} />
                </h3>
                <p className="font-sans text-xs text-white/70 font-light leading-relaxed mt-2">
                  {experiment.description}
                </p>
              </div>

              {/* Sliders Container */}
              <div className="space-y-5 pt-4 border-t border-white/10">
                <div className="flex items-center justify-between text-xs font-mono text-white/60">
                  <span className="flex items-center space-x-1.5">
                    <Sliders className="w-3.5 h-3.5 text-white" />
                    <span>MUTATION CONTROLS</span>
                  </span>
                </div>

                {/* Speed Slider */}
                <div className="space-y-1.5">
                  <div className="flex justify-between font-mono text-[11px]">
                    <span className="text-white/60">TIME VELOCITY</span>
                    <span className="text-white font-medium">{params.speed.toFixed(2)}x</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="3.0"
                    step="0.05"
                    value={params.speed}
                    onChange={(e) => setParams({ ...params, speed: parseFloat(e.target.value) })}
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-white"
                  />
                </div>

                {/* Density Slider */}
                <div className="space-y-1.5">
                  <div className="flex justify-between font-mono text-[11px]">
                    <span className="text-white/60">LATTICE DENSITY</span>
                    <span className="text-white font-medium">{params.density.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.2"
                    max="3.0"
                    step="0.05"
                    value={params.density}
                    onChange={(e) => setParams({ ...params, density: parseFloat(e.target.value) })}
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-white"
                  />
                </div>

                {/* Distortion Slider */}
                <div className="space-y-1.5">
                  <div className="flex justify-between font-mono text-[11px]">
                    <span className="text-white/60">DISPLACEMENT AMPLITUDE</span>
                    <span className="text-white font-medium">{params.distortion.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="4.0"
                    step="0.1"
                    value={params.distortion}
                    onChange={(e) => setParams({ ...params, distortion: parseFloat(e.target.value) })}
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-white"
                  />
                </div>

                {/* Color Shift Slider */}
                <div className="space-y-1.5">
                  <div className="flex justify-between font-mono text-[11px]">
                    <span className="text-white/60">FRESNEL DISPERSION</span>
                    <span className="text-white font-medium">{(params.colorShift * 100).toFixed(0)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0.0"
                    max="1.0"
                    step="0.05"
                    value={params.colorShift}
                    onChange={(e) => setParams({ ...params, colorShift: parseFloat(e.target.value) })}
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-white"
                  />
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex flex-col space-y-3 pt-6 border-t border-white/10 font-mono text-xs">
              <button
                onClick={handleRandomize}
                className="w-full py-3 rounded-lg bg-white text-black font-semibold tracking-wider uppercase flex items-center justify-center space-x-2 hover:bg-white/90 transition-colors shadow-lg"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>MUTATE PARAMS</span>
              </button>

              <button
                onClick={handleReset}
                className="w-full py-2.5 rounded-lg border border-white/15 text-white/70 hover:text-white hover:border-white/40 tracking-wider uppercase flex items-center justify-center space-x-2 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>RESET DEFAULT</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
