import { motion } from 'framer-motion';

export default function DataGlassCard({ title, value, unit, icon: Icon, metric, color = '#0891B2', children, className = '' }) {
  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: `0 20px 40px rgba(8, 145, 178, 0.15)` }}
      className={`relative overflow-hidden rounded-2xl backdrop-blur-xl bg-white/[0.08] border border-white/[0.15] p-6 transition-all duration-300 ${className}`}
      style={{
        background: 'linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.05) 100%)',
        boxShadow: '0 8px 32px rgba(31, 38, 135, 0.15), inset 0 1px 2px rgba(255,255,255,0.2)',
      }}
    >
      {/* Gradient overlay */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none"
        style={{ background: `radial-gradient(circle at 80% 20%, ${color}40, transparent 60%)` }}
      />

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          {Icon && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="w-12 h-12 rounded-xl flex items-center justify-center backdrop-blur-md"
              style={{
                background: `${color}15`,
                border: `1px solid ${color}30`,
              }}
            >
              <Icon size={24} style={{ color }} />
            </motion.div>
          )}
          {metric && (
            <span className="text-xs font-semibold text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full border border-emerald-400/20">
              {metric}
            </span>
          )}
        </div>

        {/* Title */}
        {title && (
          <p className="text-sm font-medium text-white/60 mb-2">{title}</p>
        )}

        {/* Value */}
        {value && (
          <div className="flex items-baseline gap-2 mb-4">
            <span 
              className="text-3xl font-bold"
              style={{ color }}
            >
              {value}
            </span>
            {unit && (
              <span className="text-sm text-white/40">{unit}</span>
            )}
          </div>
        )}

        {/* Children content */}
        {children && (
          <div className="mt-4">
            {children}
          </div>
        )}
      </div>

      {/* Bottom accent line */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-1"
        style={{
          background: `linear-gradient(90deg, ${color}40, ${color}00)`,
        }}
      />
    </motion.div>
  );
}
