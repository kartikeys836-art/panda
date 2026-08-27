import React, { useState } from 'react';
import { sound } from '../../sound/audioEngine';
import { X, Send, CheckCircle2 } from 'lucide-react';
import { MagneticButton } from '../ui/MagneticButton';
import { GlitchText } from '../ui/GlitchText';

interface ProjectInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onHoverState: (isHovered: boolean, text?: string) => void;
}

export const ProjectInquiryModal: React.FC<ProjectInquiryModalProps> = ({ isOpen, onClose, onHoverState }) => {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectedBudget, setSelectedBudget] = useState('$50k - $100k');
  const [selectedTimeline, setSelectedTimeline] = useState('1 - 3 Months');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const serviceOptions = [
    'WebGL / 3D Experience',
    'Interactive Campaign',
    'AI / Generative Art',
    'AR / VR / Spatial',
    'Digital Product',
    'Technical R&D'
  ];

  const budgetOptions = ['$25k - $50k', '$50k - $100k', '$100k - $250k', '$250k+'];
  const timelineOptions = ['< 1 Month', '1 - 3 Months', '3 - 6 Months', 'Flexible'];

  const toggleService = (s: string) => {
    sound.playHoverSound();
    if (selectedServices.includes(s)) {
      setSelectedServices(selectedServices.filter(item => item !== s));
    } else {
      setSelectedServices([...selectedServices, s]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sound.playChirp(880, 0.15, 'sine');
    setIsSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-6 bg-black/90 backdrop-blur-2xl animate-fadeIn">
      <div className="relative w-full h-full max-w-4xl max-h-[96vh] bg-[#09090c] border border-white/20 rounded-none md:rounded-xl overflow-y-auto flex flex-col justify-between shadow-2xl p-6 md:p-12">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-6 border-b border-white/10">
          <div>
            <span className="text-xs font-mono tracking-widest text-white/50 uppercase block mb-1">
              PROJECT INITIATION PROTOCOL
            </span>
            <h3 className="font-display text-3xl font-bold text-white uppercase tracking-tight">
              <GlitchText text="START A PROJECT" />
            </h3>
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
            className="p-2 rounded-full border border-white/20 hover:border-white text-white/80 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        {isSubmitted ? (
          <div className="py-20 flex flex-col items-center justify-center text-center space-y-6 animate-fadeIn">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-emerald-400" />
            </div>
            <h4 className="font-display text-3xl font-bold text-white uppercase tracking-tight">
              TRANSMISSION RECEIVED
            </h4>
            <p className="font-sans text-sm text-white/70 max-w-md">
              Our partners will analyze your parameters and respond within 24 hours with feasibility specs and scheduling.
            </p>
            <button
              onClick={() => {
                setIsSubmitted(false);
                onClose();
              }}
              className="px-8 py-3 rounded-full bg-white text-black font-mono text-xs font-semibold tracking-widest uppercase hover:bg-white/90"
            >
              CLOSE TERMINAL
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="py-8 space-y-8">
            
            {/* Service Capabilities */}
            <div className="space-y-3">
              <label className="block font-mono text-xs text-white/60 tracking-widest uppercase">
                1 // WHAT ARE WE BUILDING?
              </label>
              <div className="flex flex-wrap gap-2">
                {serviceOptions.map((s) => {
                  const active = selectedServices.includes(s);
                  return (
                    <button
                      type="button"
                      key={s}
                      onClick={() => toggleService(s)}
                      className={`px-4 py-2 rounded-full border font-mono text-xs tracking-wider transition-colors ${
                        active
                          ? 'border-white bg-white text-black font-semibold'
                          : 'border-white/10 bg-white/[0.02] text-white/70 hover:border-white/30'
                      }`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Budget */}
            <div className="space-y-3">
              <label className="block font-mono text-xs text-white/60 tracking-widest uppercase">
                2 // PROJECT BUDGET ESTIMATE (USD)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {budgetOptions.map((b) => (
                  <button
                    type="button"
                    key={b}
                    onClick={() => {
                      sound.playHoverSound();
                      setSelectedBudget(b);
                    }}
                    className={`py-2.5 px-3 rounded-lg border font-mono text-xs text-center transition-colors ${
                      selectedBudget === b
                        ? 'border-white bg-white text-black font-semibold'
                        : 'border-white/10 bg-white/[0.02] text-white/70 hover:border-white/30'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            {/* Timeline */}
            <div className="space-y-3">
              <label className="block font-mono text-xs text-white/60 tracking-widest uppercase">
                3 // TIMELINE EXPECTATION
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {timelineOptions.map((t) => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => {
                      sound.playHoverSound();
                      setSelectedTimeline(t);
                    }}
                    className={`py-2.5 px-3 rounded-lg border font-mono text-xs text-center transition-colors ${
                      selectedTimeline === t
                        ? 'border-white bg-white text-black font-semibold'
                        : 'border-white/10 bg-white/[0.02] text-white/70 hover:border-white/30'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-white/10 font-mono text-xs">
              <div className="space-y-2">
                <label className="block text-white/60 uppercase">NAME / COMPANY</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Elena Rostova / Sony Interactive"
                  className="w-full px-4 py-3 rounded-lg bg-white/[0.03] border border-white/10 text-white placeholder-white/20 focus:outline-none focus:border-white"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-white/60 uppercase">DIRECT EMAIL</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. elena@company.com"
                  className="w-full px-4 py-3 rounded-lg bg-white/[0.03] border border-white/10 text-white placeholder-white/20 focus:outline-none focus:border-white"
                />
              </div>
            </div>

            <div className="space-y-2 font-mono text-xs">
              <label className="block text-white/60 uppercase">BRIEF DETAILS (OPTIONAL)</label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about the vision, interactive challenges, or objectives..."
                className="w-full px-4 py-3 rounded-lg bg-white/[0.03] border border-white/10 text-white placeholder-white/20 focus:outline-none focus:border-white resize-none"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-4 flex justify-end">
              <MagneticButton
                strength={0.2}
                onHoverState={(hovered) => onHoverState(hovered, 'SEND')}
                className="px-10 py-4 bg-white text-black font-mono text-xs font-semibold tracking-widest uppercase rounded-full hover:bg-white/90 shadow-xl flex items-center space-x-2"
              >
                <span>INITIATE TRANSMISSION</span>
                <Send className="w-3.5 h-3.5" />
              </MagneticButton>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
