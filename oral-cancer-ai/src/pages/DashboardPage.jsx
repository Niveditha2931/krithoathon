import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Users, Activity, AlertTriangle, TrendingUp, PlusCircle,
  ChevronRight, Clock, ArrowUpRight
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import PageWrapper from '../components/PageWrapper';

const stats = [
  {
    label: 'Total Patients',
    value: '1,247',
    change: '+12%',
    icon: Users,
    color: '#00d4ff',
    glow: 'rgba(0,212,255,0.15)',
    bg: 'rgba(0,212,255,0.08)',
  },
  {
    label: 'Recent Analyses',
    value: '84',
    change: '+8%',
    icon: Activity,
    color: '#7c3aed',
    glow: 'rgba(124,58,237,0.15)',
    bg: 'rgba(124,58,237,0.08)',
  },
  {
    label: 'High Risk Alerts',
    value: '17',
    change: '+3',
    icon: AlertTriangle,
    color: '#ef4444',
    glow: 'rgba(239,68,68,0.3)',
    bg: 'rgba(239,68,68,0.1)',
    danger: true,
  },
  {
    label: 'Avg Confidence',
    value: '96.1%',
    change: '+1.4%',
    icon: TrendingUp,
    color: '#22c55e',
    glow: 'rgba(34,197,94,0.15)',
    bg: 'rgba(34,197,94,0.08)',
  },
];

const patients = [
  { id: 'P-0041', name: 'Rahul Mehta', age: 52, risk: 'high', riskPct: 82, date: '2 hrs ago', status: 'Review' },
  { id: 'P-0040', name: 'Priya Singh', age: 45, risk: 'medium', riskPct: 54, date: '5 hrs ago', status: 'Done' },
  { id: 'P-0039', name: 'Arun Kumar', age: 61, risk: 'high', riskPct: 76, date: 'Yesterday', status: 'Review' },
  { id: 'P-0038', name: 'Lakshmi Nair', age: 38, risk: 'low', riskPct: 18, date: 'Yesterday', status: 'Done' },
  { id: 'P-0037', name: 'Vikram Joshi', age: 57, risk: 'medium', riskPct: 61, date: '2 days ago', status: 'Done' },
  { id: 'P-0036', name: 'Sunita Rao', age: 49, risk: 'low', riskPct: 12, date: '3 days ago', status: 'Done' },
];

function StatCard({ stat, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className="glass-card p-6 relative overflow-hidden cursor-default"
      style={stat.danger ? { boxShadow: '0 0 20px rgba(239,68,68,0.15), inset 0 1px 0 rgba(255,255,255,0.1)', borderColor: 'rgba(239,68,68,0.2)' } : {}}
    >
      {stat.danger && (
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(circle at 80% 20%, rgba(239,68,68,0.08) 0%, transparent 60%)' }} />
      )}
      <div className="flex items-start justify-between mb-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{ background: stat.bg, boxShadow: `0 0 15px ${stat.glow}` }}
        >
          <stat.icon size={20} style={{ color: stat.color }} />
        </div>
        <span className="text-xs font-semibold text-green-400 bg-green-400/10 px-2 py-1 rounded-full">
          {stat.change}
        </span>
      </div>
      <div className="text-3xl font-black text-white mb-1" style={stat.danger ? { color: '#ef4444' } : {}}>
        {stat.value}
      </div>
      <div className="text-xs text-white/40">{stat.label}</div>
      {stat.danger && (
        <div className="absolute top-3 right-3">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-ping-slow" />
        </div>
      )}
    </motion.div>
  );
}

function RiskBadge({ risk, pct }) {
  const map = {
    high: { cls: 'risk-badge-high', dot: '#ef4444' },
    medium: { cls: 'risk-badge-medium', dot: '#f59e0b' },
    low: { cls: 'risk-badge-low', dot: '#22c55e' },
  };
  const { cls, dot } = map[risk];
  return (
    <span className={cls}>
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: dot }} />
      {risk.charAt(0).toUpperCase() + risk.slice(1)} · {pct}%
    </span>
  );
}

export default function DashboardPage() {
  const navigate = useNavigate();

  return (
    <PageWrapper>
      <div className="flex min-h-screen bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900">
        <Sidebar />
        <div className="flex-1 lg:ml-64">
          <Topbar title="Dashboard" />
          <main className="pt-24 px-4 sm:px-6 lg:px-8 pb-12">
            {/* Welcome */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-8"
            >
              <h2 className="text-2xl font-black text-white">Good evening, Dr. Sharma 👋</h2>
              <p className="text-sm text-white/40 mt-1">You have <span className="text-red-400 font-semibold">17 high-risk patients</span> requiring immediate review.</p>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
              {stats.map((s, i) => <StatCard key={s.label} stat={s} index={i} />)}
            </div>

            {/* Patients table */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="glass-card overflow-hidden"
            >
              <div className="flex items-center justify-between p-6 border-b border-white/5">
                <div>
                  <h3 className="font-bold text-white">Recent Patients</h3>
                  <p className="text-xs text-white/40 mt-0.5">Latest analyses across all clinicians</p>
                </div>
                <button
                  onClick={() => navigate('/patients')}
                  className="flex items-center gap-1 text-xs text-neon-blue hover:underline"
                >
                  View all <ChevronRight size={12} />
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/5">
                      {['Patient ID', 'Name', 'Age', 'Risk Level', 'Date', 'Status', ''].map((h) => (
                        <th key={h} className="text-left px-6 py-3 text-xs font-semibold text-white/30 uppercase tracking-wider">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {patients.map((p, i) => (
                      <motion.tr
                        key={p.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + i * 0.05 }}
                        className="border-b border-white/5 hover:bg-white/3 transition-colors group cursor-pointer"
                        onClick={() => navigate('/results')}
                      >
                        <td className="px-6 py-4 text-xs font-mono text-white/40">{p.id}</td>
                        <td className="px-6 py-4 text-sm font-semibold text-white">{p.name}</td>
                        <td className="px-6 py-4 text-sm text-white/60">{p.age} yrs</td>
                        <td className="px-6 py-4"><RiskBadge risk={p.risk} pct={p.riskPct} /></td>
                        <td className="px-6 py-4">
                          <span className="flex items-center gap-1.5 text-xs text-white/40">
                            <Clock size={11} />
                            {p.date}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`text-xs font-semibold px-2 py-1 rounded-full ${p.status === 'Review' ? 'bg-amber-500/20 text-amber-400' : 'bg-green-500/20 text-green-400'}`}>
                            {p.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <ArrowUpRight size={14} className="text-white/20 group-hover:text-neon-blue transition-colors" />
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </main>
        </div>

        {/* FAB */}
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.8, type: 'spring', stiffness: 200 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate('/new-analysis')}
          className="fixed bottom-8 right-8 flex items-center gap-2 btn-primary px-6 py-4 rounded-2xl z-50 text-sm font-bold"
        >
          <PlusCircle size={18} />
          New Analysis
        </motion.button>
      </div>
    </PageWrapper>
  );
}
