import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { ShieldAlert, Zap } from 'lucide-react';

const KONAMI_CODE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a'
];

export const KonamiEasterEgg = () => {
  const [inputSequence, setInputSequence] = useState([]);
  const [isActive, setIsActive] = useState(false);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      const expectedKey = KONAMI_CODE[inputSequence.length];

      if (key === expectedKey || key.toLowerCase() === expectedKey?.toLowerCase()) {
        const nextSequence = [...inputSequence, key];
        setInputSequence(nextSequence);

        if (nextSequence.length === KONAMI_CODE.length) {
          triggerNeuralOverride();
          setInputSequence([]);
        }
      } else {
        setInputSequence([]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inputSequence]);

  const triggerNeuralOverride = () => {
    const newState = !isActive;
    setIsActive(newState);
    setShowToast(true);

    if (newState) {
      document.body.classList.add('neural-override');
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#7B61FF', '#FF00E5', '#00D4FF']
      });
    } else {
      document.body.classList.remove('neural-override');
    }

    setTimeout(() => setShowToast(false), 5000);
  };

  return (
    <>
      {showToast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl border border-[#7B61FF] bg-[#0D061A]/90 px-5 py-4 text-white shadow-[0_0_30px_rgba(123,97,255,0.4)] backdrop-blur-xl animate-bounce">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#7B61FF]/20 text-[#FF00E5]">
            <Zap className="h-6 w-6" />
          </div>
          <div>
            <h4 className="font-display font-bold text-[#FF00E5]">
              {isActive ? 'NEURAL OVERRIDE ACTIVATED' : 'STANDARD PROTOCOL RESTORED'}
            </h4>
            <p className="font-mono text-xs text-slate-300">
              {isActive
                ? 'Quantum frequency unlocked. Theme shifted.'
                : 'Default cyber-neural palette reset.'}
            </p>
          </div>
        </div>
      )}
    </>
  );
};
