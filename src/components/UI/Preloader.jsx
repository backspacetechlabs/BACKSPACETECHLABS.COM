import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Preloader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('loading'); // 'loading' | 'assembling' | 'complete'

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setPhase('complete');
            setTimeout(onComplete, 600);
          }, 300);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15 + 5);
      });
    }, 100);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== 'complete' && (
        <motion.div
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#000000] text-white"
        >
          {/* Background Ambient Glow */}
          <div className="absolute h-96 w-96 rounded-full bg-[#00D4FF]/10 blur-[120px]" />

          {/* 3D Assembling Logo Symbol */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative mb-8 flex h-24 w-24 items-center justify-center rounded-2xl border border-[#00D4FF]/30 bg-[#0A0A0F]/80 shadow-[0_0_50px_rgba(0,212,255,0.2)] backdrop-blur-xl"
          >
            {/* Animated Edge Glitch */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#00D4FF]/20 via-[#7B61FF]/20 to-transparent opacity-50 animate-pulse" />
            
            <span className="font-mono text-5xl font-black tracking-tighter text-gradient-cyan drop-shadow-[0_0_15px_rgba(0,212,255,0.8)]">
              ⌫
            </span>
          </motion.div>

          {/* Brand Name */}
          <motion.h1
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mb-2 font-display text-2xl font-bold tracking-widest text-white"
          >
            BACKSPACE <span className="text-[#00D4FF]">TECH LABS</span>
          </motion.h1>

          <p className="mb-8 font-mono text-xs tracking-widest text-slate-400">
            INITIALIZING NEURAL CORE... [{Math.min(progress, 100)}%]
          </p>

          {/* Progress Bar */}
          <div className="relative h-1 w-64 overflow-hidden rounded-full bg-[#111118]">
            <motion.div
              className="h-full bg-gradient-to-r from-[#00D4FF] via-[#7B61FF] to-[#00D4FF] shadow-[0_0_12px_#00D4FF]"
              style={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ ease: 'easeOut' }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
