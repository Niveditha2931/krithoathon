import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import PageWrapper from '../components/PageWrapper';

const STAGES = [
  'Preprocessing clinical data…',
  'Analyzing genomic markers…',
  'Running image segmentation…',
  'Generating SHAP explanations…',
  'Synthesizing multimodal features…',
  'Finalizing diagnosis…',
];

export default function ProcessingPage() {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [stageIdx, setStageIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = p + 1.5;
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(() => navigate('/results'), 600);
          return 100;
        }
        setStageIdx(Math.min(Math.floor((next / 100) * STAGES.length), STAGES.length - 1));
        return next;
      });
    }, 50);
    return () => clearInterval(interval);
  }, [navigate]);

  return (
    <PageWrapper>
      <div
        className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(0,212,255,0.06) 0%, transparent 60%), #04070f',
        }}
      >
        {/* Background grid */}
        <div className="absolute inset-0 bg-grid opacity-30" />

        {/* Animated rings */}
        <div className="absolute flex items-center justify-center inset-0 pointer-events-none">
          {[200, 280, 360, 440].map((size, i) => (
            <motion.div
              key={size}
              className="absolute rounded-full border border-neon-blue/10"
              style={{ width: size, height: size }}
              animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.1, 0.3] }}
              transition={{ duration: 3 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
            />
          ))}
        </div>

        {/* Center animation */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          className="absolute w-48 h-48 rounded-full"
          style={{
            background: 'conic-gradient(from 0deg, transparent, rgba(0,212,255,0.3), transparent)',
          }}
        />

        <div className="relative z-10 flex flex-col items-center gap-10 max-w-md text-center px-8">
          {/* Core orb */}
          <motion.div
            animate={{
              boxShadow: [
                '0 0 40px rgba(0,212,255,0.4)',
                '0 0 80px rgba(0,212,255,0.8)',
                '0 0 40px rgba(0,212,255,0.4)',
              ],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-28 h-28 rounded-full flex items-center justify-center"
            style={{
              background: 'radial-gradient(circle, rgba(0,212,255,0.3) 0%, rgba(0,100,200,0.1) 60%, transparent 100%)',
              border: '2px solid rgba(0,212,255,0.4)',
            }}
          >
            <svg className="animate-spin w-16 h-16" viewBox="0 0 64 64" fill="none">
              <circle cx="32" cy="32" r="28" stroke="rgba(0,212,255,0.2)" strokeWidth="2" />
              <path d="M32 4 A28 28 0 0 1 60 32" stroke="#00d4ff" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </motion.div>

          <div>
            <h1 className="text-3xl font-black text-white mb-3">
              Analyzing <span className="text-gradient">multimodal data</span>…
            </h1>
            <motion.p
              key={stageIdx}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="text-sm text-neon-blue"
            >
              {STAGES[stageIdx]}
            </motion.p>
          </div>

          {/* Progress bar */}
          <div className="w-full">
            <div className="flex justify-between text-xs text-white/30 mb-2">
              <span>Processing</span>
              <span className="font-bold text-neon-blue">{Math.round(progress)}%</span>
            </div>
            <div className="h-2 rounded-full bg-white/5 overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{
                  width: `${progress}%`,
                  background: 'linear-gradient(90deg, #00d4ff, #7c3aed)',
                  boxShadow: '0 0 10px rgba(0,212,255,0.6)',
                  transition: 'width 0.1s linear',
                }}
              />
            </div>
          </div>

          {/* Stage list */}
          <div className="w-full space-y-2">
            {STAGES.map((s, i) => (
              <motion.div
                key={s}
                initial={{ opacity: 0 }}
                animate={{ opacity: i <= stageIdx ? 1 : 0.2 }}
                className="flex items-center gap-3 text-xs"
              >
                <div
                  className="w-4 h-4 rounded-full flex-shrink-0 flex items-center justify-center"
                  style={{
                    background: i < stageIdx ? '#22c55e' : i === stageIdx ? '#00d4ff' : 'rgba(255,255,255,0.1)',
                    boxShadow: i === stageIdx ? '0 0 8px rgba(0,212,255,0.6)' : 'none',
                  }}
                >
                  {i < stageIdx ? (
                    <svg viewBox="0 0 12 12" className="w-2.5 h-2.5" fill="none">
                      <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : i === stageIdx ? (
                    <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  ) : null}
                </div>
                <span style={{ color: i <= stageIdx ? '#ffffff' : 'rgba(255,255,255,0.3)' }}>{s}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
