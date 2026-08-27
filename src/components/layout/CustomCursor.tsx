import React, { useEffect, useState, useRef } from 'react';
import type { CursorState } from '../../types';

interface CustomCursorProps {
  cursorState: CursorState;
  customText?: string;
}

export const CustomCursor: React.FC<CustomCursorProps> = ({ cursorState, customText }) => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const posRef = useRef({ x: -100, y: -100, targetX: -100, targetY: -100 });
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    // Check if mobile / touch device
    const checkMobile = () => {
      setIsMobile(window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const onMouseMove = (e: MouseEvent) => {
      posRef.current.targetX = e.clientX;
      posRef.current.targetY = e.clientY;
      if (!isVisible) setIsVisible(true);
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    // Smooth inertia interpolation
    const render = () => {
      const ease = 0.18;
      posRef.current.x += (posRef.current.targetX - posRef.current.x) * ease;
      posRef.current.y += (posRef.current.targetY - posRef.current.y) * ease;

      setPosition({
        x: posRef.current.x,
        y: posRef.current.y
      });

      rafId.current = requestAnimationFrame(render);
    };

    rafId.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [isVisible]);

  if (isMobile || !isVisible) return null;

  const isExpanded = cursorState !== 'default';
  const displayText = customText || (
    cursorState === 'view' ? 'VIEW' :
    cursorState === 'explore' ? 'EXPLORE' :
    cursorState === 'drag' ? 'DRAG' :
    cursorState === 'close' ? 'CLOSE' : ''
  );

  return (
    <>
      {/* Main Cursor Circle */}
      <div
        className={`fixed top-0 left-0 pointer-events-none z-[9999] transition-transform duration-75 ease-out will-change-transform flex items-center justify-center`}
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%)`,
        }}
      >
        <div
          className={`rounded-full transition-all duration-300 flex items-center justify-center ${
            isExpanded
              ? 'w-20 h-20 bg-white/10 backdrop-blur-md border border-white/40 scale-100 shadow-[0_0_25px_rgba(255,255,255,0.2)]'
              : 'w-3.5 h-3.5 bg-white scale-100 shadow-[0_0_12px_rgba(255,255,255,0.8)]'
          }`}
        >
          {displayText && isExpanded && (
            <span className="text-[10px] font-mono tracking-widest text-white font-medium uppercase animate-fadeIn select-none">
              {displayText}
            </span>
          )}
        </div>
      </div>

      {/* Subtle outer lag dot for organic feel */}
      <div
        className="fixed top-0 left-0 pointer-events-none z-[9998] transition-transform duration-300 ease-out will-change-transform opacity-40"
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%)`,
        }}
      >
        <div className={`rounded-full border border-white/30 transition-all duration-500 ${isExpanded ? 'w-24 h-24' : 'w-8 h-8'}`} />
      </div>
    </>
  );
};
