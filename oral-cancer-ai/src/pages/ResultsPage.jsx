import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import {
  Download, ChevronLeft, MessageSquare, Send, AlertTriangle,
  Activity, FileText, Eye, EyeOff, TrendingUp
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import PageWrapper from '../components/PageWrapper';
import DualSourcePreview from '../components/DualSourcePreview';
import ModalityWeightMap from '../components/ModalityWeightMap';
import ClinicianFeedback from '../components/ClinicianFeedback';

const RISK_PCT = 82;

const shapData = [
  { feature: 'Tobacco Use', value: 0.31, sign: 1 },
  { feature: 'Lesion Size (18mm)', value: 0.26, sign: 1 },
  { feature: 'TP53 Mutation', value: 0.22, sign: 1 },
  { feature: 'Erythroplakia', value: 0.18, sign: 1 },
  { feature: 'Duration > 3mo', value: 0.14, sign: 1 },
  { feature: 'Age (52)', value: 0.09, sign: 1 },
  { feature: 'Non-smoker', value: -0.08, sign: -1 },
  { feature: 'No alcohol', value: -0.05, sign: -1 },
];

const CHAT_INITIAL = [
  {
    role: 'ai',
    text: "I've completed the multimodal analysis for patient Rahul Mehta. This case shows an **82% probability of malignancy**. Ask me anything about the diagnosis.",
  },
];

const AI_REPLIES = {
  'why': "The primary drivers are: (1) **Tobacco use** for 15+ years — highest SHAP contribution (0.31), (2) **18mm erythroplakic lesion** on the tongue floor with irregular borders, and (3) a **TP53 mutation** confirmed in genomic data.",
  'next': "Immediate recommendations: (1) Urgent referral to oncology within 48 hours, (2) Incisional biopsy of the lesion, (3) PET-CT scan for staging, (4) HPV panel testing.",
  'confident': "The model's confidence is 91.4%. Uncertainty arises mainly from the borderline lymph node finding. I recommend clinical correlation with a specialist.",
  'default': "Based on the multimodal data, I can explain any aspect of this diagnosis — feature contributions, clinical findings, or suggested next steps. What would you like to know?",
};

function RiskGauge({ pct }) {
  const radius = 90;
  const cx = 120;
  const cy = 110;
  const startAngle = Math.PI;
  const endAngle = 0;
  const totalAngle = endAngle - startAngle;
  const angle = startAngle + (pct / 100) * Math.PI;

  const arcPath = (start, end, r) => {
    const x1 = cx + r * Math.cos(start);
    const y1 = cy + r * Math.sin(start);
    const x2 = cx + r * Math.cos(end);
    const y2 = cy + r * Math.sin(end);
    return `M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`;
  };

  const needleX = cx + radius * Math.cos(angle);
  const needleY = cy + radius * Math.sin(angle);

  const color = pct >= 70 ? '#ef4444' : pct >= 40 ? '#f59e0b' : '#22c55e';

  return (
    <div className="flex flex-col items-center">
      <svg width="240" height="140" viewBox="0 0 240 140">
        {/* Background arc */}
        <path
          d={arcPath(Math.PI, 0, radius)}
          fill="none"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="16"
          strokeLinecap="round"
        />
        {/* Low zone */}
        <path
          d={arcPath(Math.PI, Math.PI * (1 + 0.33))}
          fill="none"
          stroke="rgba(34,197,94,0.3)"
          strokeWidth="16"
          strokeLinecap="round"
        />
        {/* Medium zone */}
        <path
          d={arcPath(Math.PI * (1 + 0.33), Math.PI * (1 + 0.66))}
          fill="none"
          stroke="rgba(245,158,11,0.3)"
          strokeWidth="16"
          strokeLinecap="round"
        />
        {/* High zone */}
        <path
          d={arcPath(Math.PI * (1 + 0.66), Math.PI * 2)}
          fill="none"
          stroke="rgba(239,68,68,0.3)"
          strokeWidth="16"
          strokeLinecap="round"
        />

        {/* Value arc */}
        <motion.path
          d={arcPath(Math.PI, angle, radius)}
          fill="none"
          stroke={color}
          strokeWidth="16"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: pct / 100 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          style={{ filter: `drop-shadow(0 0 6px ${color})` }}
        />

        {/* Needle */}
        <motion.line
          x1={cx}
          y1={cy}
          x2={needleX}
          y2={needleY}
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ rotate: -180 }}
          animate={{ rotate: 0 }}
          style={{ transformOrigin: `${cx}px ${cy}px`, filter: `drop-shadow(0 0 4px ${color})` }}
        />
        <circle cx={cx} cy={cy} r="6" fill={color} style={{ filter: `drop-shadow(0 0 6px ${color})` }} />

        {/* Labels */}
        <text x="30" y="130" fill="rgba(34,197,94,0.7)" fontSize="9" textAnchor="middle">Low</text>
        <text x="120" y="20" fill="rgba(245,158,11,0.7)" fontSize="9" textAnchor="middle">Medium</text>
        <text x="210" y="130" fill="rgba(239,68,68,0.7)" fontSize="9" textAnchor="middle">High</text>
      </svg>

      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="text-center"
      >
        <div
          className="text-6xl font-black"
          style={{ color, textShadow: `0 0 30px ${color}80` }}
        >
          {pct}%
        </div>
        <div className="text-base font-bold text-white mt-1">High Risk of Oral Cancer</div>
        <div className="flex items-center justify-center gap-2 mt-2">
          <span className="text-xs text-white/40">Confidence:</span>
          <span className="text-xs font-bold text-white/80">91.4%</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 border border-red-500/30">Urgent Review</span>
        </div>
      </motion.div>
    </div>
  );
}

function HeatmapSection() {
  const [showHeatmap, setShowHeatmap] = useState(false);
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-white">Visual Explainability</h3>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowHeatmap(!showHeatmap)}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            showHeatmap ? 'bg-neon-blue/20 text-neon-blue border border-neon-blue/30' : 'glass-card text-white/50'
          }`}
        >
          {showHeatmap ? <Eye size={13} /> : <EyeOff size={13} />}
          {showHeatmap ? 'Heatmap ON' : 'Heatmap OFF'}
        </motion.button>
      </div>
      <div className="relative rounded-2xl overflow-hidden aspect-video bg-navy-800 flex items-center justify-center">
        {/* Placeholder oral cavity image */}
        <div className="w-full h-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #1a1a2e, #16213e)' }}>
          <div className="relative">
            {/* Mouth outline */}
            <svg viewBox="0 0 300 200" className="w-64 h-44" fill="none">
              <ellipse cx="150" cy="100" rx="120" ry="70" fill="rgba(180,100,80,0.3)" stroke="rgba(200,120,100,0.5)" strokeWidth="2" />
              <ellipse cx="150" cy="130" rx="80" ry="40" fill="rgba(160,60,60,0.4)" />
              <path d="M 80 90 Q 150 80 220 90" stroke="rgba(220,150,130,0.6)" strokeWidth="3" fill="none" />
              {/* Suspicious region overlay */}
              <AnimatePresence>
                {showHeatmap && (
                  <motion.ellipse
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.7 }}
                    exit={{ opacity: 0 }}
                    cx="170" cy="110" rx="35" ry="25"
                    fill="rgba(239,68,68,0.5)"
                    stroke="#ef4444"
                    strokeWidth="2"
                    strokeDasharray="4 2"
                    style={{ filter: 'blur(2px)' }}
                  />
                )}
              </AnimatePresence>
              {showHeatmap && (
                <>
                  <motion.ellipse
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.4 }}
                    cx="140" cy="105" rx="20" ry="15"
                    fill="rgba(245,158,11,0.4)"
                    style={{ filter: 'blur(1px)' }}
                  />
                  <motion.text
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    x="155" y="113" fill="white" fontSize="8" textAnchor="middle" fontWeight="bold"
                  >
                    Region of Interest
                  </motion.text>
                </>
              )}
            </svg>
          </div>
        </div>
        {showHeatmap && (
          <div className="absolute top-3 right-3 glass-card px-3 py-1.5">
            <div className="text-xs font-semibold text-red-400">⚠ Suspicious region detected</div>
            <div className="text-xs text-white/40">Confidence: 88%</div>
          </div>
        )}
        <div className="absolute bottom-3 left-3 flex items-center gap-2">
          <div className="flex items-center gap-1.5 text-xs text-white/40 bg-black/40 px-2 py-1 rounded-lg">
            <Activity size={10} className="text-neon-blue" /> GradCAM++ overlay
          </div>
        </div>
      </div>
    </div>
  );
}

function SHAPChart() {
  return (
    <div>
      <h3 className="font-bold text-white mb-4">Feature Importance (SHAP)</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={shapData} layout="vertical" margin={{ left: 0, right: 20 }}>
            <XAxis type="number" hide domain={[-0.15, 0.35]} />
            <YAxis
              dataKey="feature"
              type="category"
              width={140}
              tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                background: 'rgba(10,15,30,0.95)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '12px',
                color: 'white',
                fontSize: '12px',
              }}
              formatter={(v) => [v > 0 ? `+${v.toFixed(2)}` : v.toFixed(2), 'SHAP']}
            />
            <Bar dataKey="value" radius={[0, 6, 6, 0]}>
              {shapData.map((d, i) => (
                <Cell key={i} fill={d.sign > 0 ? '#ef4444' : '#22c55e'} fillOpacity={0.8} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="flex items-center gap-6 mt-3">
        <div className="flex items-center gap-2 text-xs text-white/40">
          <div className="w-3 h-3 rounded-sm bg-red-500/70" /> Increases risk
        </div>
        <div className="flex items-center gap-2 text-xs text-white/40">
          <div className="w-3 h-3 rounded-sm bg-green-500/70" /> Decreases risk
        </div>
      </div>
    </div>
  );
}

function AIChat() {
  const [messages, setMessages] = useState(CHAT_INITIAL);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  const quickReplies = ['Why is this high risk?', 'What should be done next?', 'How confident is the model?'];

  const sendMessage = (text) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { role: 'user', text }]);
    setInput('');
    setTyping(true);
    const lower = text.toLowerCase();
    const reply =
      lower.includes('why') ? AI_REPLIES.why
      : lower.includes('next') || lower.includes('done') ? AI_REPLIES.next
      : lower.includes('confident') || lower.includes('confidence') ? AI_REPLIES.confident
      : AI_REPLIES.default;
    setTimeout(() => {
      setMessages((m) => [...m, { role: 'ai', text: reply }]);
      setTyping(false);
    }, 1200);
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  return (
    <div className="flex flex-col h-96">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 rounded-xl bg-neon-blue/10 flex items-center justify-center" style={{ border: '1px solid rgba(0,212,255,0.2)' }}>
          <MessageSquare size={15} className="text-neon-blue" />
        </div>
        <div>
          <h3 className="font-bold text-white text-sm">AI Clinical Assistant</h3>
          <div className="flex items-center gap-1.5 text-xs text-green-400">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" /> Online
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-2 mb-3">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {m.role === 'ai' ? (
              <div className="chat-bubble-ai">
                {m.text.split('**').map((part, j) =>
                  j % 2 === 1 ? <strong key={j} className="text-white">{part}</strong> : part
                )}
              </div>
            ) : (
              <div className="chat-bubble-user">{m.text}</div>
            )}
          </div>
        ))}
        {typing && (
          <div className="flex justify-start">
            <div className="chat-bubble-ai flex items-center gap-1">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                  className="w-1.5 h-1.5 rounded-full bg-neon-blue"
                />
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Quick replies */}
      <div className="flex flex-wrap gap-2 mb-3">
        {quickReplies.map((q) => (
          <button
            key={q}
            onClick={() => sendMessage(q)}
            className="text-xs px-3 py-1.5 rounded-full border border-neon-blue/20 text-neon-blue/70 hover:text-neon-blue hover:border-neon-blue/40 hover:bg-neon-blue/5 transition-all"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
          placeholder="Ask the AI assistant…"
          className="input-field flex-1 py-2.5 text-xs"
        />
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => sendMessage(input)}
          className="w-10 h-10 rounded-xl bg-neon-blue/20 border border-neon-blue/30 flex items-center justify-center hover:bg-neon-blue/30 transition-all"
        >
          <Send size={14} className="text-neon-blue" />
        </motion.button>
      </div>
    </div>
  );
}

export default function ResultsPage() {
  const navigate = useNavigate();

  return (
    <PageWrapper>
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex-1 ml-64">
          <Topbar title="Diagnosis Results" />
          <main className="pt-24 px-8 pb-12">
            {/* Patient header */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-between mb-8"
            >
              <div className="flex items-center gap-4">
                <button
                  onClick={() => navigate('/dashboard')}
                  className="flex items-center gap-2 text-sm text-white/40 hover:text-white transition-colors"
                >
                  <ChevronLeft size={16} /> Back
                </button>
                <div>
                  <h2 className="text-2xl font-black text-white">Rahul Mehta · P-0041</h2>
                  <p className="text-xs text-white/40">Analysis completed · April 24, 2026 · 22:14 IST</p>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary text-sm"
              >
                <Download size={16} /> Download PDF
              </motion.button>
            </motion.div>

            {/* Top warning banner */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-4 p-4 rounded-2xl mb-8 border border-red-500/30"
              style={{ background: 'rgba(239,68,68,0.08)', boxShadow: '0 0 20px rgba(239,68,68,0.1)' }}
            >
              <AlertTriangle size={20} className="text-red-400 flex-shrink-0" />
              <div>
                <div className="text-sm font-bold text-red-400">Immediate Clinical Attention Required</div>
                <div className="text-xs text-white/50">AI confidence: 91.4% · Recommend urgent oncology referral within 48 hours</div>
              </div>
              <div className="ml-auto w-3 h-3 rounded-full bg-red-500 animate-ping" />
            </motion.div>

            <div className="grid xl:grid-cols-3 gap-6">
              {/* Left col */}
              <div className="xl:col-span-2 space-y-6">
                {/* Risk gauge */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="glass-card p-8"
                  style={{ border: '1px solid rgba(239,68,68,0.2)', boxShadow: '0 0 30px rgba(239,68,68,0.08)' }}
                >
                  <div className="flex items-center gap-2 mb-6">
                    <TrendingUp size={18} className="text-red-400" />
                    <h3 className="font-bold text-white">Diagnosis Summary</h3>
                  </div>
                  <RiskGauge pct={RISK_PCT} />
                </motion.div>

                {/* Heatmap */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="glass-card p-6"
                >
                  <HeatmapSection />
                </motion.div>

                {/* SHAP */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="glass-card p-6"
                >
                  <SHAPChart />
                </motion.div>

                {/* Dual-Source Preview - NEW */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="glass-card p-6"
                >
                  <DualSourcePreview 
                    intraOralImage="https://images.unsplash.com/photo-1631217314833-a129a7fc584b?w=400&h=320&fit=crop"
                    histopathologyImage="https://images.unsplash.com/photo-1576091160550-112173f7f869?w=400&h=320&fit=crop"
                    onImageClick={(img, type) => console.log('Image clicked:', type)}
                  />
                </motion.div>

                {/* Modality Weight Map - NEW */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="glass-card p-6"
                >
                  <ModalityWeightMap riskscore={82} />
                </motion.div>

                {/* Clinician Feedback - NEW */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="glass-card p-6"
                >
                  <ClinicianFeedback 
                    onSubmit={(feedback) => console.log('Feedback submitted:', feedback)}
                  />
                </motion.div>
              </div>

              {/* Right col */}
              <div className="space-y-6">
                {/* AI Chat */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="glass-card p-6"
                >
                  <AIChat />
                </motion.div>

                {/* Report card */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35 }}
                  className="glass-card p-6"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <FileText size={16} className="text-neon-blue" />
                    <h3 className="font-bold text-white text-sm">Report Preview</h3>
                  </div>
                  <div className="space-y-3">
                    {[
                      ['Patient', 'Rahul Mehta, 52M'],
                      ['Risk Score', '82% (High)'],
                      ['Confidence', '91.4%'],
                      ['Lesion Site', 'Tongue / Floor of Mouth'],
                      ['Key Mutation', 'TP53 Positive'],
                      ['Recommendation', 'Urgent Oncology Referral'],
                    ].map(([k, v]) => (
                      <div key={k} className="flex items-center justify-between text-xs py-2 border-b border-white/5 last:border-0">
                        <span className="text-white/40">{k}</span>
                        <span className="font-semibold text-white">{v}</span>
                      </div>
                    ))}
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="btn-primary w-full justify-center mt-5 text-sm"
                  >
                    <Download size={15} /> Download Full Report
                  </motion.button>
                </motion.div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </PageWrapper>
  );
}
