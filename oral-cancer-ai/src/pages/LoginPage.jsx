import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight, Activity, Stethoscope, Lock, Mail } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

export default function LoginPage() {
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });
  const [focused, setFocused] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => navigate('/dashboard'), 1600);
  };

  return (
    <PageWrapper>
      <div
        className="min-h-screen flex items-center justify-center bg-grid"
        style={{
          background: 'radial-gradient(ellipse at 30% 50%, rgba(0,212,255,0.08) 0%, transparent 60%), radial-gradient(ellipse at 70% 20%, rgba(124,58,237,0.06) 0%, transparent 50%), #0a0f1e',
        }}
      >
        {/* Background blobs */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-20 left-20 w-72 h-72 rounded-full" style={{ background: 'radial-gradient(circle, rgba(0,212,255,0.05) 0%, transparent 70%)' }} />
          <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full" style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.05) 0%, transparent 70%)' }} />
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="relative w-full max-w-md mx-4"
        >
          {/* Card */}
          <div className="glass-card p-10">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-10">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #00d4ff, #0099cc)', boxShadow: '0 0 25px rgba(0,212,255,0.5)' }}
              >
                <Stethoscope size={22} className="text-navy-900" strokeWidth={2.5} />
              </div>
              <div>
                <div className="text-xl font-black text-white">OralAI</div>
                <div className="text-xs text-white/40">Clinical Diagnosis Platform</div>
              </div>
            </div>

            <h2 className="text-2xl font-black text-white mb-2">Welcome back</h2>
            <p className="text-sm text-white/40 mb-8">Sign in to your clinical account</p>

            {/* Doctor badge */}
            <div className="flex items-center gap-3 glass-card p-4 mb-8 border border-neon-blue/20">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.2)' }}
              >
                <Stethoscope size={18} className="text-neon-blue" />
              </div>
              <div>
                <div className="text-sm font-semibold text-white">Doctor / Clinician</div>
                <div className="text-xs text-white/40">Full access to diagnosis tools</div>
              </div>
              <div className="ml-auto w-5 h-5 rounded-full border-2 border-neon-blue flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-neon-blue" />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div className="relative">
                <Mail
                  size={15}
                  className="absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-200"
                  style={{ color: focused === 'email' ? '#00d4ff' : 'rgba(255,255,255,0.3)' }}
                />
                <input
                  type="email"
                  placeholder="doctor@hospital.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  onFocus={() => setFocused('email')}
                  onBlur={() => setFocused('')}
                  className="input-field pl-11"
                  required
                />
              </div>

              {/* Password */}
              <div className="relative">
                <Lock
                  size={15}
                  className="absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-200"
                  style={{ color: focused === 'password' ? '#00d4ff' : 'rgba(255,255,255,0.3)' }}
                />
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  onFocus={() => setFocused('password')}
                  onBlur={() => setFocused('')}
                  className="input-field pl-11 pr-11"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                >
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-xs text-white/40 cursor-pointer">
                  <input type="checkbox" className="w-3 h-3 rounded" />
                  Remember me
                </label>
                <button type="button" className="text-xs text-neon-blue hover:underline">
                  Forgot password?
                </button>
              </div>

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: loading ? 1 : 1.02 }}
                whileTap={{ scale: loading ? 1 : 0.98 }}
                className="btn-primary w-full justify-center py-4 text-sm"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                    </svg>
                    Authenticating…
                  </span>
                ) : (
                  <>
                    Sign In
                    <ArrowRight size={16} />
                  </>
                )}
              </motion.button>
            </form>

            <p className="text-center text-xs text-white/30 mt-6">
              Need access?{' '}
              <button className="text-neon-blue hover:underline">Contact your administrator</button>
            </p>
          </div>

          {/* Back to home */}
          <motion.button
            onClick={() => navigate('/')}
            whileHover={{ x: -4 }}
            className="flex items-center gap-2 text-xs text-white/30 hover:text-white/60 transition-colors mx-auto mt-6"
          >
            ← Back to home
          </motion.button>
        </motion.div>
      </div>
    </PageWrapper>
  );
}
