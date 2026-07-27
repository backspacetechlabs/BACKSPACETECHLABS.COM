import React, { useState } from 'react';
import { Send, Globe, Share2, MessageSquare, Disc as Discord } from 'lucide-react';

export const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setEmail('');
    }
  };

  return (
    <footer id="about" className="relative border-t border-[#00D4FF]/30 bg-[#000000] pt-16 pb-12 text-slate-400 font-mono">
      <div className="mx-auto max-w-7xl px-4">
        
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 mb-16">
          
          {/* Brand & Newsletter */}
          <div className="lg:col-span-5">
            <a href="#" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center border border-[#00D4FF] bg-[#000000] text-[#00D4FF] shadow-[2px_2px_0px_#00D4FF]">
                <span className="font-mono text-xl font-black">⌫</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-lg font-black tracking-wider text-white">
                  BACKSPACE
                </span>
                <span className="font-mono text-[9px] tracking-widest text-[#00D4FF]">
                  TECH LABS v4.2
                </span>
              </div>
            </a>

            <p className="mt-4 max-w-sm text-xs text-slate-400 leading-relaxed font-mono">
              Building neural infrastructure for businesses that refuse to stand still. Empowering the next era of autonomous intelligence.
            </p>

            {/* Newsletter Input Form */}
            <form onSubmit={handleSubscribe} className="mt-6 max-w-md">
              <label className="mb-2 block font-mono text-xs text-slate-300">
                &gt; DISPATCH_SUBSCRIPTION // ENTERPRISE
              </label>
              <div className="relative flex items-center">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter developer email..."
                  required
                  className="w-full rounded-none border border-white/20 bg-[#050508] py-3 pl-4 pr-12 font-mono text-xs text-white placeholder-slate-600 focus:border-[#00D4FF] focus:outline-none"
                />
                <button
                  type="submit"
                  data-cursor="target"
                  className="sharp-button absolute right-1 h-8 px-3 text-xs flex items-center justify-center"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
              {subscribed && (
                <p className="mt-2 font-mono text-xs text-[#00D4FF]">
                  ✓ Subscribed to Backspace Intelligence Dispatch.
                </p>
              )}
            </form>
          </div>

          {/* Links */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-white mb-4">
                SOLUTIONS
              </h4>
              <ul className="space-y-2.5 font-mono text-xs">
                <li><a href="#solutions" className="hover:text-[#00D4FF] transition-colors">&gt; Neural Business Suite</a></li>
                <li><a href="#solutions" className="hover:text-[#00D4FF] transition-colors">&gt; Auto-Scale Infra</a></li>
                <li><a href="#solutions" className="hover:text-[#00D4FF] transition-colors">&gt; Predictive Engine</a></li>
                <li><a href="#solutions" className="hover:text-[#00D4FF] transition-colors">&gt; Autonomous Agents</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-white mb-4">
                PLATFORM
              </h4>
              <ul className="space-y-2.5 font-mono text-xs">
                <li><a href="#playground" className="hover:text-[#00D4FF] transition-colors">&gt; AI Playground</a></li>
                <li><a href="#academy" className="hover:text-[#00D4FF] transition-colors">&gt; The Academy</a></li>
                <li><a href="#research" className="hover:text-[#00D4FF] transition-colors">&gt; Research Papers</a></li>
                <li><a href="#playground" className="hover:text-[#00D4FF] transition-colors">&gt; Telemetry Dashboard</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-white mb-4">
                CONNECT
              </h4>
              <div className="flex gap-2">
                {[
                  { icon: Globe, href: 'https://github.com' },
                  { icon: Share2, href: 'https://twitter.com' },
                  { icon: MessageSquare, href: 'https://linkedin.com' },
                  { icon: Discord, href: 'https://discord.com' }
                ].map((s, idx) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={idx}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="target"
                      className="flex h-9 w-9 items-center justify-center border border-white/20 bg-[#050508] text-slate-300 transition-all hover:border-[#00D4FF] hover:text-[#00D4FF]"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>

              {/* Easter Egg Hint */}
              <div className="mt-6 border border-white/20 bg-[#050508] p-3 font-mono text-[10px] text-slate-400">
                <span className="text-[#00D4FF]">PRO TIP:</span> Type Konami Code <br />
                <span className="text-slate-200">↑ ↑ ↓ ↓ ← → ← → B A</span>
              </div>
            </div>
          </div>

        </div>

        {/* Massive 180px Outline Text */}
        <div className="relative my-6 overflow-hidden select-none text-center">
          <h2
            className="font-mono font-black text-6xl sm:text-8xl md:text-[140px] lg:text-[160px] tracking-widest text-transparent"
            style={{ WebkitTextStroke: '1px rgba(0, 212, 255, 0.2)' }}
          >
            BACKSPACE
          </h2>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-8 sm:flex-row font-mono text-xs">
          <p>© {new Date().getFullYear()} Backspace Tech Labs Inc. All rights reserved. [BUILD #4a9b2c]</p>
          <div className="flex gap-6 text-slate-400">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Security SLA</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
