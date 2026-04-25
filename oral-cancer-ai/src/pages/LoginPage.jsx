import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight, Activity, Stethoscope, Mail, Lock, User as UserIcon } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const endpoint = isSignUp ? '/api/auth/signup' : '/api/auth/login';
      const payload = isSignUp ? { name, email, password } : { email, password };
      
      const res = await fetch(`http://localhost:3001${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Authentication failed');
      }

      // Save token and user
      login(data.token, data.user);
      
      // Navigate to patient history page as requested by user
      navigate('/patients');
      
    } catch (err) {
      setError(err.message === 'Failed to fetch' 
        ? 'Backend server is not running on port 3001. Please start it.'
        : err.message);
      setLoading(false);
    }
  };

  return (
    <PageWrapper>
      <div className="min-h-screen flex">
        {/* ── LEFT PANEL (blue, MediCare-style) ── */}
        <motion.div
          initial={{ x: -60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:flex lg:w-[45%] bg-brand-600 flex-col justify-between p-12 relative overflow-hidden"
        >
          {/* Background pattern */}
          <div className="absolute inset-0 bg-grid-blue opacity-30 pointer-events-none" />
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-brand-500/40 blur-2xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full bg-brand-800/30 blur-3xl pointer-events-none" />

          {/* Logo */}
          <div className="relative flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
              <Activity size={22} className="text-white" strokeWidth={2.5} />
            </div>
            <div>
              <div className="text-lg font-black text-white">OncoVision AI</div>
              <div className="text-brand-200 text-xs">Clinical Diagnosis Platform</div>
            </div>
          </div>

          {/* Main illustration + tagline */}
          <div className="relative flex-1 flex flex-col items-center justify-center text-center px-4 py-16">
            <div className="relative mb-10 animate-float">
              <div className="w-40 h-40 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
                <div className="w-28 h-28 rounded-full bg-white/15 flex items-center justify-center border border-white/20">
                  <Stethoscope size={52} className="text-white" strokeWidth={1.5} />
                </div>
              </div>
              {[1, 2].map(i => (
                <div
                  key={i}
                  className="absolute inset-0 rounded-full border border-white/20"
                  style={{ animation: `pulseRing ${1.6 + i * 0.4}s ease-in-out infinite`, animationDelay: `${i * 0.3}s` }}
                />
              ))}
            </div>

            <h2 className="text-3xl font-black text-white mb-4 leading-tight">
              We are always<br />focused on your<br />health.
            </h2>
            <p className="text-brand-200 text-sm leading-relaxed max-w-xs">
              AI-powered oral cancer screening that clinicians trust for speed, accuracy, and clear explanations.
            </p>
          </div>

          <div className="relative flex items-center gap-3">
            {['97.3% Sensitivity', '94.8% Specificity', '< 2s Inference'].map((t) => (
              <span key={t} className="text-xs font-semibold text-white/80 bg-white/10 px-3 py-1.5 rounded-full border border-white/20">
                {t}
              </span>
            ))}
          </div>
        </motion.div>

        {/* ── RIGHT PANEL (white form) ── */}
        <motion.div
          initial={{ x: 60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 bg-white flex flex-col items-center justify-center px-8 py-16"
        >
          <div className="absolute top-6 right-8 flex items-center gap-4">
            <span className="text-xs text-ink-400">English (US)</span>
          </div>

          <div className="w-full max-w-md">
            {/* Header */}
            <div className="mb-10">
              <motion.div
                key={isSignUp ? 'signup' : 'signin'}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <p className="section-label mb-3">{isSignUp ? 'Join OncoVision AI' : 'Welcome back'}</p>
                <h1 className="text-3xl font-black text-ink-900">
                  {isSignUp ? 'Create Doctor Account' : 'Sign In to OncoVision AI'}
                </h1>
                <p className="text-ink-400 text-sm mt-2">
                  {isSignUp ? 'Set up your clinical account to start diagnosing' : 'Enter your credentials to access the diagnosis platform'}
                </p>
              </motion.div>
            </div>

            {error && (
              <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm font-medium">
                {error}
              </div>
            )}

            {/* Form */}
            <motion.form
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              <AnimatePresence>
                {isSignUp && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="pb-4">
                      <label className="field-label">Full Name (Dr.)</label>
                      <div className="relative">
                        <UserIcon size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-300" />
                        <input
                          type="text"
                          placeholder="Dr. Aanya Sharma"
                          value={name}
                          onChange={e => setName(e.target.value)}
                          className="field pl-11"
                          required={isSignUp}
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Email */}
              <div>
                <label className="field-label">Email Address</label>
                <div className="relative">
                  <Mail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-300" />
                  <input
                    type="email"
                    placeholder="doctor@hospital.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="field pl-11"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="field-label">Password</label>
                  {!isSignUp && (
                    <button type="button" className="text-xs text-brand-600 font-semibold hover:text-brand-800">
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-300" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="field pl-11 pr-11"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-ink-300 hover:text-ink-600 transition-colors"
                  >
                    {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: loading ? 1 : 1.02 }}
                whileTap={{ scale: loading ? 1 : 0.98 }}
                className="btn-primary w-full py-4 text-base rounded-2xl mt-4"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.3)" strokeWidth="3"/>
                      <path d="M12 2a10 10 0 0 1 10 10" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                    </svg>
                    Processing…
                  </span>
                ) : (
                  <>{isSignUp ? 'Create Account' : 'Sign In'} <ArrowRight size={18} /></>
                )}
              </motion.button>
            </motion.form>

            {/* Toggle Sign In / Sign Up */}
            <p className="text-center text-sm text-ink-400 mt-6">
              {isSignUp ? 'Already have an account?' : 'Need an account?'}
              {' '}
              <button
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-brand-600 font-semibold hover:text-brand-800"
              >
                {isSignUp ? 'Sign In' : 'Sign Up Here'}
              </button>
            </p>

            {/* Back */}
            <motion.button
              onClick={() => navigate('/')}
              whileHover={{ x: -4 }}
              className="flex items-center gap-1.5 text-xs text-ink-400 hover:text-ink-700 transition-colors mx-auto mt-8"
            >
              ← Back to home
            </motion.button>
          </div>
        </motion.div>
      </div>
    </PageWrapper>
  );
}
