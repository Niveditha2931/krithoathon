import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Activity, BrainCircuit, ShieldCheck, Dna, Microscope } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

const STAGES = [
  { label: 'Preprocessing clinical data',   icon: '📋' },
  { label: 'Analyzing genomic markers',      icon: '🧬' },
  { label: 'Running image segmentation',     icon: '🖼️' },
  { label: 'Generating SHAP explanations',   icon: '📊' },
  { label: 'Synthesizing multimodal output', icon: '🔀' },
  { label: 'Finalizing diagnosis report',    icon: '✅' },
];

export default function ProcessingPage() {
  const navigate  = useNavigate();
  const [pct, setPct]           = useState(0);
  const [stageIdx, setStageIdx] = useState(0);

  useEffect(() => {
    const iv = setInterval(() => {
      setPct(p => {
        const next = p + 1.4;
        if (next >= 100) {
          clearInterval(iv);
          setTimeout(() => navigate('/results'), 500);
          return 100;
        }
        setStageIdx(Math.min(Math.floor((next / 100) * STAGES.length), STAGES.length - 1));
        return next;
      });
    }, 50);
    return () => clearInterval(iv);
  }, [navigate]);

  return (
    <PageWrapper>
      <div className="min-h-screen bg-gradient-to-br from-[#0B1F3A] via-[#0F172A] to-[#081426] relative overflow-hidden px-4 sm:px-8 py-10">
        <div className="absolute inset-0 pointer-events-none opacity-40" style={{ background: 'radial-gradient(circle at 25% 20%, rgba(37,99,235,0.35), transparent 35%), radial-gradient(circle at 80% 75%, rgba(34,211,238,0.15), transparent 40%)' }} />
        <div
          className="absolute inset-0 pointer-events-none opacity-15"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.10) 1px, transparent 1px)',
            backgroundSize: '38px 38px',
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto h-full rounded-[28px] border border-white/10 bg-white/[0.04] backdrop-blur-xl p-6 sm:p-8 lg:p-10 shadow-[0_20px_70px_rgba(4,10,23,0.55)]">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/35 bg-cyan-500/15 px-3 py-1 text-[11px] font-semibold text-cyan-100">
                <BrainCircuit size={12} /> AI Inference Runtime
              </div>

              <h1 className="mt-5 text-3xl sm:text-4xl font-black text-white leading-tight">
                Analyzing multimodal patient data...
              </h1>
              <p className="mt-3 text-sm text-white/65 max-w-xl">
                Clinical factors, genomic markers and oral imaging are being fused to generate explainable risk scoring.
              </p>

              <div className="mt-6 grid grid-cols-3 gap-3 max-w-md">
                {[
                  { icon: Dna, label: 'Genomics' },
                  { icon: Microscope, label: 'Imaging' },
                  { icon: ShieldCheck, label: 'Safety' },
                ].map((item) => (
                  <div key={item.label} className="rounded-2xl border border-white/15 bg-white/[0.03] px-3 py-3 text-center">
                    <item.icon size={16} className="mx-auto text-cyan-100 mb-1" />
                    <div className="text-[11px] font-semibold text-white/80">{item.label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <div className="mb-2 flex items-center justify-between text-xs text-white/65 font-medium">
                  <span>Inference Progress</span>
                  <span className="text-cyan-100 font-bold">{Math.round(pct)}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-300"
                    style={{ width: `${pct}%`, transition: 'width 0.1s linear' }}
                  />
                </div>
              </div>

              <div className="mt-6 space-y-2.5">
                {STAGES.map((s, i) => (
                  <motion.div
                    key={s.label}
                    animate={{ opacity: i <= stageIdx ? 1 : 0.35 }}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2"
                  >
                    <div className={`h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                      i < stageIdx
                        ? 'bg-emerald-500/20 text-emerald-100 border border-emerald-300/35'
                        : i === stageIdx
                          ? 'bg-blue-500/20 text-blue-100 border border-blue-300/35'
                          : 'bg-white/10 text-white/45 border border-white/15'
                    }`}>
                      {i < stageIdx ? 'OK' : i === stageIdx ? 'AI' : '...'}
                    </div>
                    <span className="text-sm text-white/85">{s.label}</span>
                    {i === stageIdx && <span className="ml-auto text-[11px] text-cyan-200 font-semibold">Running</span>}
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="relative mx-auto h-[340px] w-[340px] max-w-full">
                <motion.div
                  className="absolute inset-0 rounded-full border border-dashed border-cyan-300/25"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                />
                <motion.div
                  className="absolute inset-8 rounded-full border border-blue-300/30"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                />
                <div className="absolute inset-16 rounded-full border border-white/20 bg-gradient-to-br from-blue-500/35 to-cyan-400/20 backdrop-blur-xl flex items-center justify-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3.8, repeat: Infinity, ease: 'linear' }}
                  >
                    <Activity size={46} className="text-cyan-100" />
                  </motion.div>
                </div>
                <motion.div
                  className="absolute left-4 right-4 h-16 rounded-xl"
                  style={{
                    background: 'linear-gradient(180deg, rgba(34,211,238,0.18), transparent)',
                    top: '12%',
                  }}
                  animate={{ top: ['12%', '72%', '12%'] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
                />
              </div>
              <p className="text-center mt-4 text-xs text-white/60">Neural fusion and explainability synthesis active</p>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
