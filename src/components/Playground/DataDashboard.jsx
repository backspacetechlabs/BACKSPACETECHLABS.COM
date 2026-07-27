import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Activity, Zap, RefreshCw, Server, Cpu } from 'lucide-react';

export const DataDashboard = () => {
  const [dataPoints, setDataPoints] = useState([45, 52, 68, 74, 62, 85, 91, 88, 96, 110, 105, 120]);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [stats, setStats] = useState({
    speed: '1.24M/s',
    gpuUsage: '88.4%',
    activeNodes: '4,096',
    queueLatency: '1.2ms'
  });

  const handleRefresh = () => {
    setIsRefreshing(true);

    confetti({
      particleCount: 40,
      spread: 50,
      origin: { y: 0.8 },
      colors: ['#00D4FF', '#7B61FF']
    });

    setTimeout(() => {
      const nextPoints = dataPoints.map(() => Math.floor(Math.random() * 60 + 70));
      setDataPoints(nextPoints);
      setStats({
        speed: (Math.random() * 0.4 + 1.1).toFixed(2) + 'M/s',
        gpuUsage: (Math.random() * 10 + 82).toFixed(1) + '%',
        activeNodes: (Math.floor(Math.random() * 200 + 4000)).toLocaleString(),
        queueLatency: (Math.random() * 0.6 + 0.9).toFixed(1) + 'ms'
      });
      setIsRefreshing(false);
    }, 500);
  };

  useEffect(() => {
    const autoInterval = setInterval(() => {
      setDataPoints((prev) => [...prev.slice(1), Math.floor(Math.random() * 50 + 75)]);
    }, 3000);

    return () => clearInterval(autoInterval);
  }, []);

  return (
    <div className="rounded-none border border-[#7B61FF] bg-[#000000] p-6 shadow-[6px_6px_0px_#7B61FF]">
      {/* Header */}
      <div className="flex items-center justify-between pb-6 border-b border-white/15">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center border border-[#7B61FF] bg-[#050508] text-[#7B61FF]">
            <Activity className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-mono text-lg font-bold text-white">Neural Telemetry Metrics</h3>
            <p className="font-mono text-[10px] text-slate-400">REAL-TIME MONITORING CORE</p>
          </div>
        </div>

        <button
          onClick={handleRefresh}
          disabled={isRefreshing}
          data-cursor="target"
          className="sharp-button px-4 py-2 text-xs flex items-center gap-2"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
          <span>&gt; REFRESH_TELEMETRY.SH</span>
        </button>
      </div>

      {/* 4 Brutalist Stat Cards */}
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4 font-mono">
        <div className="border border-white/20 bg-[#050508] p-4">
          <div className="flex items-center justify-between text-slate-400 text-[10px]">
            <span>THROUGHPUT</span>
            <Zap className="h-3.5 w-3.5 text-[#00D4FF]" />
          </div>
          <p className="mt-2 text-xl font-bold text-white">{stats.speed}</p>
        </div>

        <div className="border border-white/20 bg-[#050508] p-4">
          <div className="flex items-center justify-between text-slate-400 text-[10px]">
            <span>GPU CLUSTER LOAD</span>
            <Cpu className="h-3.5 w-3.5 text-[#7B61FF]" />
          </div>
          <p className="mt-2 text-xl font-bold text-[#7B61FF]">{stats.gpuUsage}</p>
        </div>

        <div className="border border-white/20 bg-[#050508] p-4">
          <div className="flex items-center justify-between text-slate-400 text-[10px]">
            <span>ACTIVE EDGE NODES</span>
            <Server className="h-3.5 w-3.5 text-[#00D4FF]" />
          </div>
          <p className="mt-2 text-xl font-bold text-white">{stats.activeNodes}</p>
        </div>

        <div className="border border-white/20 bg-[#050508] p-4">
          <div className="flex items-center justify-between text-slate-400 text-[10px]">
            <span>QUEUE LATENCY</span>
            <Activity className="h-3.5 w-3.5 text-[#FF6B6B]" />
          </div>
          <p className="mt-2 text-xl font-bold text-[#FF6B6B]">{stats.queueLatency}</p>
        </div>
      </div>

      {/* Dynamic Dark Telemetry Chart */}
      <div className="mt-6">
        <span className="font-mono text-xs text-slate-400">&gt; INFERENCE_SPEED_HISTORY (LAST 60 SECONDS)</span>
        <div className="mt-4 flex items-end justify-between gap-2 h-36 border border-white/20 bg-[#050508] p-4">
          {dataPoints.map((val, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end group">
              <div
                className="w-full bg-[#00D4FF] border-t border-[#FFFFFF] group-hover:bg-[#7B61FF]"
                style={{ height: `${(val / 130) * 100}%` }}
              />
              <span className="mt-2 font-mono text-[9px] text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">
                {val}k
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
