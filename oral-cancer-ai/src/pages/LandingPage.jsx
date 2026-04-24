import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import {
  ArrowRight, CheckCircle2, Zap, Brain, Shield, Microscope,
  BarChart3, Lock, Users, TrendingUp, Stethoscope, Activity
} from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

const features = [
  {
    icon: Brain,
    title: 'Multimodal AI',
    desc: 'Fuses clinical data, genomics, and image analysis for holistic diagnosis.',
    color: '#0891B2',
  },
  {
    icon: Microscope,
    title: 'Explainability',
    desc: 'SHAP-based feature importance and Grad-CAM heatmaps for interpretable predictions.',
    color: '#7C3AED',
  },
  {
    icon: Shield,
    title: 'Clinical Grade',
    desc: '98.7% accuracy validated against 50,000+ cases. Designed for real workflows.',
    color: '#10B981',
  },
  {
    icon: BarChart3,
    title: 'Data Glass Cards',
    desc: 'Glassmorphism design makes complex medical data intuitive and accessible.',
    color: '#F59E0B',
  },
  {
    icon: Lock,
    title: 'HIPAA Compliant',
    desc: 'Enterprise-grade security with end-to-end encryption for patient data.',
    color: '#E11D48',
  },
  {
    icon: Users,
    title: 'Human-in-the-Loop',
    desc: 'Clinician feedback integration ensures AI aligns with expert judgment.',
    color: '#06B6D4',
  },
];

const stats = [
  { value: '98.7%', label: 'Accuracy', icon: CheckCircle2 },
  { value: '50K+', label: 'Cases Trained', icon: Activity },
  { value: '<2s', label: 'Inference', icon: Zap },
  { value: '1K+', label: 'Clinicians', icon: Stethoscope },
];

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <PageWrapper>
      <div className="min-h-screen bg-navy-950 text-white overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 pointer-events-none">
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse at 20% 50%, rgba(8, 145, 178, 0.1) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(124, 58, 237, 0.08) 0%, transparent 50%)',
          }} />
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-blue-500/10 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-purple-500/10 to-transparent rounded-full blur-3xl" />
        </div>

        {/* Navigation */}
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 flex items-center justify-between px-8 py-6 border-b border-white/5 backdrop-blur-md"
        >
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-400 to-cyan-300 flex items-center justify-center">
              <Microscope size={24} className="text-navy-950" />
            </div>
            <span className="text-xl font-black text-white">KR0468</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/login')}
              className="px-6 py-2 rounded-lg text-sm font-semibold text-white/70 hover:text-white transition-colors"
            >
              Sign In
            </button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/login')}
              className="px-6 py-2 rounded-lg text-sm font-semibold text-navy-950 bg-gradient-to-r from-blue-400 to-cyan-300 hover:shadow-lg transition-all"
            >
              Get Started
            </motion.button>
          </div>
        </motion.nav>

        {/* Hero Section */}
        <section className="relative z-10 px-8 py-20 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-400/10 border border-blue-400/20 mb-6">
              <Zap size={14} className="text-blue-400" />
              <span className="text-xs font-semibold text-blue-300">Clinical Trust Design</span>
            </div>

            <h1 className="text-6xl md:text-7xl font-black mb-6 leading-tight">
              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
                Multimodal Oral Cancer
              </span>
              <br />
              <span className="text-white">Clinical Analysis</span>
            </h1>

            <p className="text-xl text-white/60 mb-8 max-w-2xl mx-auto leading-relaxed">
              KR0468 combines intraoral imaging, histopathology analysis, and genomic data with explainable AI to deliver clinical-grade diagnosis with 98.7% accuracy.
            </p>

            <div className="flex items-center justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/dashboard')}
                className="flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-navy-950 bg-gradient-to-r from-blue-400 to-cyan-300 hover:shadow-lg hover:shadow-blue-400/40 transition-all"
              >
                Launch Platform <ArrowRight size={18} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-white border border-white/20 hover:border-blue-400/50 hover:bg-blue-400/5 transition-all"
              >
                View Results
              </motion.button>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-16 grid md:grid-cols-4 gap-6"
          >
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -4 }}
                className="p-6 rounded-xl backdrop-blur-md border border-white/10 hover:border-white/20 transition-all"
                style={{
                  background: 'linear-gradient(135deg, rgba(8, 145, 178, 0.1) 0%, rgba(124, 58, 237, 0.05) 100%)',
                }}
              >
                <div className="flex items-center justify-between mb-3">
                  <stat.icon size={20} className="text-blue-400" />
                  <span className="text-xs px-2 py-1 rounded-full bg-green-400/20 text-green-300">Live</span>
                </div>
                <p className="text-3xl font-bold text-blue-400 mb-2">{stat.value}</p>
                <p className="text-sm text-white/60">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Features Section */}
        <section className="relative z-10 px-8 py-20 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-black mb-4">Why KR0468?</h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              Purpose-built for clinical environments with enterprise-grade design
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -8 }}
                className="p-6 rounded-2xl backdrop-blur-md border border-white/10 hover:border-white/20 transition-all group"
                style={{
                  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 100%)',
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{
                    background: `${feature.color}15`,
                    color: feature.color,
                  }}
                >
                  <feature.icon size={24} />
                </div>
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-sm text-white/60">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative z-10 px-8 py-20 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl overflow-hidden border border-blue-400/20 p-12 text-center"
            style={{
              background: 'linear-gradient(135deg, rgba(8, 145, 178, 0.15) 0%, rgba(124, 58, 237, 0.08) 100%)',
              boxShadow: '0 20px 60px rgba(8, 145, 178, 0.1)',
            }}
          >
            <h2 className="text-4xl font-black mb-4">Ready to Transform Diagnostics?</h2>
            <p className="text-lg text-white/70 mb-8 max-w-2xl mx-auto">
              Join leading hospitals using AI-powered oral cancer analysis for better patient outcomes.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/login')}
              className="flex items-center gap-2 mx-auto px-8 py-4 rounded-xl font-bold text-navy-950 bg-white hover:shadow-lg transition-all"
            >
              Start Your Free Trial <ArrowRight size={18} />
            </motion.button>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="relative z-10 border-t border-white/5 backdrop-blur-md py-8 px-8 mt-20">
          <div className="max-w-7xl mx-auto flex items-center justify-between text-sm text-white/40">
            <p>© 2026 KR0468. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
        </footer>
      </div>
    </PageWrapper>
  );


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