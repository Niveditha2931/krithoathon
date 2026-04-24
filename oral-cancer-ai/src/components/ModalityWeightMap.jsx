import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, Legend } from 'recharts';
import { BarChart3, Info } from 'lucide-react';

const data = [
  {
    name: 'Intraoral Image',
    confidence: 92,
    uncertainty: 8,
    color: '#0891B2',
  },
  {
    name: 'Histopathology',
    confidence: 85,
    uncertainty: 15,
    color: '#7C3AED',
  },
  {
    name: 'Genomic Data',
    confidence: 78,
    uncertainty: 22,
    color: '#F59E0B',
  },
];

export default function ModalityWeightMap({ riskscore = 82 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center backdrop-blur-md bg-clinical-primary/20 border border-clinical-primary/30">
            <BarChart3 size={20} className="text-clinical-primary" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Modality Trust Map</h3>
            <p className="text-xs text-white/40">AI confidence by data source</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-white/60">Overall Confidence</p>
          <p className="text-2xl font-bold text-clinical-primary">{Math.round((92 + 85 + 78) / 3)}%</p>
        </div>
      </div>

      {/* Chart Container */}
      <div className="p-6 rounded-2xl backdrop-blur-xl bg-white/[0.08] border border-white/[0.15]" style={{
        background: 'linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.05) 100%)',
      }}>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={data}
            margin={{ top: 20, right: 30, left: 0, bottom: 20 }}
          >
            <XAxis 
              dataKey="name" 
              tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }}
              axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
            />
            <YAxis 
              tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }}
              axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
              domain={[0, 100]}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'rgba(15, 23, 42, 0.95)',
                border: '1px solid rgba(8, 145, 178, 0.3)',
                borderRadius: '8px',
              }}
              formatter={(value) => [`${value}%`, 'Confidence']}
              labelStyle={{ color: 'rgba(255,255,255,0.8)' }}
            />
            <Bar dataKey="confidence" fill="#0891B2" radius={[8, 8, 0, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Detailed Breakdown */}
      <div className="grid grid-cols-3 gap-4">
        {data.map((modality, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="p-4 rounded-xl backdrop-blur-md bg-white/[0.08] border border-white/[0.15] hover:border-white/[0.25] transition-all"
          >
            {/* Modality indicator */}
            <div className="flex items-center gap-2 mb-3">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ background: modality.color }}
              />
              <span className="text-xs font-semibold text-white/80">{modality.name}</span>
            </div>

            {/* Progress bar */}
            <div className="space-y-2">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-white">{modality.confidence}%</span>
                <span className="text-xs text-white/40">confident</span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/[0.1] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${modality.confidence}%` }}
                  transition={{ delay: 0.2 + idx * 0.1, duration: 0.8 }}
                  className="h-full rounded-full"
                  style={{ background: modality.color }}
                />
              </div>
            </div>

            {/* Uncertainty indicator */}
            <p className="text-xs text-white/50 mt-2">
              ±{modality.uncertainty}% uncertainty
            </p>
          </motion.div>
        ))}
      </div>

      {/* Clinical Note */}
      <div className="p-4 rounded-xl bg-clinical-alert/10 border border-clinical-alert/20 flex gap-3">
        <Info size={18} className="text-clinical-alert flex-shrink-0 mt-0.5" />
        <div className="text-sm">
          <p className="font-semibold text-white mb-1">Multimodal Consensus</p>
          <p className="text-white/70 text-xs">
            All three data modalities show consistent agreement on the high-risk classification. The ensemble approach provides robust evidence for clinical decision-making.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
