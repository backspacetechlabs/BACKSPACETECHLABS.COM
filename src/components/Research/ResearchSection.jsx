import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Clock, ArrowUpRight } from 'lucide-react';

export const ResearchSection = () => {
  const articles = [
    {
      id: 'r1',
      title: 'Scaling Neural Infrastructure Beyond 100K GPU Clusters',
      snippet: 'Architectural analysis of high-throughput inter-node bandwidth, CUDA memory mapping, and fault-tolerant gradient checkpointing.',
      category: 'INFRASTRUCTURE',
      readTime: '6 MIN READ',
      date: 'JULY 2026',
      tagColor: 'border-[#00D4FF] text-[#00D4FF] bg-[#000000]',
      imageGradient: 'from-[#00D4FF]/20 to-[#7B61FF]/20'
    },
    {
      id: 'r2',
      title: 'Quantum-Inspired Optimization in Enterprise LLM Routing',
      snippet: 'How hybrid quantum annealing heuristics reduce token generation costs by 42% without loss in semantic fidelity.',
      category: 'QUANTUM AI',
      readTime: '9 MIN READ',
      date: 'JUNE 2026',
      tagColor: 'border-[#7B61FF] text-[#7B61FF] bg-[#000000]',
      imageGradient: 'from-[#7B61FF]/20 to-[#FF00E5]/20'
    },
    {
      id: 'r3',
      title: 'Zero-Latency Edge Vision Models for Autonomous Robotics',
      snippet: 'Deploying compressed 8-bit quantized vision transformers directly to embedded micro-controllers.',
      category: 'EDGE COMPUTER VISION',
      readTime: '5 MIN READ',
      date: 'MAY 2026',
      tagColor: 'border-[#FF6B6B] text-[#FF6B6B] bg-[#000000]',
      imageGradient: 'from-[#FF6B6B]/20 to-[#7B61FF]/20'
    }
  ];

  return (
    <section id="research" className="relative py-24 px-4 blueprint-grid">
      <div className="mx-auto max-w-7xl">
        
        {/* Section Header */}
        <div className="mb-16 flex flex-col justify-between md:flex-row md:items-end gap-6 border-b border-[#00D4FF]/30 pb-6">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 border border-[#00D4FF] bg-[#000000] px-3.5 py-1 font-mono text-xs text-[#00D4FF]">
              <BookOpen className="h-3.5 w-3.5" />
              <span>RESEARCH & INSIGHTS</span>
            </div>
            <h2 className="font-mono text-3xl font-black tracking-tight text-white sm:text-5xl">
              FRONTIER DISPATCHES
            </h2>
          </div>

          <p className="max-w-md font-mono text-xs text-slate-400">
            Deep technical investigations written by Backspace research scientists & systems engineers.
          </p>
        </div>

        {/* Article Cards Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {articles.map((art) => (
            <article
              key={art.id}
              className="brutalist-card brutalist-card-hover group relative p-6 flex flex-col justify-between"
            >
              <div>
                <div className={`relative mb-6 h-44 w-full border border-white/20 bg-gradient-to-br ${art.imageGradient} flex items-center justify-center`}>
                  <span className="font-mono text-5xl font-black text-white/20">
                    ⌫ LAB
                  </span>
                  
                  <span className={`absolute top-3 left-3 border px-2.5 py-0.5 font-mono text-[10px] font-bold ${art.tagColor}`}>
                    {art.category}
                  </span>
                </div>

                <div className="mb-3 flex items-center gap-3 font-mono text-xs text-slate-400">
                  <span>{art.date}</span>
                  <span>•</span>
                  <div className="flex items-center gap-1 text-[#00D4FF]">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{art.readTime}</span>
                  </div>
                </div>

                <h3 className="font-mono text-lg font-bold text-white group-hover:text-[#00D4FF] transition-colors leading-snug">
                  {art.title}
                </h3>

                <p className="mt-3 font-mono text-xs leading-relaxed text-slate-400">
                  {art.snippet}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-white/15 pt-4">
                <span className="font-mono text-xs font-bold text-[#00D4FF] group-hover:underline">
                  &gt; READ_PAPER.PDF
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#00D4FF]" />
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};
