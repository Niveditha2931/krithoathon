import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, ArrowUpRight, Activity, Calendar, ServerCrash } from 'lucide-react';
import Navbar from '../components/Navbar';
import PageWrapper from '../components/PageWrapper';
import { useAuth } from '../context/AuthContext';

function getRiskColor(val) {
  if (val >= 70) return 'text-red-600 bg-red-50 border-red-200';
  if (val >= 40) return 'text-amber-600 bg-amber-50 border-amber-200';
  return 'text-emerald-600 bg-emerald-50 border-emerald-200';
}

function getRiskBar(val) {
  if (val >= 70) return 'bg-red-500';
  if (val >= 40) return 'bg-amber-500';
  return 'bg-emerald-500';
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
};

export default function PatientHistoryPage() {
  const navigate = useNavigate();
  const { token, user } = useAuth();
  
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const res = await fetch('http://localhost:3001/api/patients', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) throw new Error('Failed to fetch patients');
        const data = await res.json();
        setPatients(data);
      } catch (err) {
        setError(err.message === 'Failed to fetch' 
          ? 'Cannot connect to backend server. Make sure PostgreSQL and the API are running.' 
          : err.message);
      } finally {
        setLoading(false);
      }
    };
    if (token) fetchPatients();
  }, [token]);

  const filtered = patients.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.patientId.toLowerCase().includes(search.toLowerCase());
    if (filter === 'All') return matchSearch;
    if (filter === 'High') return matchSearch && p.risk >= 70;
    if (filter === 'Medium') return matchSearch && p.risk >= 40 && p.risk < 70;
    if (filter === 'Low') return matchSearch && p.risk < 40;
    return matchSearch;
  });

  return (
    <PageWrapper>
      <div className="min-h-screen bg-surface-50">
        <Navbar />

        <main className="max-w-7xl mx-auto px-8 pt-28 pb-20">
          <motion.div variants={containerVariants} initial="hidden" animate="show">
            {/* Header */}
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
              <div>
                <h1 className="text-3xl font-black text-ink-900 mb-2">
                  {user ? `Dr. ${user.name.split(' ').pop()}'s Patients` : 'Patient Records'}
                </h1>
                <p className="text-ink-400 text-sm">Review past diagnoses and AI explanations.</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => navigate('/new-analysis')}
                className="btn-primary"
              >
                <Activity size={18} /> New Analysis
              </motion.button>
            </motion.div>

            {error && (
              <motion.div variants={itemVariants} className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 flex items-center gap-3">
                <ServerCrash className="text-red-600" />
                <div className="text-red-700 text-sm font-semibold">{error}</div>
              </motion.div>
            )}

            {/* Controls */}
            <motion.div variants={itemVariants} className="card p-4 mb-6 flex flex-col md:flex-row gap-4 justify-between items-center bg-white shadow-sm hover:shadow-md transition-shadow">
              <div className="flex bg-surface-100 p-1 rounded-xl">
                {['All', 'High', 'Medium', 'Low'].map(f => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                      filter === f ? 'bg-white text-brand-600 shadow-sm' : 'text-ink-500 hover:text-ink-900'
                    }`}
                  >
                    {f} Risk
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3 w-full md:w-auto">
                <div className="relative flex-1 md:w-64">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-300" />
                  <input
                    type="text"
                    placeholder="Search patients..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="field pl-9 py-2 text-sm transition-all focus:shadow-md"
                  />
                </div>
                <button className="btn-outline px-4 py-2 text-sm hover:bg-surface-50 transition-colors">
                  <Filter size={16} /> Filter
                </button>
              </div>
            </motion.div>

            {/* Table */}
            <motion.div variants={itemVariants} className="card overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-ink-100 bg-surface-50 text-xs font-bold text-ink-500 uppercase tracking-wider">
                      <th className="p-5 font-semibold">Patient</th>
                      <th className="p-5 font-semibold">Age</th>
                      <th className="p-5 font-semibold">Risk Level</th>
                      <th className="p-5 font-semibold">Date</th>
                      <th className="p-5 font-semibold">Status</th>
                      <th className="p-5 text-right font-semibold">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink-100 bg-white">
                    {loading ? (
                      <tr>
                        <td colSpan="6" className="p-12 text-center">
                          <div className="flex flex-col items-center justify-center gap-3">
                            <Activity className="text-brand-600 animate-spin" size={24} />
                            <span className="text-ink-400 font-medium">Loading your patients...</span>
                          </div>
                        </td>
                      </tr>
                    ) : filtered.length > 0 ? (
                      filtered.map((p, i) => (
                        <motion.tr
                          key={p.id || i}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.05 }}
                          whileHover={{ scale: 1.005, backgroundColor: '#F8FAFF' }}
                          className="group cursor-pointer border-l-4 border-transparent hover:border-brand-500 transition-all"
                          onClick={() => navigate('/results', { state: { patient: p } })}
                        >
                          <td className="p-5">
                            <div className="font-bold text-ink-900 group-hover:text-brand-700 transition-colors">{p.name}</div>
                            <div className="text-xs text-ink-400 mt-0.5">{p.patientId}</div>
                          </td>
                          <td className="p-5 text-sm font-medium text-ink-600">{p.age} yrs</td>
                          <td className="p-5">
                            <div className="flex items-center gap-3">
                              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${getRiskColor(p.risk)}`}>
                                <span className={`w-1.5 h-1.5 rounded-full ${getRiskBar(p.risk)}`} />
                                {p.risk >= 70 ? 'High' : p.risk >= 40 ? 'Medium' : 'Low'} · {p.risk}%
                              </span>
                              <div className="w-16 h-1.5 rounded-full bg-ink-100 hidden sm:block overflow-hidden">
                                <motion.div 
                                  initial={{ width: 0 }}
                                  animate={{ width: `${p.risk}%` }}
                                  transition={{ duration: 1, delay: 0.2 + (i * 0.1) }}
                                  className={`h-full rounded-full ${getRiskBar(p.risk)}`} 
                                />
                              </div>
                            </div>
                          </td>
                          <td className="p-5">
                            <div className="flex items-center gap-2 text-sm text-ink-500">
                              <Calendar size={14} /> {p.dateStr}
                            </div>
                          </td>
                          <td className="p-5">
                            <span className={`text-xs font-bold px-2 py-1 rounded-md ${
                              p.status === 'Review' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                            }`}>
                              {p.status}
                            </span>
                          </td>
                          <td className="p-5 text-right">
                            <button className="p-2 rounded-xl text-ink-400 group-hover:text-white group-hover:bg-brand-600 transition-colors shadow-sm">
                              <ArrowUpRight size={18} />
                            </button>
                          </td>
                        </motion.tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="p-12 text-center text-ink-400">
                          {error ? 'Could not load data.' : 'No patients found.'}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {!loading && (
                <div className="p-4 border-t border-ink-100 bg-surface-50 flex items-center justify-between text-sm text-ink-500">
                  <div>Showing {filtered.length} patients</div>
                  <div className="flex items-center gap-2">
                    <button className="px-3 py-1 rounded border border-ink-200 hover:bg-white transition-colors">Prev</button>
                    <button className="px-3 py-1 rounded border border-ink-200 hover:bg-white transition-colors">Next</button>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        </main>
      </div>
    </PageWrapper>
  );
}
