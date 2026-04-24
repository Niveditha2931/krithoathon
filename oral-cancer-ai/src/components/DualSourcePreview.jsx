import { motion } from 'framer-motion';
import { Eye, Maximize2 } from 'lucide-react';

export default function DualSourcePreview({ intraOralImage, histopathologyImage, onImageClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-4"
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <Eye size={20} className="text-clinical-primary" />
        <h3 className="text-lg font-bold text-white">Multimodal Analysis Preview</h3>
      </div>

      {/* Dual Preview Grid */}
      <div className="grid grid-cols-2 gap-6">
        {/* Intraoral Photo */}
        <motion.div
          whileHover={{ y: -4 }}
          className="group relative overflow-hidden rounded-2xl backdrop-blur-xl bg-white/[0.08] border border-white/[0.15] p-4"
          style={{
            background: 'linear-gradient(135deg, rgba(8, 145, 178, 0.1) 0%, rgba(124, 58, 237, 0.05) 100%)',
            boxShadow: '0 8px 32px rgba(8, 145, 178, 0.1)',
          }}
        >
          {/* Image Container */}
          <div className="relative overflow-hidden rounded-xl mb-4 h-64 bg-navy-900 flex items-center justify-center">
            {intraOralImage ? (
              <>
                <img
                  src={intraOralImage}
                  alt="Intraoral Photo"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {/* Overlay on hover */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-black/40 flex items-center justify-center cursor-pointer"
                  onClick={() => onImageClick?.(intraOralImage, 'intraoral')}
                >
                  <Maximize2 size={32} className="text-white" />
                </motion.div>
              </>
            ) : (
              <div className="text-center">
                <Eye size={48} className="text-white/20 mx-auto mb-2" />
                <p className="text-white/40 text-sm">Intraoral Photo</p>
              </div>
            )}
          </div>

          {/* Details */}
          <div className="space-y-2">
            <h4 className="font-semibold text-white text-sm">Intraoral Photo</h4>
            <div className="flex items-center justify-between text-xs text-white/60">
              <span>Live clinical image</span>
              <span className="px-2 py-1 bg-clinical-primary/20 text-clinical-primary rounded-full">Primary</span>
            </div>
          </div>
        </motion.div>

        {/* Histopathology Patch */}
        <motion.div
          whileHover={{ y: -4 }}
          className="group relative overflow-hidden rounded-2xl backdrop-blur-xl bg-white/[0.08] border border-white/[0.15] p-4"
          style={{
            background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.1) 0%, rgba(8, 145, 178, 0.05) 100%)',
            boxShadow: '0 8px 32px rgba(124, 58, 237, 0.1)',
          }}
        >
          {/* Image Container */}
          <div className="relative overflow-hidden rounded-xl mb-4 h-64 bg-navy-900 flex items-center justify-center">
            {histopathologyImage ? (
              <>
                <img
                  src={histopathologyImage}
                  alt="Histopathology Slide"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {/* Grad-CAM Overlay Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-red-500/20 via-transparent to-transparent mix-blend-screen pointer-events-none" />
                {/* Interactive Overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-black/40 flex items-center justify-center cursor-pointer"
                  onClick={() => onImageClick?.(histopathologyImage, 'histopathology')}
                >
                  <Maximize2 size={32} className="text-white" />
                </motion.div>
              </>
            ) : (
              <div className="text-center">
                <Eye size={48} className="text-white/20 mx-auto mb-2" />
                <p className="text-white/40 text-sm">Histopathology Slide</p>
              </div>
            )}
          </div>

          {/* Details */}
          <div className="space-y-2">
            <h4 className="font-semibold text-white text-sm">Histopathology Slide</h4>
            <div className="flex items-center justify-between text-xs text-white/60">
              <span>H&E stained tissue</span>
              <span className="px-2 py-1 bg-clinical-secondary/20 text-clinical-secondary rounded-full">Scientific</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Info Note */}
      <div className="mt-4 p-4 rounded-xl backdrop-blur-md bg-white/[0.05] border border-white/[0.1]">
        <p className="text-xs text-white/60">
          💡 <span className="text-white/80">Tip:</span> The AI analyzes both modalities to provide enhanced diagnostic accuracy. Images are processed with attention mechanisms to highlight regions of clinical significance.
        </p>
      </div>
    </motion.div>
  );
}
