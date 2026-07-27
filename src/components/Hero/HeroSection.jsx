import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ThreeBackspaceLogo } from './ThreeBackspaceLogo';
import { NeuralBackground } from './NeuralBackground';
import { OrbitingCards } from './OrbitingCards';
import { ArrowRight, Terminal, Shield, Sparkles, ShieldCheck } from 'lucide-react';

export const HeroSection = () => {
  const fullSubheadline = "Backspace Tech Labs — Where AI meets ambition. We build neural infrastructure for businesses that refuse to stand still.";
  const [typedText, setTypedText] = useState('');

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < fullSubheadline.length) {
        setTypedText(fullSubheadline.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 20);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden pt-28 pb-20 text-center blueprint-grid">
      
      {/* Interactive WebGL Neural Network Canvas */}
      <NeuralBackground />

      {/* Hero Atmosphere Lighting */}
      <div className="pointer-events-none absolute top-1/4 left-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#00D4FF]/10 blur-[160px]" />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4">
        
        {/* ASCII Art Banner Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 font-mono text-[10px] sm:text-xs text-[#00D4FF] tracking-tighter opacity-80 select-none overflow-x-auto max-w-full"
        >
          <pre className="text-center font-mono">
{`╔══════════════════════════════════════════════════════════════════════╗
║  BACKSPACE TECH LABS // NEURAL INFRASTRUCTURE CORE v4.2.0            ║
╚══════════════════════════════════════════════════════════════════════╝`}
          </pre>
        </motion.div>

        {/* 3D WebGL Logo Container + Orbiting Metric Cards */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative mb-6"
        >
          <ThreeBackspaceLogo />
          <OrbitingCards />
        </motion.div>

        {/* Monospace Kinetic Display Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6 font-mono text-4xl font-black tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl"
        >
          EVOLVE WITH{' '}
          <span className="relative inline-block text-gradient-cyan">
            INTELLIGENCE
            <span className="absolute -bottom-2 left-0 h-[3px] w-full bg-[#00D4FF] shadow-[0_0_12px_#00D4FF]" />
          </span>
        </motion.h1>

        {/* Typewriter Subheadline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-10 max-w-2xl font-mono text-xs sm:text-sm leading-relaxed text-slate-300 min-h-[3.5rem] bg-[#0A0A0F]/80 p-4 border border-white/10"
        >
          <span className="text-[#00D4FF]">&gt; </span>
          {typedText}
          <span className="inline-block w-2 h-4 ml-1 bg-[#00D4FF] animate-pulse" />
        </motion.p>

        {/* Action Button Group - Sharp Brutalist Styling */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#solutions"
            data-cursor="target"
            className="sharp-button inline-flex items-center gap-3 px-8 py-4 text-sm"
          >
            <Terminal className="h-4 w-4" />
            <span>&gt; INITIALIZE_JOURNEY.SH</span>
            <ArrowRight className="h-4 w-4" />
          </a>

          <a
            href="#playground"
            data-cursor="target"
            className="inline-flex items-center gap-3 rounded-none border border-white/20 bg-[#0A0A0F] px-8 py-4 font-mono text-sm font-bold text-white transition-all hover:border-[#00D4FF] hover:text-[#00D4FF]"
          >
            <ShieldCheck className="h-4 w-4 text-[#7B61FF]" />
            <span>EXPLORE_LABS</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
