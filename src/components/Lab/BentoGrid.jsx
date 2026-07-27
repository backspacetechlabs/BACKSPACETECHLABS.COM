import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Brain,
  Layers,
  TrendingUp,
  MessageSquareCode,
  Eye,
  ArrowUpRight,
  Sparkles,
  Server,
  Terminal
} from 'lucide-react';

export const BentoGrid = () => {
  const [eyePos, setEyePos] = useState({ x: 0, y: 0 });
  const [chatMsgIndex, setChatMsgIndex] = useState(0);

  const chatMessages = [
    '> ACTIVE: Analyzing telemetry metrics...',
    '> OK: Optimizing neural weights across 64 GPUs...',
    '> SPEED: Inference elevated +340%',
    '> SYSTEM: Ready for enterprise deployment.'
  ];

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 14;
      const y = (e.clientY / window.innerHeight - 0.5) * 14;
      setEyePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);

    const chatTimer = setInterval(() => {
      setChatMsgIndex((prev) => (prev + 1) % chatMessages.length);
    }, 3000);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(chatTimer);
    };
  }, []);

  return (
    <section id="solutions" className="relative py-24 px-4 blueprint-grid">
      <div className="mx-auto max-w-7xl">
        
        {/* Section Header with Timestamp */}
        <div className="mb-16 border-b border-[#00D4FF]/30 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-none border border-[#00D4FF] bg-[#000000] px-3 py-1 font-mono text-xs text-[#00D4FF]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>THE LAB // ENTERPRISE INFRASTRUCTURE</span>
            </div>
            <h2 className="font-mono text-3xl font-black tracking-tight text-white sm:text-5xl">
              MODULAR NEURAL SYSTEMS
            </h2>
          </div>
          <span className="font-mono text-xs text-slate-500">[STATUS: 100% OPERATIONAL]</span>
        </div>

        {/* Bento Grid Layout with Asymmetrical 2.5° Rotation Overlay */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-4 md:grid-rows-3 relative">
          
          {/* Card 1: Main (2x2) - Neural Business Suite */}
          <div className="brutalist-card brutalist-card-hover group relative p-8 md:col-span-2 md:row-span-2 flex flex-col justify-between">
            <div className="absolute top-4 right-4 font-mono text-[10px] text-slate-600">
              SYS_ID // 0x4A29
            </div>

            <div>
              <div className="mb-6 flex h-14 w-14 items-center justify-center border border-[#00D4FF] bg-[#000000] text-[#00D4FF] shadow-[3px_3px_0px_#00D4FF]">
                <Brain className="h-7 w-7" />
              </div>
              <span className="font-mono text-xs tracking-widest text-[#00D4FF]">&gt; FLAGSHIP PLATFORM</span>
              <h3 className="mt-2 font-mono text-2xl font-black text-white sm:text-3xl">
                Neural Business Suite
              </h3>
              <p className="mt-3 font-mono text-xs leading-relaxed text-slate-300">
                Turnkey AI integration for enterprises. Seamlessly connect domain-specific LLMs, automated workflow agents, and real-time knowledge graphs.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 font-mono">
              <div className="border border-white/15 bg-[#000000] p-3">
                <span className="text-[10px] text-slate-500">LATENCY REDUCTION</span>
                <p className="text-lg font-bold text-[#00D4FF]">-78.4%</p>
              </div>
              <div className="border border-white/15 bg-[#000000] p-3">
                <span className="text-[10px] text-slate-500">ACCURACY GAIN</span>
                <p className="text-lg font-bold text-[#7B61FF]">+99.2%</p>
              </div>
            </div>
          </div>

          {/* Card 2: OVERLAPPING ROTATED CARD (2.5° Asymmetry) - Auto-Scale Infrastructure */}
          <div className="brutalist-card-purple group relative p-6 md:col-span-1 md:row-span-2 flex flex-col justify-between transform md:rotate-[2.5deg] z-20 shadow-[6px_6px_0px_#7B61FF]">
            <div className="absolute top-2 right-2 rounded-none bg-[#7B61FF] px-2 py-0.5 font-mono text-[9px] font-bold text-black">
              ROTATED OVERLAY
            </div>

            <div>
              <div className="mb-4 flex h-12 w-12 items-center justify-center border border-[#7B61FF] bg-[#000000] text-[#7B61FF]">
                <Server className="h-6 w-6" />
              </div>
              <span className="font-mono text-xs tracking-widest text-[#7B61FF]">&gt; ZERO_DEV_INFRA</span>
              <h3 className="mt-2 font-mono text-xl font-bold text-white">
                Auto-Scale Infra
              </h3>
              <p className="mt-2 font-mono text-xs leading-relaxed text-slate-300">
                Dynamic GPU load balancing across edge nodes with zero cold-start latency.
              </p>
            </div>

            <div className="mt-6 space-y-4 font-mono">
              <div>
                <div className="mb-1 flex justify-between text-[10px] text-slate-400">
                  <span>GPU CLUSTER LOAD</span>
                  <span className="text-[#00D4FF]">84%</span>
                </div>
                <div className="h-3 w-full bg-[#000000] border border-white/20">
                  <motion.div
                    animate={{ width: ['40%', '84%', '65%'] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    className="h-full bg-[#00D4FF]"
                  />
                </div>
              </div>

              <div>
                <div className="mb-1 flex justify-between text-[10px] text-slate-400">
                  <span>QUANTUM BUFFER</span>
                  <span className="text-[#7B61FF]">96%</span>
                </div>
                <div className="h-3 w-full bg-[#000000] border border-white/20">
                  <motion.div
                    animate={{ width: ['60%', '96%', '80%'] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                    className="h-full bg-[#7B61FF]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Standard - Conversational AI Agents */}
          <div className="brutalist-card brutalist-card-hover group relative p-6 md:col-span-1 md:row-span-1">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center border border-white/20 bg-[#000000] text-[#00D4FF]">
                <MessageSquareCode className="h-5 w-5" />
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#00D4FF]" />
            </div>
            <h3 className="font-mono text-base font-bold text-white">
              Autonomous AI Agents
            </h3>
            <p className="mt-1 font-mono text-[11px] text-slate-400">
              Multi-agent orchestrators for business logic.
            </p>

            <div className="mt-4 border border-white/20 bg-[#000000] p-2.5 font-mono text-[10px] text-[#00D4FF]">
              {chatMessages[chatMsgIndex]}
            </div>
          </div>

          {/* Card 4: Standard - Computer Vision APIs */}
          <div className="brutalist-card brutalist-card-hover group relative p-6 md:col-span-1 md:row-span-1">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center border border-white/20 bg-[#000000] text-[#FF6B6B]">
                <Eye className="h-5 w-5" />
              </div>
              <span className="bg-[#FF6B6B]/20 border border-[#FF6B6B] px-2 py-0.5 font-mono text-[9px] text-[#FF6B6B]">
                LIVE RETICLE
              </span>
            </div>
            <h3 className="font-mono text-base font-bold text-white">
              Computer Vision APIs
            </h3>
            <p className="mt-1 font-mono text-[11px] text-slate-400">
              Real-time object detection & spatial mapping.
            </p>

            {/* Reticle Tracking Eye Demo */}
            <div className="mt-4 flex items-center justify-center gap-4 border border-white/20 bg-[#000000] py-2">
              <div className="flex h-7 w-7 items-center justify-center border border-[#00D4FF] bg-black">
                <div
                  className="h-2.5 w-2.5 bg-[#00D4FF]"
                  style={{ transform: `translate(${eyePos.x}px, ${eyePos.y}px)` }}
                />
              </div>
              <div className="flex h-7 w-7 items-center justify-center border border-[#00D4FF] bg-black">
                <div
                  className="h-2.5 w-2.5 bg-[#00D4FF]"
                  style={{ transform: `translate(${eyePos.x}px, ${eyePos.y}px)` }}
                />
              </div>
            </div>
          </div>

          {/* Card 5: Wide (2x1) - Predictive Analytics Engine */}
          <div className="brutalist-card brutalist-card-hover group relative p-6 md:col-span-2 md:row-span-1 flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div>
                <span className="font-mono text-[10px] text-[#7B61FF]">&gt; PREDICTIVE_ENGINE_v4.2</span>
                <h3 className="font-mono text-xl font-bold text-white">
                  Predictive Analytics Engine
                </h3>
              </div>

              <div className="text-right font-mono">
                <span className="text-[10px] text-slate-500">PRECISION</span>
                <p className="text-base font-bold text-[#00D4FF]">99.98%</p>
              </div>
            </div>

            <div className="mt-4 flex items-end justify-between gap-1.5 h-14 pt-2">
              {[35, 45, 30, 60, 75, 50, 90, 85, 100, 95, 110, 125].map((h, i) => (
                <div key={i} className="w-full bg-[#000000] border-t border-[#00D4FF]" style={{ height: `${(h / 125) * 100}%` }} />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
