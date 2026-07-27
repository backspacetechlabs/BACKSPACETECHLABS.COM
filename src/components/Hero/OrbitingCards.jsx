import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, ShieldCheck, Zap, Activity } from 'lucide-react';

export const OrbitingCards = () => {
  const metrics = [
    {
      id: 'inf',
      icon: Cpu,
      label: 'AI Inferences',
      val: '1.2M+/sec',
      color: 'text-[#00D4FF]',
      border: 'border-[#00D4FF]/30',
      pos: 'top-4 -left-6 md:-left-20',
      delay: 0,
      duration: 6
    },
    {
      id: 'upt',
      icon: ShieldCheck,
      label: 'SLA Uptime',
      val: '99.97%',
      color: 'text-[#7B61FF]',
      border: 'border-[#7B61FF]/30',
      pos: 'top-12 -right-6 md:-right-20',
      delay: 1.5,
      duration: 7
    },
    {
      id: 'lat',
      icon: Zap,
      label: 'Global Latency',
      val: '14ms',
      color: 'text-[#FF6B6B]',
      border: 'border-[#FF6B6B]/30',
      pos: 'bottom-8 -left-4 md:-left-16',
      delay: 3,
      duration: 6.5
    },
    {
      id: 'rel',
      icon: Activity,
      label: 'Accuracy Index',
      val: '99.99%',
      color: 'text-[#00D4FF]',
      border: 'border-[#00D4FF]/30',
      pos: 'bottom-4 -right-4 md:-right-16',
      delay: 4.5,
      duration: 7.5
    }
  ];

  return (
    <div className="pointer-events-none absolute inset-0 hidden md:block">
      {metrics.map((m) => {
        const Icon = m.icon;
        return (
          <motion.div
            key={m.id}
            initial={{ y: 0, scale: 0.95 }}
            animate={{
              y: [-10, 10, -10],
              scale: [0.95, 1.05, 0.95]
            }}
            transition={{
              duration: m.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: m.delay
            }}
            className={`pointer-events-auto absolute ${m.pos} flex items-center gap-3 rounded-2xl border ${m.border} bg-[#111118]/80 px-4 py-2.5 shadow-[0_0_25px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-all duration-300 hover:scale-110 hover:shadow-[0_0_30px_rgba(0,212,255,0.3)]`}
          >
            <div className={`flex h-9 w-9 items-center justify-center rounded-xl bg-[#1A1A24] ${m.color}`}>
              <Icon className="h-5 w-5" />
            </div>
            <div className="flex flex-col text-left">
              <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                {m.label}
              </span>
              <span className={`font-mono text-sm font-bold ${m.color}`}>
                {m.val}
              </span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};
