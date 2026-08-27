import React, { useEffect, useState, useRef } from 'react';
import { sound } from '../../sound/audioEngine';
import { Volume2, VolumeX } from 'lucide-react';

interface SoundVisualizerProps {
  onHoverState: (isHovered: boolean) => void;
}

export const SoundVisualizer: React.FC<SoundVisualizerProps> = ({ onHoverState }) => {
  const [isMuted, setIsMuted] = useState(sound.getMuted());
  const [bars, setBars] = useState<number[]>([4, 6, 8, 5, 3]);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const unsub = sound.subscribe((muted) => setIsMuted(muted));

    const updateBars = () => {
      if (!isMuted) {
        const freq = sound.getAudioFrequencyData();
        // Sample 5 representative frequency bands
        const newBars = [
          Math.max(4, (freq[1] || 0) / 14),
          Math.max(6, (freq[3] || 0) / 10),
          Math.max(4, (freq[6] || 0) / 12),
          Math.max(7, (freq[9] || 0) / 9),
          Math.max(3, (freq[12] || 0) / 16)
        ];
        setBars(newBars);
      } else {
        setBars([3, 3, 3, 3, 3]);
      }
      animationRef.current = requestAnimationFrame(updateBars);
    };

    animationRef.current = requestAnimationFrame(updateBars);

    return () => {
      unsub();
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isMuted]);

  const handleToggle = () => {
    sound.toggleMute();
    sound.playClickSound();
  };

  return (
    <button
      onClick={handleToggle}
      onMouseEnter={() => {
        onHoverState(true);
        sound.playHoverSound();
      }}
      onMouseLeave={() => onHoverState(false)}
      className="flex items-center space-x-2 px-3 py-1.5 rounded-full border border-white/10 bg-black/40 backdrop-blur-md hover:border-white/30 transition-colors duration-300 group"
      aria-label="Toggle Sound"
    >
      <div className="flex items-end space-x-0.5 h-3.5 w-4 justify-center">
        {bars.map((height, i) => (
          <span
            key={i}
            className={`w-0.5 rounded-full transition-all duration-75 ${
              isMuted ? 'bg-white/30' : 'bg-white'
            }`}
            style={{ height: `${Math.min(14, Math.max(3, height))}px` }}
          />
        ))}
      </div>
      <span className="text-[11px] font-mono tracking-widest text-white/70 group-hover:text-white transition-colors uppercase">
        {isMuted ? 'SOUND OFF' : 'SOUND ON'}
      </span>
      {isMuted ? (
        <VolumeX className="w-3 h-3 text-white/50 group-hover:text-white/80" />
      ) : (
        <Volume2 className="w-3 h-3 text-white animate-pulse" />
      )}
    </button>
  );
};
