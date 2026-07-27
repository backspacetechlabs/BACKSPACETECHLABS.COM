import React from 'react';
import { motion } from 'framer-motion';
import { SkillPathConstellation } from './SkillPathConstellation';
import { GraduationCap, Clock, Award, ChevronRight } from 'lucide-react';

export const AcademySection = () => {
  const courses = [
    {
      id: 'c1',
      title: 'Enterprise LLM Architecture & Fine-Tuning',
      desc: 'Master LoRA, QLoRA, and Distributed Parallel Training across GPU clusters.',
      level: 'Singularity',
      duration: '8 Weeks',
      progress: 75,
      progressString: '[████████░░] 75%',
      badgeColor: 'border-[#FF6B6B] text-[#FF6B6B] bg-[#000000]'
    },
    {
      id: 'c2',
      title: 'Autonomous Multi-Agent Orchestration',
      desc: 'Build swarm intelligence networks, tool-augmented reasoning loops, and memory graphs.',
      level: 'Quantum',
      duration: '6 Weeks',
      progress: 40,
      progressString: '[████░░░░░░] 40%',
      badgeColor: 'border-[#7B61FF] text-[#7B61FF] bg-[#000000]'
    },
    {
      id: 'c3',
      title: 'Neural Edge Inference & Optimization',
      desc: 'Deploy low-latency neural models to edge hardware with TensorRT and TVM.',
      level: 'Neural',
      duration: '4 Weeks',
      progress: 90,
      progressString: '[█████████░] 90%',
      badgeColor: 'border-[#00D4FF] text-[#00D4FF] bg-[#000000]'
    }
  ];

  return (
    <section id="academy" className="relative py-24 px-4 bg-[#050508] border-t border-b border-white/10 blueprint-grid">
      <div className="mx-auto max-w-7xl">
        
        {/* Asymmetric Split-Screen Layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          
          {/* Left Column (40%): Sticky Info & Constellation */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="lg:sticky lg:top-28">
              <div className="mb-3 inline-flex items-center gap-2 rounded-none border border-[#7B61FF] bg-[#000000] px-3.5 py-1 font-mono text-xs text-[#7B61FF]">
                <GraduationCap className="h-3.5 w-3.5" />
                <span>THE ACADEMY // KNOWLEDGE HUB</span>
              </div>

              <h2 className="font-mono text-3xl font-black tracking-tight text-white sm:text-5xl leading-tight">
                MASTER THE <span className="text-gradient-purple">FUTURE.</span>
              </h2>

              <p className="mt-4 font-mono text-xs sm:text-sm text-slate-300 leading-relaxed">
                Learn AI from the architects building it. Hands-on labs, real-world GPU clusters, and industry-recognized certifications.
              </p>

              {/* Constellation Skill Visualizer */}
              <div className="mt-8">
                <SkillPathConstellation />
              </div>
            </div>
          </div>

          {/* Right Column (60%): Scrollable Course Cards */}
          <div className="lg:col-span-7 space-y-6">
            {courses.map((course) => (
              <div
                key={course.id}
                className="brutalist-card brutalist-card-hover group relative p-6 transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <span className={`rounded-none border px-3 py-0.5 font-mono text-[10px] font-bold ${course.badgeColor}`}>
                        {course.level}
                      </span>
                      <div className="flex items-center gap-1 font-mono text-xs text-slate-400">
                        <Clock className="h-3.5 w-3.5" />
                        <span>{course.duration}</span>
                      </div>
                    </div>

                    <h3 className="mt-3 font-mono text-lg font-bold text-white group-hover:text-[#00D4FF] transition-colors">
                      {course.title}
                    </h3>
                    <p className="mt-2 font-mono text-xs leading-relaxed text-slate-400">
                      {course.desc}
                    </p>
                  </div>

                  {/* Terminal Progress Display */}
                  <div className="flex flex-col items-start sm:items-end gap-3 font-mono">
                    <span className="text-xs font-bold text-[#00D4FF]">
                      {course.progressString}
                    </span>

                    <button
                      data-cursor="target"
                      className="sharp-button px-4 py-1.5 text-xs inline-flex items-center gap-1"
                    >
                      <span>&gt; ENROLL.SH</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Certification Footer Note */}
            <div className="rounded-none border border-white/15 bg-[#000000] p-5 flex items-center justify-between text-slate-300 font-mono text-xs">
              <div className="flex items-center gap-3">
                <Award className="h-6 w-6 text-[#00D4FF]" />
                <span>
                  Official Backspace Neural Certification provided upon capstone completion.
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
