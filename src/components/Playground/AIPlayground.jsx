import React, { useState } from 'react';
import { Terminal, Play, Sparkles, Copy, Check, RefreshCw } from 'lucide-react';

export const AIPlayground = () => {
  const [selectedModel, setSelectedModel] = useState('Backspace-7B');
  const [promptInput, setPromptInput] = useState(
    'Generate a high-performance Rust neural tensor kernel for matrix multiplication.'
  );
  const [responseOutput, setResponseOutput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [latency, setLatency] = useState('11ms');
  const [tokensPerSec, setTokensPerSec] = useState('184 t/s');

  const modelPresets = {
    'Backspace-7B': {
      latency: '11ms',
      tps: '184 t/s',
      output: `> OPERATION_COMPLETE [200 OK]
// Backspace Neural Architecture v4.2 [GPU-Accelerated Kernel]
use std::arch::x86_64::*;

#[inline(always)]
pub unsafe fn matmul_simd_avx2(a: &[f32], b: &[f32], c: &mut [f32], n: usize) {
    for i in 0..n {
        for j in (0..n).step_by(8) {
            let mut sum = _mm256_loadu_ps(&c[i * n + j]);
            for k in 0..n {
                let a_val = _mm256_set1_ps(a[i * n + k]);
                let b_val = _mm256_loadu_ps(&b[k * n + j]);
                sum = _mm256_fmadd_ps(a_val, b_val, sum);
            }
            _mm256_storeu_ps(&mut c[i * n + j], sum);
        }
    }
}
// Tensor execution completed in 0.041ms across 512 threads.`
    },
    'GPT-4-Neural': {
      latency: '24ms',
      tps: '98 t/s',
      output: `> OPERATION_COMPLETE [200 OK]
// GPT-4 Neural Bridge Integration
import { NeuralStream } from '@backspace/sdk';

const stream = new NeuralStream({
  model: 'backspace-gpt4-quantum',
  temperature: 0.2,
  maxTokens: 2048,
});

const response = await stream.infer("Process enterprise pipeline");
console.log("Inference complete:", response.metrics);`
    },
    'Claude-3.5-Sonnet': {
      latency: '18ms',
      tps: '124 t/s',
      output: `> OPERATION_COMPLETE [200 OK]
// Claude 3.5 Sonnet Reasoning Pipeline
def execute_reasoning_step(query: str, memory_graph: dict):
    tokens = tokenize_input(query)
    context = memory_graph.query_top_k(tokens, k=5)
    return synthesize_response(tokens, context, precision="fp16")`
    }
  };

  const handleRunInference = () => {
    setIsGenerating(true);
    setResponseOutput('');

    const preset = modelPresets[selectedModel];
    setLatency(preset.latency);
    setTokensPerSec(preset.tps);

    let currentLength = 0;
    const fullText = preset.output;

    const interval = setInterval(() => {
      if (currentLength < fullText.length) {
        currentLength += Math.min(Math.floor(Math.random() * 10 + 4), fullText.length - currentLength);
        setResponseOutput(fullText.slice(0, currentLength));
      } else {
        clearInterval(interval);
        setIsGenerating(false);
      }
    }, 15);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(responseOutput || modelPresets[selectedModel].output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-none border border-[#00D4FF] bg-[#000000] p-6 shadow-[6px_6px_0px_#00D4FF]">
      {/* Top Bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pb-6 border-b border-white/15">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center border border-[#00D4FF] bg-[#050508] text-[#00D4FF]">
            <Terminal className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-mono text-lg font-bold text-white">AI Neural Sandbox</h3>
            <p className="font-mono text-[10px] text-slate-400">REAL-TIME INFERENCE TESTBED</p>
          </div>
        </div>

        {/* Model Selector Tabs */}
        <div className="flex items-center gap-1 border border-white/20 bg-[#0A0A0F] p-1 font-mono">
          {Object.keys(modelPresets).map((model) => (
            <button
              key={model}
              onClick={() => {
                setSelectedModel(model);
                setResponseOutput('');
              }}
              data-cursor="target"
              className={`px-3 py-1.5 text-xs font-bold transition-all ${
                selectedModel === model
                  ? 'bg-[#00D4FF] text-black'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {model}
            </button>
          ))}
        </div>
      </div>

      {/* Input Prompt Box */}
      <div className="mt-6">
        <label className="mb-2 block font-mono text-xs text-slate-400">&gt; PROMPT_INPUT:</label>
        <div className="relative">
          <textarea
            value={promptInput}
            onChange={(e) => setPromptInput(e.target.value)}
            rows={3}
            className="w-full rounded-none border border-white/20 bg-[#050508] p-4 font-mono text-xs sm:text-sm text-white focus:border-[#00D4FF] focus:outline-none"
          />
          <button
            onClick={handleRunInference}
            disabled={isGenerating}
            data-cursor="target"
            className="sharp-button absolute bottom-4 right-4 flex items-center gap-2 px-4 py-2 text-xs"
          >
            {isGenerating ? (
              <RefreshCw className="h-4 w-4 animate-spin" />
            ) : (
              <Play className="h-4 w-4 fill-black" />
            )}
            <span>{isGenerating ? '> INFERRING...' : '> RUN_INFERENCE.SH'}</span>
          </button>
        </div>
      </div>

      {/* Output Console Window */}
      <div className="mt-6">
        <div className="flex items-center justify-between mb-2 font-mono text-xs text-slate-400">
          <div className="flex items-center gap-4">
            <span>&gt; RESPONSE_STREAM</span>
            <span className="text-[#00D4FF]">LATENCY: {latency}</span>
            <span className="text-[#7B61FF]">TPS: {tokensPerSec}</span>
          </div>

          <button
            onClick={handleCopy}
            data-cursor="target"
            className="flex items-center gap-1.5 text-slate-400 hover:text-[#00D4FF]"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-green-400" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? 'COPIED' : 'COPY'}</span>
          </button>
        </div>

        <div className="min-h-[160px] rounded-none border border-white/20 bg-[#050508] p-4 font-mono text-xs text-[#00D4FF] overflow-x-auto">
          <pre className="whitespace-pre-wrap leading-relaxed">
            {responseOutput || modelPresets[selectedModel].output}
          </pre>
        </div>
      </div>
    </div>
  );
};
