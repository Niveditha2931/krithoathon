import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Shield, Zap, Eye, Star, ChevronRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import PageWrapper from '../components/PageWrapper';

const features = [
  { icon: Zap,    title: 'Multimodal AI',        desc: 'Fuses clinical, genomic & imaging data for a complete diagnosis picture.' },
  { icon: Eye,    title: 'Visual Explainability', desc: 'GradCAM heatmaps and SHAP charts make every AI decision transparent.' },
  { icon: Shield, title: 'Clinically Validated',  desc: 'Trained on 50,000+ cases. 97.3% sensitivity across independent test sets.' },
];

const stats = [
  { n: '97.3%', label: 'Sensitivity' },
  { n: '94.8%', label: 'Specificity' },
  { n: '50K+',  label: 'Cases trained' },
  { n: '<2 s',  label: 'Per inference' },
];

const testimonials = [
  { name: 'Dr. Priya Nair', role: 'Oral Oncologist, AIIMS', text: 'OncoVision AI flagged a lesion my team initially dismissed. The heatmap overlay made the decision easy to communicate.' },
  { name: 'Dr. Arun Das', role: 'Maxillofacial Surgeon', text: 'The SHAP explanations are exactly what I need to justify referral decisions. Clinical-grade and lightning fast.' },
];

function MedicalIllustration() {
  return (
    <div className="relative w-full max-w-lg aspect-square mx-auto select-none pointer-events-none">
      {/* Outer rotating ring */}
      <div
        className="absolute inset-0 rounded-full border-2 border-dashed border-brand-200 animate-spin-slow"
      />
      {/* Mid ring */}
      <div
        className="absolute inset-8 rounded-full border border-brand-100"
        style={{ animation: 'spin 14s linear infinite reverse' }}
      />
      {/* Blue circle base */}
      <div className="absolute inset-16 rounded-full bg-brand-600 flex items-center justify-center animate-float shadow-blue-lg">
        {/* Mouth / oral cavity SVG */}
        <svg viewBox="0 0 120 80" className="w-36 h-24" fill="none">
          {/* Lips outline */}
          <path d="M10 40 Q30 20 60 18 Q90 20 110 40 Q90 60 60 62 Q30 60 10 40Z"
            fill="white" fillOpacity="0.15" stroke="white" strokeWidth="2"/>
          {/* Teeth row */}
          {[0,1,2,3,4,5].map(i => (
            <rect key={i} x={22 + i*14} y={30} width="11" height="15" rx="3"
              fill="white" fillOpacity="0.9"/>
          ))}
          {/* Gums */}
          <path d="M20 30 Q60 24 100 30" stroke="white" strokeWidth="2" strokeOpacity="0.4" fill="none"/>
          {/* AI scan line */}
          <motion.line
            x1="10" x2="110"
            stroke="#93C5FD" strokeWidth="1.5" strokeOpacity="0.8"
            initial={{ y1: 30, y2: 30 }}
            animate={{ y1: [30, 55, 30], y2: [30, 55, 30] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* Suspicious dot */}
          <motion.circle
            cx="72" cy="42"
            fill="#EF4444" fillOpacity="0.9"
            initial={{ r: 3, fillOpacity: 0.7 }}
            animate={{ r: [3, 5, 3], fillOpacity: [0.7, 1, 0.7] }}
            transition={{ duration: 1.4, repeat: Infinity }}
          />
        </svg>
      </div>

      {/* Floating info pills */}
      {[
        { x: '-left-4', y: 'top-1/4',    text: '97.3% Sensitivity', color: 'bg-white text-brand-700' },
        { x: '-right-4', y: 'top-1/3',   text: 'SHAP Explainable',  color: 'bg-brand-600 text-white' },
        { x: 'left-6',   y: 'bottom-8',  text: 'Multimodal AI',     color: 'bg-white text-ink-700' },
      ].map((p, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 + i * 0.2 }}
          className={`absolute ${p.x} ${p.y} ${p.color} px-3 py-1.5 rounded-full text-xs font-bold shadow-card whitespace-nowrap`}
        >
          {p.text}
        </motion.div>
      ))}

      {/* Corner dots */}
      {[
        'top-2 left-2', 'top-2 right-2', 'bottom-2 left-2', 'bottom-2 right-2'
      ].map((pos, i) => (
        <div key={i} className={`absolute ${pos} w-2 h-2 rounded-full bg-brand-300`} />
      ))}
    </div>
  );
}

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <PageWrapper>
      <div className="min-h-screen bg-white">
        <Navbar />

        {/* ── HERO ── */}
        <section className="relative min-h-screen flex items-center overflow-hidden bg-white bg-dot-pattern">
          {/* Blue accent blob */}
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-brand-600/5 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full bg-brand-300/10 blur-2xl pointer-events-none" />

          <div className="relative max-w-7xl mx-auto px-8 pt-28 pb-16 grid lg:grid-cols-2 gap-20 items-center">
            {/* Left — text */}
            <div className="space-y-8">
              <motion.div {...fade(0.1)} className="flex items-center gap-2">
                <span className="flex items-center gap-1.5 text-xs font-bold text-brand-600 bg-brand-50 border border-brand-200 px-3 py-1.5 rounded-full">
                  <Star size={11} fill="currentColor" /> AI-Powered Medical Platform
                </span>
              </motion.div>

              <motion.h1 {...fade(0.2)} className="text-hero text-ink-900 text-balance">
                Detect Oral Cancer.{' '}
                <span className="text-brand-600">Early.</span>
                <br />Accurately.
              </motion.h1>

              <motion.p {...fade(0.3)} className="text-lg text-ink-500 leading-relaxed max-w-md">
                Explainable multimodal AI that fuses clinical data, genomics, and oral imaging — giving you a diagnosis in under 2 seconds with full interpretability.
              </motion.p>

              <motion.div {...fade(0.4)} className="flex items-center gap-4 flex-wrap">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => navigate('/login')}
                  className="btn-primary px-8 py-4 text-base rounded-2xl"
                >
                  Start Free Analysis
                  <ArrowRight size={18} />
                </motion.button>
                <button
                  onClick={() => navigate('/results')}
                  className="flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-800 transition-colors"
                >
                  View Demo <ChevronRight size={15} />
                </button>
              </motion.div>

              {/* Trust bar */}
              <motion.div {...fade(0.5)} className="flex items-center gap-8 pt-4 border-t border-ink-100">
                {stats.map((s) => (
                  <div key={s.label}>
                    <div className="text-2xl font-black text-brand-600">{s.n}</div>
                    <div className="text-xs text-ink-400 font-medium">{s.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right — illustration */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <MedicalIllustration />
            </motion.div>
          </div>
        </section>

        {/* ── FEATURES ── */}
        <section id="features" className="py-28 bg-surface-50">
          <div className="max-w-7xl mx-auto px-8">
            <motion.div {...fade(0)} className="text-center mb-16">
              <div className="section-label mb-3">Why OncoVision AI</div>
              <h2 className="text-4xl font-black text-ink-900">
                Built for clinicians,<br />powered by science
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {features.map((f, i) => (
                <motion.div
                  key={f.title}
                  {...fade(i * 0.15)}
                  whileHover={{ y: -6 }}
                  className="card p-8 group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-brand-600 flex items-center justify-center mb-6 shadow-blue group-hover:scale-110 transition-transform duration-300">
                    <f.icon size={24} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-ink-900 mb-3">{f.title}</h3>
                  <p className="text-sm text-ink-500 leading-relaxed">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── STATS BANNER ── */}
        <section id="accuracy" className="py-20 bg-brand-600">
          <div className="max-w-7xl mx-auto px-8">
            <motion.div {...fade()} className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center text-white">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="text-5xl font-black mb-2">{s.n}</div>
                  <div className="text-brand-200 text-sm font-medium">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ── TESTIMONIALS ── */}
        <section className="py-28 bg-white">
          <div className="max-w-7xl mx-auto px-8">
            <motion.div {...fade()} className="text-center mb-16">
              <div className="section-label mb-3">Trusted by Clinicians</div>
              <h2 className="text-4xl font-black text-ink-900">What doctors say</h2>
            </motion.div>
            <div className="grid md:grid-cols-2 gap-6">
              {testimonials.map((t, i) => (
                <motion.div key={i} {...fade(i * 0.15)} className="card p-8">
                  <div className="flex gap-1 mb-5">
                    {[...Array(5)].map((_, j) => <Star key={j} size={14} className="text-amber-400 fill-amber-400" />)}
                  </div>
                  <p className="text-ink-600 leading-relaxed mb-6 italic">"{t.text}"</p>
                  <div>
                    <div className="font-bold text-ink-900">{t.name}</div>
                    <div className="text-xs text-ink-400 mt-0.5">{t.role}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-24 bg-surface-50">
          <div className="max-w-3xl mx-auto px-8">
            <motion.div {...fade()} className="card-blue p-16 text-center">
              <div className="section-label text-brand-200 mb-4">Get Started</div>
              <h2 className="text-4xl font-black text-white mb-4">Ready to diagnose?</h2>
              <p className="text-brand-200 mb-10 text-base">
                Join 500+ clinicians who rely on OncoVision AI for early detection.
              </p>
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 12px 40px rgba(0,0,0,0.25)' }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate('/login')}
                className="inline-flex items-center gap-2 px-10 py-4 rounded-2xl bg-white text-brand-700 font-bold text-base shadow-lg"
              >
                Start Free Analysis <ArrowRight size={18} />
              </motion.button>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-ink-100 py-8">
          <p className="text-center text-xs text-ink-400">
            © 2026 OncoVision AI · For clinical research use · Not a substitute for professional advice
          </p>
        </footer>
      </div>
    </PageWrapper>
  );

}