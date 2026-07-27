import React, { useEffect, useState } from 'react';

export const CustomCursor = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isTargeting, setIsTargeting] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  // Web Audio API Synthesizer for Mechanical Click Feedback
  const playMechanicalClickSound = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(110, ctx.currentTime + 0.04);

      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.04);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.04);
    } catch (e) {
      // AudioContext policy fallback
    }
  };

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const handleMouseMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseDown = () => {
      setIsClicking(true);
      playMechanicalClickSound();
    };

    const handleMouseUp = () => setIsClicking(false);

    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.dataset?.cursor === 'hover'
      ) {
        setIsHovered(true);
        if (target.dataset?.cursor === 'target' || target.tagName === 'BUTTON' || target.closest('button')) {
          setIsTargeting(true);
        } else {
          setIsTargeting(false);
        }
      } else {
        setIsHovered(false);
        setIsTargeting(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null;
  }

  return (
    <>
      {/* Primary Cyan Reticle / Dot Cursor */}
      <div
        className="pointer-events-none fixed z-50 transition-transform duration-75 ease-out"
        style={{
          left: `${pos.x}px`,
          top: `${pos.y}px`,
          transform: `translate(-50%, -50%) scale(${isClicking ? 0.7 : 1})`
        }}
      >
        {isTargeting ? (
          /* Surveillance Crosshair Reticle */
          <div className="relative flex h-10 w-10 items-center justify-center">
            <div className="absolute h-full w-full rounded-full border border-[#00D4FF] animate-pulse" />
            <div className="absolute h-full w-[1px] bg-[#00D4FF]/60" />
            <div className="absolute w-full h-[1px] bg-[#00D4FF]/60" />
            <div className="h-1.5 w-1.5 rounded-full bg-[#00D4FF] shadow-[0_0_8px_#00D4FF]" />
            <span className="absolute -bottom-4 font-mono text-[8px] text-[#00D4FF] tracking-tighter">
              TARGET_LOCKED
            </span>
          </div>
        ) : (
          /* Standard Precision Dot */
          <div
            className="h-2.5 w-2.5 bg-[#00D4FF] shadow-[0_0_12px_#00D4FF]"
            style={{
              borderRadius: '0px' // Brutalist sharp square
            }}
          />
        )}
      </div>

      {/* Outer Tactical Frame Ring on Hover */}
      {!isTargeting && isHovered && (
        <div
          className="pointer-events-none fixed z-50 h-10 w-10 border border-[#00D4FF] transition-all duration-150 ease-out"
          style={{
            left: `${pos.x}px`,
            top: `${pos.y}px`,
            transform: 'translate(-50%, -50%)',
            mixBlendMode: 'difference'
          }}
        />
      )}
    </>
  );
};
