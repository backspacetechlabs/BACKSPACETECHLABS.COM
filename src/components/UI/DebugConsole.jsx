import React, { useState, useEffect } from 'react';
import { Terminal, X, Cpu, Activity, GitCommit, CheckCircle2, ShieldAlert } from 'lucide-react';

export const DebugConsole = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [fps, setFps] = useState(60);
  const [logs, setLogs] = useState([
    '[SYSTEM_INIT] Neural Core v4.2.0 initialized cleanly.',
    '[GPU_CLUSTER] 4,096 CUDA nodes active on region us-east-1.',
    '[TELEMETRY] Latency stabilized at 14ms (SLA 99.97%).',
    '[COMMIT] feat(kernel): SIMD AVX-512 matrix acceleration deployed.'
  ]);

  useEffect(() => {
    // F12 key shortcut to toggle debug console
    const handleKeyDown = (e) => {
      if (e.key === 'F12') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    // FPS Counter calculation
    let frameCount = 0;
    let lastTime = performance.now();
    const fpsInterval = setInterval(() => {
      const now = performance.now();
      const delta = (now - lastTime) / 1000;
      setFps(Math.min(Math.round(frameCount / delta), 60));
      frameCount = 0;
      lastTime = now;
    }, 1000);

    const anim = () => {
      frameCount++;
      requestAnimationFrame(anim);
    };
    const reqId = requestAnimationFrame(anim);

    // Periodic telemetry log insertion
    const logInterval = setInterval(() => {
      const sysLogs = [
        `[INFERENCE] Processed ${Math.floor(Math.random() * 50 + 120)}k tokens in ${Math.floor(Math.random() * 4 + 10)}ms.`,
        `[HEALTH_CHECK] Node #${Math.floor(Math.random() * 64 + 1)} heartbeats OK.`,
        `[QUANTIZATION] 8-bit FP16 weights verified without loss.`,
        `[SECURITY] Zero unauthorized access attempts.`
      ];
      const randomLog = sysLogs[Math.floor(Math.random() * sysLogs.length)];
      setLogs((prev) => [...prev.slice(-15), `[${new Date().toISOString().slice(11, 19)}] ${randomLog}`]);
    }, 4000);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      clearInterval(fpsInterval);
      clearInterval(logInterval);
      cancelAnimationFrame(reqId);
    };
  }, []);

  return (
    <>
      {/* Bottom-Left Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        data-cursor="target"
        className="fixed bottom-4 left-4 z-40 flex items-center gap-2 rounded-none border border-[#00D4FF] bg-[#000000] px-3 py-1.5 font-mono text-[11px] font-bold text-[#00D4FF] shadow-[2px_2px_0px_#00D4FF] transition-transform hover:scale-105"
      >
        <Terminal className="h-3.5 w-3.5" />
        <span>[SYS_LOG // F12]</span>
        <span className="h-2 w-2 rounded-full bg-green-400 animate-ping" />
      </button>

      {/* Slide-Up Terminal Overlay */}
      {isOpen && (
        <div className="fixed bottom-14 left-4 z-50 w-96 sm:w-[480px] rounded-none border border-[#00D4FF] bg-[#000000]/95 p-4 font-mono text-xs text-[#00D4FF] shadow-[6px_6px_0px_#00D4FF] backdrop-blur-2xl">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#00D4FF]/40 pb-3 mb-3">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-[#00D4FF]" />
              <span className="font-bold tracking-wider">BACKSPACE DEBUG TELEMETRY</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded bg-[#00D4FF]/20 px-2 py-0.5 text-[10px] text-green-400">
                {fps} FPS
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-3 gap-2 mb-3 text-[10px] border-b border-white/10 pb-3">
            <div className="bg-[#0A0A0F] p-2 border border-white/10">
              <span className="text-slate-400">BUILD HASH</span>
              <p className="font-bold text-white">#4a9b2c</p>
            </div>
            <div className="bg-[#0A0A0F] p-2 border border-white/10">
              <span className="text-slate-400">WEBGL NODES</span>
              <p className="font-bold text-[#7B61FF]">120 Nodes</p>
            </div>
            <div className="bg-[#0A0A0F] p-2 border border-white/10">
              <span className="text-slate-400">SYS STATUS</span>
              <p className="font-bold text-green-400">NOMINAL</p>
            </div>
          </div>

          {/* Log Console Output */}
          <div className="h-48 overflow-y-auto space-y-1 font-mono text-[11px] text-slate-300 leading-relaxed pr-1">
            {logs.map((log, i) => (
              <div key={i} className="flex gap-2">
                <span className="text-slate-500">&gt;</span>
                <span className={log.includes('HEALTH') ? 'text-green-400' : log.includes('INFERENCE') ? 'text-[#00D4FF]' : 'text-slate-300'}>
                  {log}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-3 border-t border-[#00D4FF]/40 pt-2 flex justify-between text-[10px] text-slate-500">
            <span>PRESS F12 TO TOGGLE</span>
            <span>BACKSPACE LABS AGY v4.2.0</span>
          </div>
        </div>
      )}
    </>
  );
};
