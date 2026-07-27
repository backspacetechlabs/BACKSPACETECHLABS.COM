import React, { useEffect, useRef, useState } from 'react';

export const SkillPathConstellation = () => {
  const canvasRef = useRef(null);
  const [selectedNode, setSelectedNode] = useState(null);

  const nodes = [
    { id: 1, label: 'Deep Learning Core', difficulty: 'Neural', x: 0.2, y: 0.3, desc: 'Foundations of artificial neural networks, backpropagation, and tensor math.' },
    { id: 2, label: 'Transformer Architectures', difficulty: 'Neural', x: 0.45, y: 0.25, desc: 'Self-attention mechanisms, multi-head attention, and LLM pre-training.' },
    { id: 3, label: 'Reinforcement Learning', difficulty: 'Quantum', x: 0.7, y: 0.4, desc: 'PPO, DPO, and reward model alignment for autonomous agent decision engines.' },
    { id: 4, label: 'Quantum ML Algorithms', difficulty: 'Singularity', x: 0.85, y: 0.7, desc: 'Variational quantum eigensolvers & hybrid classical-quantum neural networks.' },
    { id: 5, label: 'Edge Vision Systems', difficulty: 'Quantum', x: 0.3, y: 0.75, desc: 'Model quantization, ONNX export, and real-time CUDA acceleration.' }
  ];

  const connections = [
    [1, 2],
    [2, 3],
    [3, 4],
    [1, 5],
    [5, 3]
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    let width = (canvas.width = canvas.parentElement.clientWidth || 600);
    let height = (canvas.height = 320);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw Connections
      connections.forEach(([sourceId, targetId]) => {
        const source = nodes.find((n) => n.id === sourceId);
        const target = nodes.find((n) => n.id === targetId);

        if (source && target) {
          const x1 = source.x * width;
          const y1 = source.y * height;
          const x2 = target.x * width;
          const y2 = target.y * height;

          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.strokeStyle = 'rgba(0, 212, 255, 0.25)';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      });

      // Draw Nodes
      nodes.forEach((n) => {
        const x = n.x * width;
        const y = n.y * height;
        const isSelected = selectedNode?.id === n.id;

        // Outer Glow
        ctx.beginPath();
        ctx.arc(x, y, isSelected ? 16 : 10, 0, Math.PI * 2);
        ctx.fillStyle = isSelected ? 'rgba(0, 212, 255, 0.4)' : 'rgba(123, 97, 255, 0.2)';
        ctx.fill();

        // Inner Core
        ctx.beginPath();
        ctx.arc(x, y, isSelected ? 8 : 5, 0, Math.PI * 2);
        ctx.fillStyle = isSelected ? '#00D4FF' : '#7B61FF';
        ctx.fill();

        // Node Label
        ctx.font = '11px JetBrains Mono';
        ctx.fillStyle = isSelected ? '#FFFFFF' : '#94A3B8';
        ctx.fillText(n.label, x + 16, y + 4);
      });

      animId = requestAnimationFrame(render);
    };

    render();

    const handleCanvasClick = (e) => {
      const rect = canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      nodes.forEach((n) => {
        const x = n.x * width;
        const y = n.y * height;
        const dist = Math.sqrt((clickX - x) ** 2 + (clickY - y) ** 2);
        if (dist < 20) {
          setSelectedNode(n);
        }
      });
    };

    canvas.addEventListener('click', handleCanvasClick);

    return () => {
      canvas.removeEventListener('click', handleCanvasClick);
      cancelAnimationFrame(animId);
    };
  }, [selectedNode]);

  return (
    <div className="relative rounded-3xl border border-white/10 bg-[#111118]/90 p-6 backdrop-blur-xl">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <span className="font-mono text-[10px] tracking-widest text-[#00D4FF]">INTERACTIVE MAP</span>
          <h4 className="font-display text-lg font-bold text-white">Skill Path Constellation</h4>
        </div>
        <span className="font-mono text-xs text-slate-400">CLICK NODES TO EXPLORE</span>
      </div>

      <canvas ref={canvasRef} className="w-full cursor-pointer rounded-2xl bg-[#0A0A0F]" />

      {/* Selected Node Details Box */}
      {selectedNode ? (
        <div className="mt-4 rounded-xl border border-[#00D4FF]/40 bg-[#1A1A24] p-4 animate-fadeIn">
          <div className="flex items-center justify-between">
            <h5 className="font-display text-sm font-bold text-white">{selectedNode.label}</h5>
            <span
              className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] ${
                selectedNode.difficulty === 'Singularity'
                  ? 'bg-[#FF6B6B]/20 text-[#FF6B6B]'
                  : selectedNode.difficulty === 'Quantum'
                  ? 'bg-[#7B61FF]/20 text-[#7B61FF]'
                  : 'bg-[#00D4FF]/20 text-[#00D4FF]'
              }`}
            >
              {selectedNode.difficulty}
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-300 font-sans">{selectedNode.desc}</p>
        </div>
      ) : (
        <p className="mt-3 text-center font-mono text-xs text-slate-500">
          Select any node above to inspect syllabus & prerequisites.
        </p>
      )}
    </div>
  );
};
