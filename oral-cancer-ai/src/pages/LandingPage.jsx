import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Brain, Eye, Shield, Activity, Zap, ChevronRight } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

const features = [
  {
    icon: Brain,
    title: 'Multimodal AI',
    desc: 'Fuses clinical data, genomics, and image analysis for holistic diagnosis.',
    color: 'from-blue-500 to-cyan-400',
    glow: 'rgba(0,212,255,0.2)',
  },
  {
    icon: Eye,
    title: 'Explainability',
    desc: 'Heatmaps, SHAP values, and feature importance make every decision transparent.',
    color: 'from-purple-500 to-pink-400',
    glow: 'rgba(124,58,237,0.2)',
  },
  {
    icon: Shield,
    title: 'Clinical Grade',
    desc: 'Validated against 50,000+ samples. Designed for real clinical workflows.',
    color: 'from-green-500 to-emerald-400',
    glow: 'rgba(34,197,94,0.2)',
  },
];

const stats = [
  { value: '97.3%', label: 'Sensitivity' },
  { value: '94.8%', label: 'Specificity' },
  { value: '50K+', label: 'Cases Trained' },
  { value: '<2s', label: 'Inference Time' },
];

function AIOrb() {
  return (
    <div className="relative w-80 h-80 flex items-center justify-center">
      {/* Outer glow rings */}
      <div className="absolute inset-0 rounded-full border border-neon-blue/10 animate-spin-slow" />
      <div
        className="absolute inset-4 rounded-full border border-neon-blue/15"
        style={{ animation: 'spin 12s linear infinite reverse' }}
      />
      <div className="absolute inset-8 rounded-full border border-purple-500/10 animate-spin-slow" />

      {/* Orbiting dots */}
      <div className="absolute inset-0 flex items-center justify-center">
        {[0, 60, 120, 180, 240, 300].map((deg, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full"
            style={{
              background: i % 2 === 0 ? '#00d4ff' : '#7c3aed',
              boxShadow: `0 0 8px ${i % 2 === 0 ? '#00d4ff' : '#7c3aed'}`,
              transform: `rotate(${deg}deg) translateX(120px)`,
              animation: `spin 10s linear infinite ${i % 2 === 0 ? '' : 'reverse'}`,
            }}
          />
        ))}
      </div>

      {/* Center core */}
      <div
        className="relative w-32 h-32 rounded-full flex items-center justify-center animate-float"
        style={{
          background: 'radial-gradient(circle, rgba(0,212,255,0.3) 0%, rgba(0,212,255,0.05) 60%, transparent 100%)',
          boxShadow: '0 0 60px rgba(0,212,255,0.4), 0 0 120px rgba(0,212,255,0.15)',
        }}
      >
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, rgba(0,212,255,0.8), rgba(124,58,237,0.6))',
            boxShadow: '0 0 30px rgba(0,212,255,0.5)',
          }}
        >
          <Activity size={36} className="text-white" strokeWidth={1.5} />
        </div>
      </div>

      {/* Scanning line */}
      <div
        className="absolute left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, #00d4ff, transparent)',
          animation: 'scan-line 3s linear infinite',
          opacity: 0.6,
        }}
      />
    </div>
  );
}

export default function LandingPage() {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <PageWrapper>
      <div className="min-h-screen bg-navy-900 bg-grid overflow-x-hidden">
        {/* Navbar */}
        <motion.nav
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4"
          style={{
            background: 'rgba(10,15,30,0.8)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(255,255,255,0.05)',
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #00d4ff, #0099cc)', boxShadow: '0 0 15px rgba(0,212,255,0.4)' }}
            >
              <Activity size={16} className="text-navy-900" strokeWidth={2.5} />
            </div>
            <span className="font-bold text-white">OralAI</span>
            <span className="text-xs text-white/30 font-medium px-2 py-0.5 rounded-full border border-white/10">v2.0</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#features" className="text-sm text-white/50 hover:text-white transition-colors">Features</a>
            <a href="#stats" className="text-sm text-white/50 hover:text-white transition-colors">Accuracy</a>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/login')}
              className="btn-primary text-xs px-4 py-2"
            >
              Sign In
            </motion.button>
          </div>
        </motion.nav>

        {/* Hero */}
        <section className="min-h-screen flex items-center justify-center relative pt-20">
          {/* Background blobs */}
          <div
            className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)', filter: 'blur(40px)' }}
          />
          <div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 70%)', filter: 'blur(40px)' }}
          />

          <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-16 items-center">
            {/* Text */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-8"
            >
              <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold" style={{ background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.2)', color: '#00d4ff' }}>
                <Zap size={12} fill="currentColor" />
                AI-Powered Medical Diagnosis
              </motion.div>

              <motion.h1 variants={itemVariants} className="text-5xl xl:text-6xl font-black leading-[1.1] tracking-tight">
                <span className="text-white">Explainable</span>{' '}
                <span className="text-gradient">Multimodal AI</span>
                <br />
                <span className="text-white">for Oral Cancer</span>
                <br />
                <span className="text-white">Diagnosis</span>
              </motion.h1>

              <motion.p variants={itemVariants} className="text-lg text-white/50 leading-relaxed max-w-lg">
                Accurate. Interpretable. Clinically reliable. Harness the power of deep learning to detect, explain, and act on oral cancer risk — in under 2 seconds.
              </motion.p>

              <motion.div variants={itemVariants} className="flex items-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate('/login')}
                  className="btn-primary gap-2 text-sm px-8 py-4"
                >
                  Start Analysis
                  <ArrowRight size={16} />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  onClick={() => navigate('/results')}
                  className="btn-ghost text-sm"
                >
                  View Demo Results
                  <ChevronRight size={14} />
                </motion.button>
              </motion.div>

              {/* Mini stats */}
              <motion.div variants={itemVariants} className="flex items-center gap-8 pt-4">
                {stats.slice(0, 3).map((s) => (
                  <div key={s.label}>
                    <div className="text-2xl font-black glow-text">{s.value}</div>
                    <div className="text-xs text-white/40">{s.label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* AI Orb */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
              className="flex items-center justify-center"
            >
              <AIOrb />
            </motion.div>
          </div>
        </section>

        {/* Stats bar */}
        <section id="stats" className="py-12 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className="text-4xl font-black text-gradient mb-1">{s.value}</div>
                  <div className="text-sm text-white/40">{s.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-24">
          <div className="max-w-7xl mx-auto px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-black text-white mb-4">
                Why <span className="text-gradient">OralAI</span>?
              </h2>
              <p className="text-white/40 max-w-xl mx-auto">
                Purpose-built for clinical environments. Every feature engineered for accuracy, trust, and speed.
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-3 gap-6">
              {features.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  whileHover={{ y: -8 }}
                  className="glass-card p-8 group"
                >
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-6`}
                    style={{ boxShadow: `0 0 20px ${f.glow}` }}
                  >
                    <f.icon size={24} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{f.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
                  <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-neon-blue opacity-0 group-hover:opacity-100 transition-all duration-300">
                    Learn more <ChevronRight size={12} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24">
          <div className="max-w-4xl mx-auto px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-16 neon-border"
            >
              <h2 className="text-5xl font-black text-white mb-6">
                Ready to <span className="text-gradient">diagnose</span>?
              </h2>
              <p className="text-white/50 mb-10 text-lg">
                Join 500+ clinicians who trust OralAI for early cancer detection.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/login')}
                className="btn-primary text-base px-12 py-5"
              >
                Get Started Free
                <ArrowRight size={18} />
              </motion.button>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 border-t border-white/5 text-center">
          <p className="text-white/20 text-xs">
            © 2026 OralAI Diagnostics · Built for clinical research · Not a substitute for professional medical advice
          </p>
        </footer>
      </div>
    </PageWrapper>
  );
}
