import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Filter, Search, ChevronRight, Clock, ArrowUpRight,
  Activity, Calendar, ChevronDown
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import PageWrapper from '../components/PageWrapper';

const ALL_PATIENTS = [
  { id: 'P-0041', name: 'Rahul Mehta', age: 52, risk: 'high', pct: 82, date: '2026-04-24', site: 'Tongue', status: 'Review' },
  { id: 'P-0040', name: 'Priya Singh', age: 45, risk: 'medium', pct: 54, date: '2026-04-24', site: 'Buccal Mucosa', status: 'Done' },
  { id: 'P-0039', name: 'Arun Kumar', age: 61, risk: 'high', pct: 76, date: '2026-04-23', site: 'Floor of Mouth', status: 'Review' },
  { id: 'P-0038', name: 'Lakshmi Nair', age: 38, risk: 'low', pct: 18, date: '2026-04-23', site: 'Lip', status: 'Done' },
  { id: 'P-0037', name: 'Vikram Joshi', age: 57, risk: 'medium', pct: 61, date: '2026-04-22', site: 'Palate', status: 'Done' },
  { id: 'P-0036', name: 'Sunita Rao', age: 49, risk: 'low', pct: 12, date: '2026-04-22', site: 'Gingiva', status: 'Done' },
  { id: 'P-0035', name: 'Deepak Sharma', age: 65, risk: 'high', pct: 91, date: '2026-04-21', site: 'Tongue', status: 'Done' },
  { id: 'P-0034', name: 'Meena Iyer', age: 41, risk: 'low', pct: 9, date: '2026-04-21', site: 'Buccal Mucosa', status: 'Done' },
  { id: 'P-0033', name: 'Sanjay Patil', age: 58, risk: 'medium', pct: 48, date: '2026-04-20', site: 'Floor of Mouth', status: 'Done' },
  { id: 'P-0032', name: 'Kavita Desai', age: 44, risk: 'low', pct: 22, date: '2026-04-20', site: 'Lip', status: 'Done' },
];

const RISK_COLORS = {
  high: { dot: '#ef4444', bg: 'rgba(239,68,68,0.1)', text: '#ef4444', border: 'rgba(239,68,68,0.3)' },
  medium: { dot: '#f59e0b', bg: 'rgba(245,158,11,0.1)', text: '#f59e0b', border: 'rgba(245,158,11,0.3)' },
  low: { dot: '#22c55e', bg: 'rgba(34,197,94,0.1)', text: '#22c55e', border: 'rgba(34,197,94,0.3)' },
};

function RiskBar({ pct, risk }) {
  const color = RISK_COLORS[risk].dot;
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="h-full rounded-full"
          style={{ background: color, boxShadow: `0 0 6px ${color}80` }}
        />
      </div>
      <span className="text-xs font-bold w-10 text-right" style={{ color }}>{pct}%</span>
    </div>
  );
}

export default function PatientHistoryPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [riskFilter, setRiskFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date');

  const filtered = ALL_PATIENTS
    .filter((p) => {
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.id.includes(search);
      const matchRisk = riskFilter === 'all' || p.risk === riskFilter;
      return matchSearch && matchRisk;
    })
    .sort((a, b) => {
      if (sortBy === 'risk') return b.pct - a.pct;
      if (sortBy === 'date') return new Date(b.date) - new Date(a.date);
      return 0;
    });

  const counts = {
    all: ALL_PATIENTS.length,
    high: ALL_PATIENTS.filter((p) => p.risk === 'high').length,
    medium: ALL_PATIENTS.filter((p) => p.risk === 'medium').length,
    low: ALL_PATIENTS.filter((p) => p.risk === 'low').length,
  };

  return (
    <PageWrapper>
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex-1 ml-64">
          <Topbar title="Patient History" />
          <main className="pt-24 px-8 pb-12">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <h2 className="text-2xl font-black text-white">Patient History</h2>
              <p className="text-sm text-white/40 mt-1">Track diagnoses, risk trends, and clinical history</p>
            </motion.div>

            {/* Risk filter tabs */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex items-center gap-3 mb-6"
            >
              {['all', 'high', 'medium', 'low'].map((r) => {
                const active = riskFilter === r;
                const col = r !== 'all' ? RISK_COLORS[r] : null;
                return (
                  <motion.button
                    key={r}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setRiskFilter(r)}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all"
                    style={{
                      background: active ? (col ? col.bg : 'rgba(0,212,255,0.1)') : 'rgba(255,255,255,0.04)',
                      color: active ? (col ? col.text : '#00d4ff') : 'rgba(255,255,255,0.4)',
                      border: `1px solid ${active ? (col ? col.border : 'rgba(0,212,255,0.3)') : 'transparent'}`,
                    }}
                  >
                    {col && <span className="w-2 h-2 rounded-full" style={{ background: col.dot }} />}
                    {r.charAt(0).toUpperCase() + r.slice(1)}
                    <span className="text-xs opacity-60">({counts[r]})</span>
                  </motion.button>
                );
              })}

              <div className="ml-auto flex items-center gap-3">
                {/* Search */}
                <div className="relative">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                  <input
                    placeholder="Search patients…"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="input-field pl-9 h-9 w-48 text-xs"
                  />
                </div>

                {/* Sort */}
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="input-field h-9 text-xs pr-8 appearance-none"
                    style={{ minWidth: '130px' }}
                  >
                    <option value="date" className="bg-navy-900">Sort by Date</option>
                    <option value="risk" className="bg-navy-900">Sort by Risk</option>
                  </select>
                  <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none" />
                </div>
              </div>
            </motion.div>

            {/* Table */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card overflow-hidden"
            >
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/5">
                      {['Patient', 'Age', 'Site', 'Risk Level', 'Risk Score', 'Date', 'Status', ''].map((h) => (
                        <th key={h} className="text-left px-6 py-4 text-xs font-semibold text-white/30 uppercase tracking-wider">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((p, i) => {
                      const col = RISK_COLORS[p.risk];
                      return (
                        <motion.tr
                          key={p.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.25 + i * 0.04 }}
                          className="border-b border-white/5 hover:bg-white/3 transition-colors group cursor-pointer"
                          onClick={() => navigate('/results')}
                        >
                          <td className="px-6 py-4">
                            <div className="text-sm font-semibold text-white">{p.name}</div>
                            <div className="text-xs font-mono text-white/30">{p.id}</div>
                          </td>
                          <td className="px-6 py-4 text-sm text-white/60">{p.age}y</td>
                          <td className="px-6 py-4 text-sm text-white/60">{p.site}</td>
                          <td className="px-6 py-4">
                            <span
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
                              style={{ background: col.bg, color: col.text, border: `1px solid ${col.border}` }}
                            >
                              <span className="w-1.5 h-1.5 rounded-full" style={{ background: col.dot }} />
                              {p.risk.charAt(0).toUpperCase() + p.risk.slice(1)}
                            </span>
                          </td>
                          <td className="px-6 py-4 min-w-[140px]">
                            <RiskBar pct={p.pct} risk={p.risk} />
                          </td>
                          <td className="px-6 py-4">
                            <span className="flex items-center gap-1.5 text-xs text-white/40">
                              <Calendar size={11} /> {p.date}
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
                      );
                    })}
                  </tbody>
                </table>
                {filtered.length === 0 && (
                  <div className="text-center py-16 text-white/30 text-sm">
                    No patients match your filters.
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between px-6 py-4 border-t border-white/5">
                <span className="text-xs text-white/30">{filtered.length} patients shown</span>
                <div className="flex items-center gap-2">
                  {[1, 2, 3].map((p) => (
                    <button
                      key={p}
                      className={`w-8 h-8 rounded-lg text-xs font-semibold transition-all ${p === 1 ? 'bg-neon-blue/20 text-neon-blue border border-neon-blue/30' : 'glass-card text-white/40 hover:text-white'}`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </main>
        </div>
      </div>
    </PageWrapper>
  );
}
