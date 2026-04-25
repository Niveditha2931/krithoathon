import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Activity } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ transparent = false, cta = true }) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className={`fixed top-0 inset-x-0 z-50 flex items-center justify-between px-8 py-4 ${
        transparent ? '' : 'bg-white/80 backdrop-blur-xl border-b border-ink-100/80'
      }`}
    >
      {/* Logo */}
      <button onClick={() => navigate('/')} className="flex items-center gap-2.5 group">
        <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center shadow-blue">
          <Activity size={18} className="text-white" strokeWidth={2.5} />
        </div>
        <span className="text-base font-black text-ink-900 tracking-tight">OncoVision AI</span>
        <span className="text-[10px] font-bold text-brand-600 border border-brand-200 bg-brand-50 px-1.5 py-0.5 rounded-md">
          v2
        </span>
      </button>

      {/* Links */}
      <div className="hidden md:flex items-center gap-8">
        {!user ? (
          <>
            <a href="#features" className="nav-link">Features</a>
            <a href="#accuracy" className="nav-link">Accuracy</a>
          </>
        ) : (
          <>
            <button onClick={() => navigate('/new-analysis')} className={`nav-link font-semibold transition-colors ${window.location.pathname === '/new-analysis' ? 'text-brand-600' : 'text-ink-600 hover:text-brand-600'}`}>
              New Analysis
            </button>
            <button onClick={() => navigate('/patients')} className={`nav-link font-semibold transition-colors ${window.location.pathname === '/patients' ? 'text-brand-600' : 'text-ink-600 hover:text-brand-600'}`}>
              My Patients
            </button>
          </>
        )}
      </div>

      {/* CTA */}
      {cta && (
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <span className="text-sm font-semibold text-ink-700 hidden sm:block">
                Dr. {user.name.split(' ').pop()}
              </span>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  logout();
                  navigate('/');
                }}
                className="btn-outline px-4 py-2 text-sm"
              >
                Sign Out
              </motion.button>
            </>
          ) : (
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => navigate('/login')}
              className="btn-primary px-5 py-2.5 text-sm"
            >
              Sign In
            </motion.button>
          )}
        </div>
      )}
    </motion.nav>
  );
}
