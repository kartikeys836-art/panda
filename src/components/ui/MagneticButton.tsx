import React, { useRef, useState } from 'react';
import { sound } from '../../sound/audioEngine';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  strength?: number;
  onHoverState?: (isHovered: boolean, text?: string) => void;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  onClick,
  strength = 0.35,
  onHoverState,
}) => {
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = (e.clientX - centerX) * strength;
    const deltaY = (e.clientY - centerY) * strength;

    setPosition({ x: deltaX, y: deltaY });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
    if (onHoverState) onHoverState(false);
  };

  const handleMouseEnter = () => {
    sound.playHoverSound();
    if (onHoverState) onHoverState(true);
  };

  const handleClick = () => {
    sound.playClickSound();
    if (onClick) onClick();
  };

  return (
    <button
      ref={btnRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        transition: position.x === 0 ? 'transform 0.5s cubic-bezier(0.2, 1, 0.3, 1)' : 'none',
      }}
      className={`relative inline-flex items-center justify-center transition-colors will-change-transform ${className}`}
    >
      {children}
    </button>
  );
};
