import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X, Terminal, Sparkles, ChevronRight, Clock } from 'lucide-react';

export const Navigation = ({ activeTab, setActiveTab }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isTop, setIsTop] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themeMode, setThemeMode] = useState('dark');
  const [utcTime, setUtcTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setUtcTime(now.toISOString().slice(0, 19).replace('T', ' ') + ' UTC');
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 50) {
        setIsTop(true);
        setIsVisible(true);
      } else {
        setIsTop(false);
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(timer);
    };
  }, [lastScrollY]);

  const navItems = [
    { label: 'Solutions', href: '#solutions' },
    { label: 'Labs', href: '#playground' },
    { label: 'Academy', href: '#academy' },
    { label: 'Research', href: '#research' },
    { label: 'About', href: '#about' }
  ];

  const toggleTheme = () => {
    const nextTheme = themeMode === 'dark' ? 'cyber' : 'dark';
    setThemeMode(nextTheme);
    if (nextTheme === 'cyber') {
      document.body.classList.add('neural-override');
    } else {
      document.body.classList.remove('neural-override');
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: isVisible ? 0 : -100 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-40 px-4 py-3 transition-all duration-300 ${
          isTop ? 'bg-transparent' : 'bg-[#000000]/95 border-b border-[#00D4FF]/30 backdrop-blur-xl shadow-[0_4px_20px_rgba(0,0,0,0.8)]'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          
          {/* Left: Brand Logo + UTC Timestamp */}
          <div className="flex items-center gap-6">
            <a href="#" className="group flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-none border border-[#00D4FF] bg-[#000000] text-[#00D4FF] shadow-[2px_2px_0px_#00D4FF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5">
                <span className="font-mono text-xl font-black">⌫</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-base font-black tracking-wider text-white">
                  BACKSPACE
                </span>
                <span className="font-mono text-[9px] tracking-widest text-[#00D4FF]">
                  TECH LABS v4.2
                </span>
              </div>
            </a>

            {/* Live Surveillance UTC Timestamp */}
            <div className="hidden lg:flex items-center gap-2 border-l border-white/10 pl-6 font-mono text-[10px] text-slate-400">
              <Clock className="h-3 w-3 text-[#00D4FF]" />
              <span>[{utcTime}]</span>
            </div>
          </div>

          {/* Center Links (Desktop Monospace Brutalism) */}
          <div className="hidden items-center gap-1 rounded-none border border-white/15 bg-[#050508] px-4 py-1.5 backdrop-blur-lg md:flex">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="group relative px-4 py-1.5 font-mono text-xs font-semibold text-slate-300 transition-colors duration-200 hover:text-[#00D4FF]"
              >
                <span className="text-slate-600 group-hover:text-[#00D4FF]">&gt; </span>
                {item.label}
              </a>
            ))}
          </div>

          {/* Right Controls */}
          <div className="hidden items-center gap-3 md:flex">
            <button
              onClick={toggleTheme}
              data-cursor="target"
              className="flex h-9 w-9 items-center justify-center rounded-none border border-white/20 bg-[#0A0A0F] text-slate-300 transition-all hover:border-[#00D4FF] hover:text-[#00D4FF]"
              title="Toggle Cyber Theme"
            >
              {themeMode === 'dark' ? <Moon className="h-4 w-4" /> : <Sparkles className="h-4 w-4 text-[#7B61FF]" />}
            </button>

            <a
              href="#playground"
              data-cursor="target"
              className="sharp-button inline-flex items-center gap-2 px-5 py-2 text-xs"
            >
              <span>&gt; INITIALIZE.SH</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-none border border-[#00D4FF] bg-[#000000] text-[#00D4FF] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 flex flex-col bg-[#000000]/98 px-6 pt-24 pb-8 backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col space-y-6">
              {navItems.map((item, idx) => (
                <motion.a
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-mono text-2xl font-bold tracking-wide text-slate-200 hover:text-[#00D4FF]"
                >
                  <span className="text-[#00D4FF]">&gt; </span>
                  {item.label}
                </motion.a>
              ))}
              <div className="pt-6 border-t border-white/10 flex flex-col gap-4">
                <a
                  href="#playground"
                  onClick={() => setMobileMenuOpen(false)}
                  className="sharp-button flex items-center justify-center gap-2 py-3.5 text-sm"
                >
                  <span>&gt; EXECUTE_INITIALIZATION</span>
                  <ChevronRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
