import React, { useState } from 'react';
import { Preloader } from './components/UI/Preloader';
import { CustomCursor } from './components/UI/CustomCursor';
import { KonamiEasterEgg } from './components/UI/KonamiEasterEgg';
import { DebugConsole } from './components/UI/DebugConsole';
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/Hero/HeroSection';
import { BentoGrid } from './components/Lab/BentoGrid';
import { AcademySection } from './components/Academy/AcademySection';
import { AIPlayground } from './components/Playground/AIPlayground';
import { DataDashboard } from './components/Playground/DataDashboard';
import { ResearchSection } from './components/Research/ResearchSection';
import { Footer } from './components/Footer';

export default function App() {
  const [loadingComplete, setLoadingComplete] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="relative min-h-screen bg-[#000000] text-slate-100 selection:bg-[#00D4FF] selection:text-black">
      {/* 1. Preloader Screen */}
      {!loadingComplete && (
        <Preloader onComplete={() => setLoadingComplete(true)} />
      )}

      {/* 2. Custom Magnetic Crosshair Cursor */}
      <CustomCursor />

      {/* 3. Konami Code Easter Egg Listener */}
      <KonamiEasterEgg />

      {/* 4. Live Debug Terminal Drawer */}
      <DebugConsole />

      {/* 5. Floating Command Bar Navigation */}
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main>
        {/* 6. Hero Section */}
        <HeroSection />

        {/* 7. Solutions Bento Grid */}
        <BentoGrid />

        {/* 8. Live Demos & Telemetry Section */}
        <section id="playground" className="relative py-24 px-4 bg-[#050508]">
          <div className="mx-auto max-w-7xl space-y-12">
            <div className="text-center font-mono">
              <span className="text-xs text-[#00D4FF] uppercase tracking-widest">
                INTERACTIVE DEMONSTRATIONS
              </span>
              <h2 className="mt-2 text-3xl font-black text-white sm:text-5xl">
                EXPERIENCE THE NEURAL ENGINE
              </h2>
              <p className="mt-3 text-slate-400 text-xs sm:text-sm max-w-xl mx-auto">
                Test real-time AI prompt synthesis and observe live telemetry throughput.
              </p>
            </div>

            <AIPlayground />
            <DataDashboard />
          </div>
        </section>

        {/* 9. Academy & Skill Path Constellation */}
        <AcademySection />

        {/* 10. Research & Insights */}
        <ResearchSection />
      </main>

      {/* 11. Footer */}
      <Footer />
    </div>
  );
}
