import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, MessageSquare, CheckCircle2, AlertCircle } from 'lucide-react';

export default function ClinicianFeedback({ onSubmit, initialValue = '' }) {
  const [feedback, setFeedback] = useState(initialValue);
  const [submitted, setSubmitted] = useState(false);
  const [suggestions] = useState([
    '✓ Findings align with clinical presentation',
    '⚠ Recommend oncology referral',
    '🔬 Need additional genomic testing',
    '📋 Schedule follow-up in 2 weeks',
  ]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (feedback.trim()) {
      onSubmit?.(feedback);
      setSubmitted(true);
      setTimeout(() => {
        setFeedback('');
        setSubmitted(false);
      }, 3000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-4"
    >
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center backdrop-blur-md bg-clinical-secondary/20 border border-clinical-secondary/30">
          <MessageSquare size={20} className="text-clinical-secondary" />
        </div>
        <div>
          <h3 className="font-bold text-white">Clinician Notes</h3>
          <p className="text-xs text-white/40">Add your clinical observations after AI review</p>
        </div>
      </div>

      {/* Feedback Form */}
      <form onSubmit={handleSubmit} className="space-y-3">
        {/* Text Area */}
        <div className="relative">
          <textarea
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Document your clinical assessment, recommendations, or any discrepancies with the AI prediction..."
            className="w-full px-4 py-4 rounded-xl backdrop-blur-md bg-white/[0.08] border border-white/[0.15] text-white placeholder-white/40 focus:border-clinical-secondary/50 focus:outline-none focus:ring-2 focus:ring-clinical-secondary/20 resize-none transition-all"
            rows="4"
          />
          <div className="absolute bottom-3 right-3 text-xs text-white/40">
            {feedback.length}/500
          </div>
        </div>

        {/* Quick Suggestions */}
        <div className="grid grid-cols-2 gap-2">
          {suggestions.map((suggestion, idx) => (
            <motion.button
              key={idx}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={() => setFeedback(feedback + (feedback ? '\n' : '') + suggestion)}
              className="px-3 py-2 rounded-lg text-xs bg-white/[0.05] border border-white/[0.1] text-white/70 hover:text-white hover:bg-white/[0.1] hover:border-white/[0.2] transition-all text-left"
            >
              {suggestion}
            </motion.button>
          ))}
        </div>

        {/* Submit Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={!feedback.trim()}
          className="w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            background: feedback.trim() ? 'linear-gradient(135deg, #0891B2 0%, #06B6D4 100%)' : 'rgba(255,255,255,0.05)',
            color: feedback.trim() ? '#F8FAFC' : 'rgba(255,255,255,0.4)',
          }}
        >
          <Send size={16} />
          <span>Submit Clinical Feedback</span>
        </motion.button>
      </form>

      {/* Success Message */}
      <AnimatePresence>
        {submitted && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-start gap-3"
          >
            <CheckCircle2 size={18} className="text-emerald-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-emerald-300">Feedback Recorded</p>
              <p className="text-xs text-emerald-200/70">Your notes have been added to the patient's record.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Info Card */}
      <div className="p-4 rounded-xl bg-white/[0.05] border border-white/[0.1] flex items-start gap-3">
        <AlertCircle size={18} className="text-white/60 flex-shrink-0 mt-0.5" />
        <div className="text-xs text-white/60">
          <p className="font-semibold text-white/80 mb-1">Human-in-the-Loop Integration</p>
          <p>Your clinical expertise is crucial. Document any concerns, treatment plans, or follow-up recommendations based on your expert assessment.</p>
        </div>
      </div>
    </motion.div>
  );
}
