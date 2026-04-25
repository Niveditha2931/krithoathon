import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Users, PlusCircle, FileText, Settings,
  Activity, LogOut, Stethoscope, ChevronRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: PlusCircle, label: 'New Analysis', path: '/new-analysis' },
  { icon: Users, label: 'Patients', path: '/patients' },
  { icon: FileText, label: 'Reports', path: '/results' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  return (
    <motion.aside
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="fixed left-0 top-0 h-screen w-64 z-40 hidden lg:flex flex-col"
      style={{
        background: 'linear-gradient(180deg, rgba(10,15,30,0.98) 0%, rgba(13,20,40,0.98) 100%)',
        borderRight: '1px solid rgba(255,255,255,0.06)',
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Logo */}
      <div className="p-6 flex items-center gap-3 border-b border-white/5">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, #00d4ff, #0099cc)',
            boxShadow: '0 0 20px rgba(0,212,255,0.4)',
          }}
        >
          <Stethoscope size={20} className="text-navy-900" strokeWidth={2.5} />
        </div>
        <div>
          <div className="text-sm font-bold text-white">OncoVision AI</div>
          <div className="text-xs text-white/40">Diagnosis System</div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const active = location.pathname === item.path;
          return (
            <motion.button
              key={item.path}
              onClick={() => navigate(item.path)}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.97 }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                active ? 'nav-item-active' : 'nav-item'
              }`}
            >
              <item.icon size={18} />
              <span className="flex-1 text-left">{item.label}</span>
              {active && <ChevronRight size={14} className="text-neon-blue/60" />}
            </motion.button>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="p-4 border-t border-white/5">
        <div className="glass-card p-3 flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-neon-blue to-purple-600 flex items-center justify-center text-xs font-bold text-white uppercase">
            {user?.name ? user.name.slice(0, 2) : 'Dr'}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-semibold text-white truncate">{user?.name ? `Dr. ${user.name}` : 'Doctor'}</div>
            <div className="text-xs text-white/40 truncate flex items-center gap-1">
              <Activity size={10} className="text-green-400" />
              <span>Online</span>
            </div>
          </div>
        </div>
        <button
          onClick={() => {
            logout();
            navigate('/login');
          }}
          className="w-full flex items-center gap-2 px-4 py-2 rounded-xl text-xs text-white/40 hover:text-white/70 hover:bg-white/5 transition-all duration-200"
        >
          <LogOut size={14} />
          Sign out
        </button>
      </div>
    </motion.aside>
  );
}
