import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';
import {
  ChevronRight, ChevronLeft, User, Stethoscope, Dna,
  ImageIcon, ClipboardCheck, Check, Upload, Camera, ZoomIn
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import PageWrapper from '../components/PageWrapper';

const STEPS = [
  { id: 1, label: 'Patient Profile', icon: User, color: '#00d4ff' },
  { id: 2, label: 'Clinical Details', icon: Stethoscope, color: '#7c3aed' },
  { id: 3, label: 'Genomic Data', icon: Dna, color: '#f59e0b' },
  { id: 4, label: 'Image Upload', icon: ImageIcon, color: '#22c55e' },
  { id: 5, label: 'Review & Submit', icon: ClipboardCheck, color: '#ef4444' },
];

function StepIndicator({ current }) {
  return (
    <div className="flex items-center justify-center gap-0 mb-10">
      {STEPS.map((step, i) => {
        const done = current > step.id;
        const active = current === step.id;
        return (
          <div key={step.id} className="flex items-center">
            <div className="flex flex-col items-center gap-1">
              <motion.div
                animate={{
                  scale: active ? 1.15 : 1,
                  boxShadow: active ? `0 0 20px ${step.color}80` : 'none',
                }}
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  done ? 'step-done' : active ? 'step-active' : 'step-inactive'
                }`}
                style={active ? { background: step.color, color: '#04070f' } : done ? { background: '#22c55e' } : {}}
              >
                {done ? <Check size={16} /> : <step.icon size={16} />}
              </motion.div>
              <span className={`text-xs font-medium whitespace-nowrap ${active ? 'text-white' : 'text-white/30'}`}>
                {step.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                className="w-16 h-px mx-2 mb-5 transition-all duration-500"
                style={{ background: done ? '#22c55e' : 'rgba(255,255,255,0.1)' }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

function Toggle({ label, value, onChange }) {
  return (
    <div className="flex items-center justify-between p-4 glass-card">
      <span className="text-sm text-white/70">{label}</span>
      <div
        onClick={() => onChange(!value)}
        className="w-12 h-6 rounded-full cursor-pointer transition-all duration-300 relative"
        style={{ background: value ? '#00d4ff' : 'rgba(255,255,255,0.1)', boxShadow: value ? '0 0 12px rgba(0,212,255,0.4)' : 'none' }}
      >
        <motion.div
          animate={{ x: value ? 24 : 2 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-lg"
        />
      </div>
    </div>
  );
}

function Step1({ data, onChange }) {
  return (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-white mb-6">Patient Profile</h3>
      <div className="grid grid-cols-2 gap-4">
        {[
          { label: 'Full Name', key: 'name', placeholder: 'Rahul Mehta' },
          { label: 'Patient ID', key: 'pid', placeholder: 'P-0042' },
          { label: 'Age', key: 'age', placeholder: '52', type: 'number' },
          { label: 'Gender', key: 'gender', placeholder: 'Male' },
          { label: 'Phone', key: 'phone', placeholder: '+91 9876543210' },
          { label: 'Referring Doctor', key: 'doctor', placeholder: 'Dr. Aanya Sharma' },
        ].map((f) => (
          <div key={f.key}>
            <label className="block text-xs font-semibold text-white/40 uppercase tracking-wider mb-2">{f.label}</label>
            <input
              type={f.type || 'text'}
              placeholder={f.placeholder}
              value={data[f.key] || ''}
              onChange={(e) => onChange({ ...data, [f.key]: e.target.value })}
              className="input-field"
            />
          </div>
        ))}
      </div>
      <div className="space-y-3">
        <label className="block text-xs font-semibold text-white/40 uppercase tracking-wider">Risk Factors</label>
        {[
          ['Tobacco Use', 'tobacco'],
          ['Alcohol Consumption', 'alcohol'],
          ['Betel Nut Use', 'betel'],
          ['Family History of Cancer', 'family'],
        ].map(([label, key]) => (
          <Toggle key={key} label={label} value={data[key]} onChange={(v) => onChange({ ...data, [key]: v })} />
        ))}
      </div>
    </div>
  );
}

function Step2({ data, onChange }) {
  const sites = ['Tongue', 'Floor of Mouth', 'Buccal Mucosa', 'Gingiva', 'Palate', 'Lip'];
  const durations = ['< 2 weeks', '2–4 weeks', '1–3 months', '> 3 months'];
  return (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-white mb-6">Clinical Details</h3>
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label className="block text-xs font-semibold text-white/40 uppercase tracking-wider mb-2">Lesion Site</label>
          <div className="flex flex-wrap gap-2">
            {sites.map((s) => (
              <motion.button
                key={s}
                whileTap={{ scale: 0.95 }}
                onClick={() => onChange({ ...data, site: s })}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${data.site === s ? 'bg-neon-blue text-navy-900' : 'glass-card text-white/50 hover:text-white'}`}
                style={data.site === s ? { boxShadow: '0 0 15px rgba(0,212,255,0.4)' } : {}}
              >
                {s}
              </motion.button>
            ))}
          </div>
        </div>
        <div className="col-span-2">
          <label className="block text-xs font-semibold text-white/40 uppercase tracking-wider mb-2">
            Lesion Size: <span className="text-neon-blue">{data.size || 10} mm</span>
          </label>
          <input
            type="range"
            min="1"
            max="50"
            value={data.size || 10}
            onChange={(e) => onChange({ ...data, size: e.target.value })}
            className="w-full accent-cyan-400"
          />
          <div className="flex justify-between text-xs text-white/30 mt-1">
            <span>1mm</span><span>25mm</span><span>50mm</span>
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-white/40 uppercase tracking-wider mb-2">Duration</label>
          <select
            value={data.duration || ''}
            onChange={(e) => onChange({ ...data, duration: e.target.value })}
            className="input-field"
          >
            <option value="" className="bg-navy-900">Select duration</option>
            {durations.map((d) => <option key={d} value={d} className="bg-navy-900">{d}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-white/40 uppercase tracking-wider mb-2">Lesion Color</label>
          <select
            value={data.color || ''}
            onChange={(e) => onChange({ ...data, color: e.target.value })}
            className="input-field"
          >
            <option value="" className="bg-navy-900">Select color</option>
            {['White (Leukoplakia)', 'Red (Erythroplakia)', 'Mixed', 'Ulcerated'].map((c) => (
              <option key={c} value={c} className="bg-navy-900">{c}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="space-y-3">
        {[
          ['Pain or discomfort', 'pain'],
          ['Difficulty swallowing', 'dysphagia'],
          ['Lymph node involvement', 'lymph'],
        ].map(([label, key]) => (
          <Toggle key={key} label={label} value={data[key]} onChange={(v) => onChange({ ...data, [key]: v })} />
        ))}
      </div>
    </div>
  );
}

function Step3({ data, onChange }) {
  const genes = [
    { gene: 'TP53', desc: 'Tumor suppressor' },
    { gene: 'CDKN2A', desc: 'Cell cycle regulator' },
    { gene: 'PIK3CA', desc: 'PI3K pathway' },
    { gene: 'PTEN', desc: 'Phosphatase' },
    { gene: 'HRAS', desc: 'RAS oncogene' },
    { gene: 'NOTCH1', desc: 'Notch signaling' },
    { gene: 'FAT1', desc: 'Tumor suppressor' },
    { gene: 'CASP8', desc: 'Apoptosis regulator' },
  ];
  const statuses = ['Positive', 'Negative', 'Unknown'];
  const colors = { Positive: '#ef4444', Negative: '#22c55e', Unknown: '#f59e0b' };

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-white mb-6">Genomic Data</h3>
      <p className="text-sm text-white/40">Select mutation status for each gene marker.</p>
      <div className="grid grid-cols-2 gap-3">
        {genes.map(({ gene, desc }) => {
          const current = data[gene] || 'Unknown';
          return (
            <div key={gene} className="glass-card p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="text-sm font-bold text-white">{gene}</div>
                  <div className="text-xs text-white/40">{desc}</div>
                </div>
                <span
                  className="text-xs font-semibold px-2 py-1 rounded-full"
                  style={{ color: colors[current], background: `${colors[current]}20`, border: `1px solid ${colors[current]}40` }}
                >
                  {current}
                </span>
              </div>
              <div className="flex gap-1">
                {statuses.map((s) => (
                  <motion.button
                    key={s}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => onChange({ ...data, [gene]: s })}
                    className="flex-1 py-1 rounded-lg text-xs font-medium transition-all"
                    style={{
                      background: current === s ? `${colors[s]}30` : 'rgba(255,255,255,0.05)',
                      color: current === s ? colors[s] : 'rgba(255,255,255,0.3)',
                      border: `1px solid ${current === s ? colors[s] + '40' : 'transparent'}`,
                    }}
                  >
                    {s}
                  </motion.button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Step4({ data, onChange }) {
  const [preview, setPreview] = useState(null);
  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreview(url);
      onChange({ ...data, image: file, imageUrl: url });
    }
  }, [data, onChange]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.png', '.jpg', '.jpeg', '.webp'] },
    maxFiles: 1,
  });

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-white mb-6">Image Upload</h3>
      <div
        {...getRootProps()}
        className="relative border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-300"
        style={{
          borderColor: isDragActive ? '#00d4ff' : 'rgba(255,255,255,0.1)',
          background: isDragActive ? 'rgba(0,212,255,0.05)' : 'rgba(255,255,255,0.02)',
          boxShadow: isDragActive ? '0 0 30px rgba(0,212,255,0.15)' : 'none',
        }}
      >
        <input {...getInputProps()} />
        <motion.div
          animate={{ scale: isDragActive ? 1.1 : 1 }}
          className="flex flex-col items-center gap-4"
        >
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center"
            style={{ background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.2)' }}
          >
            <Upload size={28} className="text-neon-blue" />
          </div>
          <div>
            <p className="text-white font-semibold mb-1">
              {isDragActive ? 'Drop image here' : 'Drag & drop oral image'}
            </p>
            <p className="text-xs text-white/40">PNG, JPG, WEBP · Max 10MB</p>
          </div>
          <span className="btn-ghost text-xs">Browse files</span>
        </motion.div>
      </div>

      {preview && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative glass-card p-4"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-white">Image Preview</span>
            <ZoomIn size={16} className="text-white/40" />
          </div>
          <img
            src={preview}
            alt="Uploaded oral image"
            className="w-full max-h-64 object-contain rounded-xl"
          />
          <div className="mt-3 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400" style={{ boxShadow: '0 0 6px #22c55e' }} />
            <span className="text-xs text-green-400">Image ready for analysis</span>
          </div>
        </motion.div>
      )}

      <div className="flex items-center gap-4">
        <div className="flex-1 h-px bg-white/10" />
        <span className="text-xs text-white/30">or</span>
        <div className="flex-1 h-px bg-white/10" />
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full glass-card p-4 flex items-center justify-center gap-3 hover:border-neon-blue/20 transition-all"
      >
        <Camera size={18} className="text-neon-blue" />
        <span className="text-sm text-white/70">Capture from Camera</span>
      </motion.button>
    </div>
  );
}

function Step5({ allData }) {
  const sections = [
    { title: 'Patient Profile', items: [
      ['Name', allData.profile?.name || '—'],
      ['Age', allData.profile?.age || '—'],
      ['Tobacco Use', allData.profile?.tobacco ? 'Yes' : 'No'],
      ['Alcohol', allData.profile?.alcohol ? 'Yes' : 'No'],
    ]},
    { title: 'Clinical Details', items: [
      ['Site', allData.clinical?.site || '—'],
      ['Lesion Size', `${allData.clinical?.size || 10} mm`],
      ['Duration', allData.clinical?.duration || '—'],
      ['Color', allData.clinical?.color || '—'],
    ]},
    { title: 'Image', items: [
      ['Status', allData.image?.image ? '✓ Image uploaded' : '✗ No image'],
    ]},
  ];

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-white mb-6">Review & Submit</h3>
      {sections.map((sec) => (
        <div key={sec.title} className="glass-card p-5">
          <h4 className="text-sm font-bold text-white/60 uppercase tracking-wider mb-4">{sec.title}</h4>
          <div className="grid grid-cols-2 gap-3">
            {sec.items.map(([k, v]) => (
              <div key={k}>
                <div className="text-xs text-white/30">{k}</div>
                <div className="text-sm font-semibold text-white mt-0.5">{v}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
      <div className="glass-card p-5 border border-neon-blue/20" style={{ background: 'rgba(0,212,255,0.03)' }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-neon-blue/10 flex items-center justify-center">
            <Dna size={18} className="text-neon-blue" />
          </div>
          <div>
            <div className="text-sm font-semibold text-white">AI Analysis Ready</div>
            <div className="text-xs text-white/40">Multimodal inference · Est. &lt; 2 seconds</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function WizardPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [profileData, setProfileData] = useState({});
  const [clinicalData, setClinicalData] = useState({});
  const [genomicData, setGenomicData] = useState({});
  const [imageData, setImageData] = useState({});

  const allData = { profile: profileData, clinical: clinicalData, genomic: genomicData, image: imageData };

  const handleNext = () => {
    if (step < 5) setStep(step + 1);
    else {
      navigate('/processing');
    }
  };

  return (
    <PageWrapper>
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex-1 ml-64">
          <Topbar title="New Analysis" />
          <main className="pt-24 px-8 pb-12">
            <StepIndicator current={step} />

            <div className="max-w-3xl mx-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.35, ease: 'easeInOut' }}
                  className="glass-card p-8"
                >
                  {step === 1 && <Step1 data={profileData} onChange={setProfileData} />}
                  {step === 2 && <Step2 data={clinicalData} onChange={setClinicalData} />}
                  {step === 3 && <Step3 data={genomicData} onChange={setGenomicData} />}
                  {step === 4 && <Step4 data={imageData} onChange={setImageData} />}
                  {step === 5 && <Step5 allData={allData} />}

                  <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/5">
                    <motion.button
                      whileHover={{ x: -4 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => step > 1 ? setStep(step - 1) : navigate('/dashboard')}
                      className="btn-ghost"
                    >
                      <ChevronLeft size={16} /> Back
                    </motion.button>

                    <div className="text-xs text-white/30">Step {step} of 5</div>

                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={handleNext}
                      className="btn-primary"
                      style={step === 5 ? { boxShadow: '0 0 30px rgba(0,212,255,0.6)' } : {}}
                    >
                      {step === 5 ? (
                        <>Run AI Analysis <Dna size={16} /></>
                      ) : (
                        <>Next <ChevronRight size={16} /></>
                      )}
                    </motion.button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </main>
        </div>
      </div>
    </PageWrapper>
  );
}
