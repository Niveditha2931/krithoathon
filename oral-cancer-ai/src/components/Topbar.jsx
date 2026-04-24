import { motion } from 'framer-motion';
import { Search, Bell, ChevronDown } from 'lucide-react';

export default function Topbar({ title }) {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="fixed top-0 left-0 lg:left-64 right-0 z-30 flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4"
      style={{
        background: 'rgba(10,15,30,0.8)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}
    >
      <div>
        <h1 className="text-lg font-bold text-white">{title}</h1>
        <p className="text-xs text-white/40">{today}</p>
      </div>

      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
          <input
            placeholder="Search patients…"
            className="input-field pl-9 w-56 h-9 text-xs"
          />
        </div>

        {/* Notifications */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative w-9 h-9 rounded-xl glass-card flex items-center justify-center hover:border-neon-blue/30 transition-all"
        >
          <Bell size={16} className="text-white/60" />
          <span
            className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-xs flex items-center justify-center font-bold text-navy-900"
            style={{ background: '#ef4444', boxShadow: '0 0 8px rgba(239,68,68,0.6)' }}
          >
            3
          </span>
        </motion.button>

        {/* Profile */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="flex items-center gap-2 glass-card px-3 py-2 rounded-xl cursor-pointer hover:border-neon-blue/20 transition-all"
        >
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-neon-blue to-purple-600 flex items-center justify-center text-xs font-bold">
            AS
          </div>
          <span className="text-xs font-medium text-white/80">Dr. Sharma</span>
          <ChevronDown size={12} className="text-white/40" />
        </motion.div>
      </div>
    </motion.header>
  );
}
