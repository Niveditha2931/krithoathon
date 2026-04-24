import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Activity, AlertTriangle, Download, ChevronRight,
  Eye, Bot, User, Stethoscope, Clock, ShieldCheck
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import Navbar from '../components/Navbar';
import PageWrapper from '../components/PageWrapper';

/* ── SHAP Data ── */
const shapData = [
  { feature: 'Tobacco Use',         val: 0.85 },
  { feature: 'Lesion Size (18mm)',  val: 0.62 },
  { feature: 'TP53 Mutation',       val: 0.55 },
  { feature: 'Erythroplakia',       val: 0.42 },
  { feature: 'Duration > 3mo',      val: 0.31 },
  { feature: 'Age',                 val: 0.18 },
  { feature: 'Non-smoker',          val: -0.22 },
  { feature: 'No alcohol',          val: -0.15 }
].map(d => ({ ...d, color: d.val > 0 ? '#EF4444' : '#10B981' }));

/* ── Custom Risk Gauge (White Theme) ── */
function RiskGauge({ value = 82 }) {
  const isHigh = value > 50;
  const color  = isHigh ? '#EF4444' : '#10B981';

  return (
    <div className="relative w-64 h-32 mx-auto flex flex-col items-center justify-end overflow-hidden">
      <svg className="absolute bottom-0 w-full h-full overflow-visible" viewBox="0 0 200 100">
        <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="#E2E8F0" strokeWidth="16" strokeLinecap="round" />
        <motion.path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none" stroke={color} strokeWidth="16" strokeLinecap="round"
          strokeDasharray="251.2"
          initial={{ strokeDashoffset: 251.2 }}
          animate={{ strokeDashoffset: 251.2 * (1 - value / 100) }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.4 }}
        />
      </svg>
      <div className="relative text-center pb-2 z-10">
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 1, type: 'spring', stiffness: 200 }}
          className="text-4xl font-black text-ink-900"
        >
          {value}%
        </motion.div>
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className={`text-xs font-bold uppercase tracking-widest mt-1 ${isHigh ? 'text-red-600' : 'text-emerald-600'}`}
        >
          {isHigh ? 'High Risk' : 'Low Risk'}
        </motion.div>
      </div>
    </div>
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 250, damping: 25 } }
};

export default function ResultsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [showHeatmap, setShowHeatmap] = useState(false);

  // Use passed patient data from history, or fallback to default
  const patient = location.state?.patient || {
    name: 'Rahul Mehta',
    patientId: 'P-0042',
    age: 52,
    risk: 82
  };

  /* ── Chat State ── */
  const [msgs, setMsgs] = useState([
    { role: 'ai', text: `I am your Clinical AI Assistant. I have analyzed patient ${patient.patientId}. How can I help you interpret these results?` }
  ]);
  const [inp, setInp] = useState('');
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs, typing]);

  const send = (txt) => {
    if (!txt.trim()) return;
    setMsgs(m => [...m, { role: 'user', text: txt }]);
    setInp('');
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMsgs(m => [...m, { role: 'ai', text: `Based on the model's SHAP values, the 18mm lesion size combined with TP53 mutation strongly drives the ${patient.risk}% risk prediction. I recommend an urgent biopsy.` }]);
    }, 1200);
  };

  return (
    <PageWrapper>
      <div className="min-h-screen bg-surface-50">
        <Navbar />

        <main className="max-w-7xl mx-auto px-8 pt-28 pb-20">
          <motion.div variants={containerVariants} initial="hidden" animate="show">
            
            {/* Header Warning */}
            {patient.risk >= 50 && (
              <motion.div variants={itemVariants} className="card-lg bg-red-50 border-red-200 p-6 mb-6 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-red-100 flex items-center justify-center">
                    <AlertTriangle size={24} className="text-red-600" />
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-red-700">Immediate Clinical Attention Required</h2>
                    <p className="text-red-600/80 text-sm font-medium mt-0.5">High probability ({patient.risk}%) of malignancy detected.</p>
                  </div>
                </div>
                <button className="btn-primary bg-red-600 hover:bg-red-700 shadow-none hover:shadow-lg hover:shadow-red-500/30 text-sm">
                  Schedule Biopsy
                </button>
              </motion.div>
            )}

            <div className="grid lg:grid-cols-3 gap-6">
              {/* ── LEFT COL ── */}
              <div className="lg:col-span-2 flex flex-col gap-6">

                {/* Top row: Heatmap + Gauge */}
                <div className="grid sm:grid-cols-2 gap-6">
                  {/* Heatmap Card */}
                  <motion.div variants={itemVariants} className="card p-6 flex flex-col hover:shadow-md transition-shadow bg-white">
                    <div className="flex items-center justify-between mb-4">
                      <span className="section-label">Image Analysis</span>
                      <button
                        onClick={() => setShowHeatmap(!showHeatmap)}
                        className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full transition-all ${
                          showHeatmap ? 'bg-brand-600 text-white shadow-sm' : 'bg-surface-100 text-ink-600 hover:bg-surface-200'
                        }`}
                      >
                        <Eye size={14} /> GradCAM++
                      </button>
                    </div>
                    <div className="relative rounded-2xl overflow-hidden bg-ink-100 aspect-[4/3] flex-1">
                      {/* Placeholder image */}
                      <div className="absolute inset-0 bg-surface-200 flex items-center justify-center">
                        <Stethoscope size={48} className="text-ink-300" />
                      </div>
                      <AnimatePresence>
                        {showHeatmap && (
                          <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="absolute inset-0"
                            style={{
                              background: 'radial-gradient(circle at 60% 45%, rgba(239, 68, 68, 0.6) 0%, rgba(239, 68, 68, 0) 60%)',
                              mixBlendMode: 'multiply'
                            }}
                          />
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>

                  {/* Gauge Card */}
                  <motion.div variants={itemVariants} className="card p-6 flex flex-col justify-between hover:shadow-md transition-shadow bg-white">
                    <span className="section-label mb-2">Multimodal Risk Score</span>
                    <div className="flex-1 flex flex-col items-center justify-center">
                      <RiskGauge value={patient.risk} />
                    </div>
                    <div className="mt-4 pt-4 border-t border-ink-100 grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-xs text-ink-400">Confidence</div>
                        <div className="text-lg font-black text-ink-900">96.1%</div>
                      </div>
                      <div>
                        <div className="text-xs text-ink-400">Inference Time</div>
                        <div className="text-lg font-black text-ink-900">1.4s</div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* SHAP Chart */}
                <motion.div variants={itemVariants} className="card p-6 hover:shadow-md transition-shadow bg-white">
                  <span className="section-label mb-6 block">Feature Importance (SHAP)</span>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={shapData} layout="vertical" margin={{ left: 110, right: 20 }}>
                        <XAxis type="number" hide />
                        <YAxis
                          dataKey="feature" type="category" axisLine={false} tickLine={false}
                          tick={{ fill: '#64748B', fontSize: 11, fontWeight: 500 }}
                        />
                        <Tooltip
                          cursor={{ fill: '#F8FAFF' }}
                          contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(15,32,87,0.08)' }}
                          formatter={(val) => [val.toFixed(2), 'Impact']}
                        />
                        <Bar dataKey="val" radius={[0, 4, 4, 0]} barSize={12} isAnimationActive={true} animationDuration={1500} animationEasing="ease-out">
                          {shapData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex items-center gap-6 mt-4 justify-center text-xs font-semibold">
                    <div className="flex items-center gap-2 text-ink-500">
                      <div className="w-3 h-3 rounded bg-red-500" /> Increases risk
                    </div>
                    <div className="flex items-center gap-2 text-ink-500">
                      <div className="w-3 h-3 rounded bg-emerald-500" /> Decreases risk
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* ── RIGHT COL ── */}
              <div className="flex flex-col gap-6">

                {/* Quick Actions */}
                <motion.div variants={itemVariants} className="card p-6 bg-brand-600 text-white shadow-blue">
                  <h3 className="text-lg font-black mb-1">Patient {patient.patientId}</h3>
                  <p className="text-brand-200 text-sm mb-6">{patient.name}, {patient.age} yrs</p>
                  <button className="w-full btn-primary bg-white text-brand-700 hover:bg-surface-50 mb-3 shadow-none">
                    <Download size={16} /> Download Full Report
                  </button>
                  <button
                    onClick={() => navigate('/patients')}
                    className="w-full py-3 rounded-2xl bg-brand-700 hover:bg-brand-800 text-sm font-semibold transition-colors flex items-center justify-center gap-2"
                  >
                    <Clock size={16} /> Save to History
                  </button>
                </motion.div>

                {/* AI Chat Assistant */}
                <motion.div variants={itemVariants} className="card flex flex-col flex-1 min-h-[400px] bg-white hover:shadow-md transition-shadow">
                  <div className="p-4 border-b border-ink-100 flex items-center gap-3 bg-surface-50 rounded-t-3xl">
                    <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center text-brand-600">
                      <Bot size={20} />
                    </div>
                    <div>
                      <h3 className="font-bold text-ink-900 text-sm">Clinical AI Assistant</h3>
                      <p className="text-xs text-ink-400">Powered by MedLM</p>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 p-4 overflow-y-auto bg-white flex flex-col gap-4">
                    {msgs.map((m, i) => (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        key={i} 
                        className={`flex gap-3 max-w-[85%] ${m.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
                      >
                        <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${m.role === 'ai' ? 'bg-brand-100 text-brand-600' : 'bg-surface-200 text-ink-500'}`}>
                          {m.role === 'ai' ? <Bot size={14} /> : <User size={14} />}
                        </div>
                        <div className={m.role === 'ai' ? 'bubble-ai' : 'bubble-user'}>
                          {m.text}
                        </div>
                      </motion.div>
                    ))}
                    {typing && (
                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center">
                          <Bot size={14} />
                        </div>
                        <div className="bubble-ai flex items-center gap-1.5 h-10">
                          <motion.div animate={{ y: [0,-4,0] }} transition={{ repeat: Infinity, duration: 0.6 }} className="w-1.5 h-1.5 bg-brand-400 rounded-full" />
                          <motion.div animate={{ y: [0,-4,0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1.5 h-1.5 bg-brand-400 rounded-full" />
                          <motion.div animate={{ y: [0,-4,0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-1.5 h-1.5 bg-brand-400 rounded-full" />
                        </div>
                      </div>
                    )}
                    <div ref={endRef} />
                  </div>

                  {/* Input */}
                  <div className="p-4 border-t border-ink-100 bg-surface-50 rounded-b-3xl">
                    {/* Chips */}
                    <div className="flex gap-2 mb-3 overflow-x-auto pb-1 hide-scrollbar">
                      {['Explain the heatmap', 'What are the main risk factors?'].map(txt => (
                        <button key={txt} onClick={() => send(txt)} className="whitespace-nowrap px-3 py-1.5 rounded-full bg-white border border-ink-200 text-xs text-ink-600 hover:border-brand-400 hover:text-brand-600 transition-colors shadow-sm">
                          {txt}
                        </button>
                      ))}
                    </div>
                    <div className="relative">
                      <input
                        type="text" value={inp} onChange={e => setInp(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && send(inp)}
                        placeholder="Ask the AI assistant..."
                        className="w-full bg-white border border-ink-200 rounded-xl px-4 py-3 text-sm pr-12 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all"
                      />
                      <button
                        onClick={() => send(inp)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-brand-600 text-white rounded-lg flex items-center justify-center hover:bg-brand-700 transition-colors"
                      >
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                </motion.div>

              </div>
            </div>
          </motion.div>
        </main>
      </div>
    </PageWrapper>
  );
}
