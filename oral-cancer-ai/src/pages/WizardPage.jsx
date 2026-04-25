import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';
import {
  ChevronRight,
  ChevronLeft,
  User,
  Stethoscope,
  Dna,
  ImageIcon,
  ClipboardCheck,
  Check,
  Upload,
  Camera,
  Activity,
  Shield,
  Phone,
  IdCard,
  UserRound,
  Cigarette,
  Wine,
  HeartPulse,
  Sparkles,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import PageWrapper from '../components/PageWrapper';

const STEPS = [
  { id: 1, label: 'Profile', icon: User },
  { id: 2, label: 'Clinical', icon: Stethoscope },
  { id: 3, label: 'Genomic', icon: Dna },
  { id: 4, label: 'Imaging', icon: ImageIcon },
  { id: 5, label: 'Review', icon: ClipboardCheck },
];

function FloatingInput({ icon: Icon, label, value, onChange, type = 'text', placeholder = '' }) {
  return (
    <label className="relative block">
      <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-300">
        <Icon size={16} />
      </div>
      <input
        type={type}
        value={value || ''}
        onChange={onChange}
        placeholder={placeholder}
        className="field pl-12"
      />
      <span className="absolute left-12 -top-2 bg-white px-1 text-xs text-ink-400 font-medium">
        {label}
      </span>
    </label>
  );
}

function RiskFactorCard({ icon: Icon, title, desc, active, onClick }) {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`w-full rounded-2xl border p-5 text-left transition-all ${
        active
          ? 'border-brand-300 bg-brand-50 shadow-md'
          : 'border-ink-200 bg-white hover:border-brand-200 hover:bg-surface-50'
      }`}
    >
      <div className={`mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl ${
        active ? 'bg-brand-600 text-white' : 'bg-surface-100 text-ink-400'
      }`}>
        <Icon size={20} />
      </div>
      <div className="text-sm font-bold text-ink-900">{title}</div>
      <div className="mt-1 text-xs text-ink-500">{desc}</div>
    </motion.button>
  );
}

function StepBar({ current }) {
  return (
    <div className="card p-4 bg-white shadow-sm">
      <div className="flex items-center gap-2 md:gap-3">
        {STEPS.map((step, i) => {
          const done = current > step.id;
          const active = current === step.id;
          return (
            <div key={step.id} className="flex items-center flex-1">
              <motion.div
                animate={{
                  scale: active ? 1.05 : 1,
                }}
                className={`h-10 min-w-10 rounded-xl flex items-center justify-center border-2 text-xs font-bold transition-all ${
                  done
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-700'
                    : active
                      ? 'bg-brand-600 border-brand-600 text-white shadow-blue'
                      : 'bg-surface-50 border-ink-200 text-ink-400'
                }`}
              >
                {done ? <Check size={16} /> : <step.icon size={16} />}
              </motion.div>
              <div className="ml-2 hidden sm:block text-xs text-ink-600 font-semibold">{step.label}</div>
              {i < STEPS.length - 1 && (
                <div className="mx-2 md:mx-3 h-0.5 flex-1 bg-ink-100 relative overflow-hidden rounded-full">
                  <motion.div
                    className="absolute left-0 top-0 h-full bg-brand-600"
                    animate={{ width: done ? '100%' : '0%' }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Step1({ data, onChange }) {
  return (
    <div className="space-y-6">
      <div>
        <div className="section-label mb-2">Step 1 • Profile</div>
        <h3 className="text-2xl font-black text-ink-900">Patient Profile</h3>
        <p className="mt-2 text-sm text-ink-500">Capture demographic baseline and behavioral risk factors.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FloatingInput icon={UserRound} label="Full Name" value={data.name} onChange={(e) => onChange({ ...data, name: e.target.value })} placeholder="Rahul Mehta" />
        <FloatingInput icon={IdCard} label="Patient ID" value={data.pid} onChange={(e) => onChange({ ...data, pid: e.target.value })} placeholder="P-0042" />
        <FloatingInput icon={Activity} label="Age" value={data.age} onChange={(e) => onChange({ ...data, age: e.target.value })} type="number" placeholder="52" />
        <FloatingInput icon={Phone} label="Contact Number" value={data.phone} onChange={(e) => onChange({ ...data, phone: e.target.value })} placeholder="+91 XXXXX XXXXX" />
      </div>

      <div>
        <div className="mb-3 text-sm font-semibold text-ink-700">Gender</div>
        <div className="grid grid-cols-3 gap-3">
          {['Male', 'Female', 'Other'].map((g) => {
            const active = data.gender === g;
            return (
              <motion.button
                key={g}
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onChange({ ...data, gender: g })}
                className={`rounded-xl border-2 py-3 text-sm font-bold transition-all ${
                  active
                    ? 'border-brand-600 bg-brand-50 text-brand-700 shadow-sm'
                    : 'border-ink-200 bg-white text-ink-600 hover:border-brand-300'
                }`}
              >
                {g}
              </motion.button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="mb-3 text-sm font-semibold text-ink-700">Risk Factors</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <RiskFactorCard
            icon={Cigarette}
            title="Tobacco"
            desc="Current or prior smoking/chewing"
            active={!!data.tobacco}
            onClick={() => onChange({ ...data, tobacco: !data.tobacco })}
          />
          <RiskFactorCard
            icon={Wine}
            title="Alcohol"
            desc="Frequent or heavy consumption"
            active={!!data.alcohol}
            onClick={() => onChange({ ...data, alcohol: !data.alcohol })}
          />
          <RiskFactorCard
            icon={HeartPulse}
            title="Oral Hygiene"
            desc="Poor hygiene / chronic irritation"
            active={!!data.hygiene}
            onClick={() => onChange({ ...data, hygiene: !data.hygiene })}
          />
        </div>
      </div>
    </div>
  );
}

function Step2({ data, onChange }) {
  const sites = ['Tongue', 'Floor of Mouth', 'Buccal Mucosa', 'Gingiva', 'Palate', 'Lip'];
  const durations = ['< 2 weeks', '2-4 weeks', '1-3 months', '> 3 months'];
  const dietLevels = ['High', 'Medium', 'Low'];

  const riskFactors = [
    { key: 'tobaccoUse', label: 'Tobacco Use', icon: Cigarette },
    { key: 'alcoholConsumption', label: 'Alcohol Consumption', icon: Wine },
    { key: 'hpvInfection', label: 'HPV Infection', icon: Shield },
    { key: 'betelQuidUse', label: 'Betel Quid Use', icon: Cigarette },
    { key: 'chronicSunExposure', label: 'Chronic Sun Exposure', icon: Activity },
    { key: 'poorOralHygiene', label: 'Poor Oral Hygiene', icon: HeartPulse },
    { key: 'familyHistoryCancer', label: 'Family History of Cancer', icon: User },
    { key: 'compromisedImmuneSystem', label: 'Compromised Immune System', icon: Shield },
  ];

  const symptoms = [
    { key: 'oralLesions', label: 'Oral Lesions' },
    { key: 'unexplainedBleeding', label: 'Unexplained Bleeding' },
    { key: 'difficultySwallowing', label: 'Difficulty Swallowing' },
    { key: 'whiteRedPatches', label: 'White or Red Patches in Mouth' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <div className="section-label mb-2">Step 2 • Clinical</div>
        <h3 className="text-2xl font-black text-ink-900">Clinical Assessment</h3>
        <p className="mt-2 text-sm text-ink-500">Document risk factors, symptoms, and lesion characteristics.</p>
      </div>

      {/* Risk Factors */}
      <div>
        <div className="mb-3 text-sm font-bold text-ink-900">Risk Factors</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {riskFactors.map(({ key, label, icon: Icon }) => {
            const active = !!data[key];
            return (
              <motion.button
                key={key}
                type="button"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onChange({ ...data, [key]: !data[key] })}
                className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                  active
                    ? 'border-brand-600 bg-brand-50'
                    : 'border-ink-200 bg-white hover:border-brand-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon size={18} className={active ? 'text-brand-600' : 'text-ink-400'} />
                  <span className={`text-sm font-semibold ${active ? 'text-brand-700' : 'text-ink-700'}`}>
                    {label}
                  </span>
                </div>
                <div className={`text-xs font-bold px-3 py-1 rounded-full ${
                  active ? 'bg-brand-600 text-white' : 'bg-ink-100 text-ink-500'
                }`}>
                  {active ? 'Yes' : 'No'}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Diet */}
      <div>
        <div className="mb-3 text-sm font-bold text-ink-900">Diet (Fruits & Vegetables Intake)</div>
        <div className="grid grid-cols-3 gap-3">
          {dietLevels.map((level) => {
            const active = data.dietFruitsVegetables === level;
            return (
              <motion.button
                key={level}
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onChange({ ...data, dietFruitsVegetables: level })}
                className={`rounded-xl border-2 py-3 text-sm font-bold transition-all ${
                  active
                    ? 'border-brand-600 bg-brand-50 text-brand-700 shadow-sm'
                    : 'border-ink-200 bg-white text-ink-600 hover:border-brand-300'
                }`}
              >
                {level}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Symptoms */}
      <div>
        <div className="mb-3 text-sm font-bold text-ink-900">Clinical Symptoms</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {symptoms.map(({ key, label }) => {
            const active = !!data[key];
            return (
              <motion.button
                key={key}
                type="button"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onChange({ ...data, [key]: !data[key] })}
                className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                  active
                    ? 'border-amber-500 bg-amber-50'
                    : 'border-ink-200 bg-white hover:border-amber-300'
                }`}
              >
                <span className={`text-sm font-semibold ${active ? 'text-amber-700' : 'text-ink-700'}`}>
                  {label}
                </span>
                <div className={`text-xs font-bold px-3 py-1 rounded-full ${
                  active ? 'bg-amber-600 text-white' : 'bg-ink-100 text-ink-500'
                }`}>
                  {active ? 'Yes' : 'No'}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Lesion Details */}
      <div className="pt-4 border-t border-ink-100">
        <div className="mb-3 text-sm font-bold text-ink-900">Lesion Details (if applicable)</div>
        
        <div className="space-y-4">
          <div>
            <div className="mb-2 text-xs font-semibold text-ink-600">Lesion Site</div>
            <div className="flex flex-wrap gap-2">
              {sites.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => onChange({ ...data, lesionSite: s })}
                  className={`rounded-xl border-2 px-4 py-2 text-xs font-bold transition-all ${
                    data.lesionSite === s
                      ? 'border-brand-600 bg-brand-50 text-brand-700'
                      : 'border-ink-200 bg-white text-ink-600 hover:border-brand-300'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between text-xs font-semibold text-ink-600">
              <span>Lesion Size</span>
              <span className="rounded-full bg-brand-50 border border-brand-200 px-3 py-1 text-brand-700 font-bold">{data.lesionSize || 10} mm</span>
            </div>
            <input
              type="range"
              min="1"
              max="50"
              value={data.lesionSize || 10}
              onChange={(e) => onChange({ ...data, lesionSize: e.target.value })}
              className="w-full accent-brand-600"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <div className="mb-2 text-xs font-semibold text-ink-600">Duration</div>
              <select
                value={data.lesionDuration || ''}
                onChange={(e) => onChange({ ...data, lesionDuration: e.target.value })}
                className="field"
              >
                <option value="">Select duration</option>
                {durations.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <div className="mb-2 text-xs font-semibold text-ink-600">Additional Flags</div>
              <div className="flex items-center gap-2">
                {[
                  ['Pain', 'painPresent'],
                  ['Bleeding', 'bleedingPresent'],
                  ['Lymph Nodes', 'lymphNodes'],
                ].map(([label, key]) => {
                  const active = !!data[key];
                  return (
                    <motion.button
                      key={key}
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => onChange({ ...data, [key]: !data[key] })}
                      className={`rounded-full border-2 px-3 py-1.5 text-xs font-bold transition-all ${
                        active
                          ? 'border-red-500 bg-red-50 text-red-700'
                          : 'border-ink-200 bg-white text-ink-600'
                      }`}
                    >
                      {label}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Step3({ data, onChange }) {
  const genes = ['TP53', 'CDKN2A', 'PIK3CA', 'PTEN', 'HRAS', 'NOTCH1', 'FAT1', 'CASP8'];
  const statuses = ['Positive', 'Negative', 'Unknown'];

  const badgeClass = (status) => {
    if (status === 'Positive') return 'bg-red-50 text-red-700 border-red-300';
    if (status === 'Negative') return 'bg-emerald-50 text-emerald-700 border-emerald-300';
    return 'bg-amber-50 text-amber-700 border-amber-300';
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="section-label mb-2">Step 3 • Genomic</div>
        <h3 className="text-2xl font-black text-ink-900">Genomic Mutation Matrix</h3>
        <p className="mt-2 text-sm text-ink-500">Use status badges to encode mutation outcomes.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {genes.map((gene, idx) => {
          const status = data[gene] || 'Unknown';
          return (
            <motion.div
              key={gene}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.03 }}
              className="card p-4 bg-white"
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="text-sm font-bold text-ink-900">{gene}</div>
                <span className={`rounded-full border px-2.5 py-1 text-xs font-bold ${badgeClass(status)}`}>{status}</span>
              </div>
              <div className="flex gap-2">
                {statuses.map((s) => (
                  <motion.button
                    key={s}
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => onChange({ ...data, [gene]: s })}
                    className={`flex-1 rounded-lg border-2 px-2 py-1.5 text-xs font-bold transition-all ${
                      s === status ? badgeClass(s) : 'border-ink-200 bg-white text-ink-600'
                    }`}
                  >
                    {s}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function Step4({ data, onChange }) {
  const [preview, setPreview] = useState(data.imageUrl || null);

  const onDrop = useCallback((files) => {
    const f = files[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    setPreview(url);
    onChange({ ...data, image: f, imageUrl: url });
  }, [data, onChange]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.png', '.jpg', '.jpeg', '.webp'] },
    maxFiles: 1,
  });

  return (
    <div className="space-y-6">
      <div>
        <div className="section-label mb-2">Step 4 • Imaging</div>
        <h3 className="text-2xl font-black text-ink-900">Oral Image Upload</h3>
        <p className="mt-2 text-sm text-ink-500">Drop intraoral capture for visual lesion analysis.</p>
      </div>

      <div
        {...getRootProps()}
        className={`relative overflow-hidden rounded-2xl border-2 border-dashed p-12 text-center cursor-pointer transition-all ${
          isDragActive
            ? 'border-brand-500 bg-brand-50'
            : 'border-ink-200 bg-surface-50 hover:border-brand-400 hover:bg-brand-50/50'
        }`}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center gap-4">
          <div className="h-20 w-20 rounded-2xl border-2 border-brand-200 bg-brand-50 flex items-center justify-center text-brand-600">
            <Upload size={32} />
          </div>
          <div>
            <div className="text-lg font-bold text-ink-900">Drag & drop oral scan</div>
            <div className="mt-1 text-sm text-ink-500">PNG / JPG / WEBP • max 10MB • min 800x600</div>
          </div>
          <span className="btn-primary px-6 py-2.5 text-sm">
            Browse Files
          </span>
        </div>
      </div>

      {preview && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-4 bg-white"
        >
          <div className="mb-3 flex items-center justify-between">
            <div className="text-sm font-bold text-ink-900">Scan Preview</div>
            <div className="text-xs rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-brand-700 font-bold">Ready</div>
          </div>
          <div className="relative rounded-xl overflow-hidden border border-ink-200">
            <img src={preview} alt="preview" className="w-full max-h-72 object-contain bg-surface-50" />
          </div>
        </motion.div>
      )}

      <button type="button" className="btn-outline w-full">
        <Camera size={18} /> Capture from Camera
      </button>
    </div>
  );
}

function Step5({ allData }) {
  const genomicPositive = Object.entries(allData.genomic || {}).filter(([, v]) => v === 'Positive').length;
  
  const countRiskFactors = () => {
    const factors = [
      'tobaccoUse', 'alcoholConsumption', 'hpvInfection', 'betelQuidUse',
      'chronicSunExposure', 'poorOralHygiene', 'familyHistoryCancer', 'compromisedImmuneSystem'
    ];
    return factors.filter(f => allData.clinical?.[f]).length;
  };
  
  const countSymptoms = () => {
    const symptoms = ['oralLesions', 'unexplainedBleeding', 'difficultySwallowing', 'whiteRedPatches'];
    return symptoms.filter(s => allData.clinical?.[s]).length;
  };
  
  return (
    <div className="space-y-6">
      <div>
        <div className="section-label mb-2">Step 5 • Review</div>
        <h3 className="text-2xl font-black text-ink-900">Review & Run AI Analysis</h3>
        <p className="mt-2 text-sm text-ink-500">Validate captured signals before multimodal inference.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card p-4 bg-white">
          <div className="text-xs text-ink-400 font-semibold mb-1">Patient Profile</div>
          <div className="text-sm font-bold text-ink-900">{allData.profile?.name || 'Unnamed patient'}</div>
          <div className="mt-2 text-xs text-ink-500">
            ID: {allData.profile?.pid || '-'} • Age: {allData.profile?.age || '-'} • Gender: {allData.profile?.gender || '-'}
          </div>
        </div>
        
        <div className="card p-4 bg-white">
          <div className="text-xs text-ink-400 font-semibold mb-1">Risk Factors</div>
          <div className="text-sm font-bold text-ink-900">{countRiskFactors()} factors identified</div>
          <div className="mt-2 text-xs text-ink-500">
            Diet: {allData.clinical?.dietFruitsVegetables || 'Not specified'}
          </div>
        </div>
        
        <div className="card p-4 bg-white">
          <div className="text-xs text-ink-400 font-semibold mb-1">Clinical Symptoms</div>
          <div className="text-sm font-bold text-ink-900">{countSymptoms()} symptoms present</div>
          <div className="mt-2 text-xs text-ink-500">
            Requires clinical attention
          </div>
        </div>
        
        <div className="card p-4 bg-white">
          <div className="text-xs text-ink-400 font-semibold mb-1">Lesion Details</div>
          <div className="text-sm font-bold text-ink-900">{allData.clinical?.lesionSite || 'Not specified'}</div>
          <div className="mt-2 text-xs text-ink-500">
            Size: {allData.clinical?.lesionSize || 10} mm • Duration: {allData.clinical?.lesionDuration || '-'}
          </div>
        </div>
        
        <div className="card p-4 bg-white">
          <div className="text-xs text-ink-400 font-semibold mb-1">Genomic Signals</div>
          <div className="text-sm font-bold text-ink-900">{genomicPositive} positive markers</div>
          <div className="mt-2 text-xs text-ink-500">Panel status encoded for TP53, CDKN2A, PIK3CA and others.</div>
        </div>
        
        <div className="card p-4 bg-white">
          <div className="text-xs text-ink-400 font-semibold mb-1">Imaging</div>
          <div className="text-sm font-bold text-ink-900">{allData.image?.image ? 'Scan attached' : 'No scan attached'}</div>
          <div className="mt-2 text-xs text-ink-500">GradCAM and explainability will be generated post-inference.</div>
        </div>
      </div>

      <div className="rounded-2xl border border-brand-200 bg-brand-50 p-4 flex items-start gap-3">
        <Shield size={20} className="text-brand-600 mt-0.5" />
        <div>
          <div className="text-sm font-bold text-ink-900">Clinical AI Safety Checks Ready</div>
          <div className="text-xs text-ink-600 mt-1">
            All {countRiskFactors()} risk factors, {countSymptoms()} symptoms, and {genomicPositive} genomic markers will be analyzed. 
            Model confidence calibration, feature explainability and triage recommendation will be included.
          </div>
        </div>
      </div>
    </div>
  );
}

function LaunchOverlay() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[90] bg-white/95 backdrop-blur-xl flex items-center justify-center"
    >
      <div className="w-full max-w-2xl px-8 text-center">
        <div className="relative mx-auto h-32 w-32 mb-8">
          <motion.div
            className="absolute inset-0 rounded-full border-4 border-brand-200"
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          />
          <div className="absolute inset-4 rounded-full bg-brand-600 flex items-center justify-center">
            <Activity size={40} className="text-white" />
          </div>
        </div>
        <h3 className="text-3xl font-black text-ink-900">Analyzing multimodal patient data...</h3>
        <p className="mt-3 text-base text-ink-500">Clinical + genomic + imaging models are synchronizing for risk prediction.</p>
        <div className="mt-8 h-2 w-full rounded-full bg-surface-100 overflow-hidden">
          <motion.div
            className="h-full bg-brand-600"
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          />
        </div>
      </div>
    </motion.div>
  );
}

export default function WizardPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isLaunching, setLaunching] = useState(false);
  const [isSaving, setSaving] = useState(false);
  const [patientId, setPatientId] = useState(null); // Track created patient ID
  const [profileData, setProfile] = useState({});
  const [clinData, setClinical] = useState({});
  const [genomData, setGenomic] = useState({});
  const [imgData, setImage] = useState({});

  const allData = { profile: profileData, clinical: clinData, genomic: genomData, image: imgData };

  const savePatientData = async (currentStep) => {
    setSaving(true);
    
    try {
      const token = localStorage.getItem('oral_ai_token');
      
      const patientData = {
        // Profile
        patientId: profileData.pid || `P-${Date.now()}`,
        name: profileData.name || 'Unnamed Patient',
        age: profileData.age || 0,
        gender: profileData.gender,
        phone: profileData.phone,
        
        // Clinical risk factors from Step 2
        tobaccoUse: clinData.tobaccoUse,
        alcoholConsumption: clinData.alcoholConsumption,
        hpvInfection: clinData.hpvInfection,
        betelQuidUse: clinData.betelQuidUse,
        chronicSunExposure: clinData.chronicSunExposure,
        poorOralHygiene: clinData.poorOralHygiene,
        dietFruitsVegetables: clinData.dietFruitsVegetables,
        familyHistoryCancer: clinData.familyHistoryCancer,
        compromisedImmuneSystem: clinData.compromisedImmuneSystem,
        
        // Clinical symptoms
        oralLesions: clinData.oralLesions,
        unexplainedBleeding: clinData.unexplainedBleeding,
        difficultySwallowing: clinData.difficultySwallowing,
        whiteRedPatches: clinData.whiteRedPatches,
        
        // Lesion details
        lesionSite: clinData.lesionSite,
        lesionSize: clinData.lesionSize,
        lesionDuration: clinData.lesionDuration,
        painPresent: clinData.painPresent,
        bleedingPresent: clinData.bleedingPresent,
        lymphNodes: clinData.lymphNodes,
        
        // Genomic data
        genomicData: genomData,
        
        // Image
        imageUrl: imgData.imageUrl,
        
        // Metadata
        risk: 0, // Will be calculated by AI
        status: currentStep === 5 ? 'Review' : 'Draft'
      };
      
      let response;
      
      if (patientId) {
        // Update existing patient
        response = await fetch(`http://localhost:3001/api/patients/${patientId}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(patientData)
        });
      } else {
        // Create new patient
        response = await fetch('http://localhost:3001/api/patients', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(patientData)
        });
      }
      
      if (!response.ok) {
        throw new Error('Failed to save patient data');
      }
      
      const savedPatient = await response.json();
      
      // Store patient ID for subsequent updates
      if (!patientId) {
        setPatientId(savedPatient.id);
      }
      
      setSaving(false);
      return savedPatient;
    } catch (error) {
      console.error('Error saving patient:', error);
      setSaving(false);
      throw error;
    }
  };

  const next = async () => {
    if (step < 5) {
      // Save current data before moving to next step
      try {
        await savePatientData(step);
        setStep((s) => s + 1);
      } catch (error) {
        alert('Failed to save data. Please try again.');
      }
      return;
    }
    
    // Final submit - save and navigate to processing
    setLaunching(true);
    
    try {
      const savedPatient = await savePatientData(5);
      
      // Navigate to processing page with patient ID
      setTimeout(() => navigate('/processing', { state: { patientId: savedPatient.id } }), 1600);
    } catch (error) {
      alert('Failed to save patient data. Please try again.');
      setLaunching(false);
    }
  };

  const back = () => {
    if (step > 1) setStep((s) => s - 1);
    else navigate('/patients');
  };

  return (
    <PageWrapper>
      <div className="min-h-screen bg-surface-50">
        <Navbar />

        <main className="max-w-7xl mx-auto px-8 pt-28 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-12 w-12 rounded-2xl bg-brand-600 flex items-center justify-center shadow-blue">
                  <Activity size={24} className="text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-black text-ink-900">New Patient Analysis</h1>
                  <p className="text-sm text-ink-500">AI-enabled multimodal intake workflow</p>
                </div>
              </div>
            </div>

            {/* Step Progress */}
            <div className="mb-8">
              <StepBar current={step} />
            </div>

            {/* Main Content Card */}
            <div className="card p-8 bg-white shadow-lg">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {step === 1 && <Step1 data={profileData} onChange={setProfile} />}
                  {step === 2 && <Step2 data={clinData} onChange={setClinical} />}
                  {step === 3 && <Step3 data={genomData} onChange={setGenomic} />}
                  {step === 4 && <Step4 data={imgData} onChange={setImage} />}
                  {step === 5 && <Step5 allData={allData} />}
                </motion.div>
              </AnimatePresence>

              {/* Navigation */}
              <div className="mt-8 pt-6 border-t border-ink-100 flex items-center justify-between">
                <button onClick={back} className="btn-outline" disabled={isSaving}>
                  <ChevronLeft size={18} /> Back
                </button>

                <div className="hidden sm:flex items-center gap-2">
                  {STEPS.map((s) => (
                    <div 
                      key={s.id} 
                      className={`h-2 rounded-full transition-all ${
                        s.id === step ? 'w-8 bg-brand-600' : s.id < step ? 'w-6 bg-brand-400' : 'w-6 bg-ink-200'
                      }`} 
                    />
                  ))}
                </div>

                <motion.button
                  whileHover={{ scale: isSaving ? 1 : 1.03 }}
                  whileTap={{ scale: isSaving ? 1 : 0.98 }}
                  onClick={next}
                  disabled={isSaving}
                  className={`btn-primary ${isSaving ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                  {isSaving ? (
                    <>
                      <Activity size={18} className="animate-spin" /> Saving...
                    </>
                  ) : step === 5 ? (
                    <>
                      <Sparkles size={18} /> Run Analysis
                    </>
                  ) : (
                    <>
                      Save & Next <ChevronRight size={18} />
                    </>
                  )}
                </motion.button>
              </div>
            </div>
          </motion.div>
        </main>

        <AnimatePresence>
          {isLaunching && <LaunchOverlay />}
        </AnimatePresence>
      </div>
    </PageWrapper>
  );
}
