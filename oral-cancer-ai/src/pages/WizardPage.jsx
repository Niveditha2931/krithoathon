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
  Microscope,
  BrainCircuit,
  Sparkles,
  Shield,
  Phone,
  IdCard,
  UserRound,
  Cigarette,
  Wine,
  HeartPulse,
} from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

const STEPS = [
  { id: 1, label: 'Profile', icon: User },
  { id: 2, label: 'Clinical', icon: Stethoscope },
  { id: 3, label: 'Genomic', icon: Dna },
  { id: 4, label: 'Imaging', icon: ImageIcon },
  { id: 5, label: 'Review', icon: ClipboardCheck },
];

const glowTransition = { duration: 0.35, ease: [0.22, 1, 0.36, 1] };

function FloatingInput({ icon: Icon, label, value, onChange, type = 'text', placeholder = '' }) {
  const active = (value || '').toString().length > 0;
  return (
    <label className="relative block">
      <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-cyan-200/70">
        <Icon size={15} />
      </div>
      <input
        type={type}
        value={value || ''}
        onChange={onChange}
        placeholder={placeholder}
        className="peer w-full rounded-2xl border border-white/15 bg-white/[0.04] pl-10 pr-3 pt-6 pb-2.5 text-sm text-white placeholder:text-transparent outline-none transition-all focus:border-cyan-300/70 focus:bg-white/[0.08]"
      />
      <span
        className={`pointer-events-none absolute left-10 transition-all text-xs ${
          active
            ? 'top-2 text-cyan-200/90'
            : 'top-1/2 -translate-y-1/2 text-white/45 peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-cyan-200/90'
        }`}
      >
        {label}
      </span>
    </label>
  );
}

function RiskFactorCard({ icon: Icon, title, desc, active, onClick, tone = 'cyan' }) {
  const toneMap = {
    cyan: 'from-cyan-500/25 to-blue-500/20 border-cyan-300/35 shadow-cyan-500/20',
    amber: 'from-amber-500/25 to-orange-500/20 border-amber-300/35 shadow-amber-500/20',
    green: 'from-emerald-500/25 to-teal-500/20 border-emerald-300/35 shadow-emerald-500/20',
  };
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`w-full rounded-2xl border p-4 text-left transition-all ${
        active
          ? `bg-gradient-to-br ${toneMap[tone]} shadow-lg`
          : 'border-white/15 bg-white/[0.03] hover:bg-white/[0.06]'
      }`}
    >
      <div className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-cyan-200">
        <Icon size={16} />
      </div>
      <div className="text-sm font-semibold text-white">{title}</div>
      <div className="mt-1 text-xs text-white/55">{desc}</div>
    </motion.button>
  );
}

function StepBar({ current }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
      <div className="flex items-center gap-2 md:gap-3">
        {STEPS.map((step, i) => {
          const done = current > step.id;
          const active = current === step.id;
          return (
            <div key={step.id} className="flex items-center flex-1">
              <motion.div
                animate={{
                  scale: active ? 1.04 : 1,
                  boxShadow: active ? '0 0 18px rgba(37,99,235,0.45)' : '0 0 0 rgba(0,0,0,0)',
                }}
                transition={glowTransition}
                className={`h-9 min-w-9 rounded-xl flex items-center justify-center border text-xs font-bold ${
                  done
                    ? 'bg-emerald-500/20 border-emerald-300/40 text-emerald-200'
                    : active
                      ? 'bg-blue-500/25 border-blue-300/45 text-blue-100'
                      : 'bg-white/[0.04] border-white/15 text-white/60'
                }`}
              >
                {done ? <Check size={14} /> : <step.icon size={14} />}
              </motion.div>
              <div className="ml-2 hidden sm:block text-[11px] text-white/75 font-semibold">{step.label}</div>
              {i < STEPS.length - 1 && (
                <div className="mx-2 md:mx-3 h-px flex-1 bg-white/10 relative overflow-hidden rounded-full">
                  <motion.div
                    className="absolute left-0 top-0 h-full bg-blue-400"
                    animate={{ width: done ? '100%' : '0%' }}
                    transition={{ duration: 0.35 }}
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

function LeftVisualPanel({ step }) {
  return (
    <div className="relative hidden lg:flex lg:w-[40%] flex-col justify-between p-10 xl:p-12 border-r border-white/10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(37,99,235,0.28),transparent_45%),radial-gradient(circle_at_80%_70%,rgba(16,185,129,0.12),transparent_40%)]" />
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '34px 34px',
        }}
      />

      <div className="relative flex items-center gap-3">
        <div className="h-11 w-11 rounded-2xl bg-blue-500/25 border border-blue-300/35 flex items-center justify-center text-blue-100">
          <BrainCircuit size={20} />
        </div>
        <div>
          <div className="text-sm font-extrabold text-white tracking-wide">OralAI Console</div>
          <div className="text-xs text-cyan-100/60">Multimodal Clinical Intelligence</div>
        </div>
      </div>

      <div className="relative my-8">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="mx-auto h-56 w-56 rounded-full border border-dashed border-cyan-300/25"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-10 rounded-full border border-blue-300/20"
        />
        <div className="absolute inset-16 rounded-full bg-gradient-to-br from-blue-500/40 to-cyan-400/20 border border-white/20 backdrop-blur-xl flex items-center justify-center">
          <Microscope size={42} className="text-cyan-100" />
        </div>
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute -left-2 top-12 rounded-full bg-white/10 border border-white/20 px-3 py-1 text-[10px] font-semibold text-cyan-100"
        >
          DNA SIGNAL
        </motion.div>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 4.5, repeat: Infinity }}
          className="absolute -right-1 bottom-16 rounded-full bg-white/10 border border-white/20 px-3 py-1 text-[10px] font-semibold text-blue-100"
        >
          LESION MAP
        </motion.div>
      </div>

      <div className="relative space-y-5">
        <div>
          <div className="text-[11px] uppercase tracking-[0.18em] text-cyan-200/70 mb-2">Realtime Analysis</div>
          <h2 className="text-3xl xl:text-4xl font-black text-white leading-tight">
            Analyzing Patient Risk Factors
          </h2>
          <p className="mt-3 text-sm text-white/65 leading-relaxed">
            Step {step} is being captured with structured clinical, genomic and imaging context for AI triage.
          </p>
        </div>

        <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-4">
          <div className="flex items-center justify-between text-xs text-white/65">
            <span>System Confidence</span>
            <span className="font-bold text-cyan-100">Live</span>
          </div>
          <div className="mt-2 h-2 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-cyan-400 to-blue-500"
              animate={{ width: ['42%', '76%', '58%', '82%'] }}
              transition={{ duration: 6, repeat: Infinity }}
            />
          </div>
          <div className="mt-2 text-[11px] text-white/50">Dynamic multimodal context assimilation in progress.</div>
        </div>
      </div>
    </div>
  );
}

function Step1({ data, onChange }) {
  return (
    <div className="space-y-7">
      <div>
        <div className="text-[11px] uppercase tracking-[0.14em] text-cyan-200/70">Step 1 • Profile</div>
        <h3 className="mt-1 text-2xl font-black text-white">Patient Profile</h3>
        <p className="mt-1 text-sm text-white/60">Capture demographic baseline and behavioral risk factors.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FloatingInput icon={UserRound} label="Full Name" value={data.name} onChange={(e) => onChange({ ...data, name: e.target.value })} placeholder="Rahul Mehta" />
        <FloatingInput icon={IdCard} label="Patient ID" value={data.pid} onChange={(e) => onChange({ ...data, pid: e.target.value })} placeholder="P-0042" />
        <FloatingInput icon={Activity} label="Age" value={data.age} onChange={(e) => onChange({ ...data, age: e.target.value })} type="number" placeholder="52" />
        <FloatingInput icon={Phone} label="Contact Number" value={data.phone} onChange={(e) => onChange({ ...data, phone: e.target.value })} placeholder="+91 XXXXX XXXXX" />
      </div>

      <div>
        <div className="mb-2 text-xs text-white/65">Gender</div>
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
                className={`rounded-2xl border py-3 text-sm font-semibold transition-all ${
                  active
                    ? 'border-blue-300/50 bg-blue-500/20 text-blue-100 shadow-[0_0_18px_rgba(37,99,235,0.25)]'
                    : 'border-white/15 bg-white/[0.03] text-white/70 hover:bg-white/[0.06]'
                }`}
              >
                {g}
              </motion.button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="mb-3 text-xs text-white/65">Risk Factors</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <RiskFactorCard
            icon={Cigarette}
            title="Tobacco"
            desc="Current or prior smoking/chewing"
            active={!!data.tobacco}
            onClick={() => onChange({ ...data, tobacco: !data.tobacco })}
            tone="amber"
          />
          <RiskFactorCard
            icon={Wine}
            title="Alcohol"
            desc="Frequent or heavy consumption"
            active={!!data.alcohol}
            onClick={() => onChange({ ...data, alcohol: !data.alcohol })}
            tone="cyan"
          />
          <RiskFactorCard
            icon={HeartPulse}
            title="Oral Hygiene"
            desc="Poor hygiene / chronic irritation"
            active={!!data.hygiene}
            onClick={() => onChange({ ...data, hygiene: !data.hygiene })}
            tone="green"
          />
        </div>
      </div>
    </div>
  );
}

function Step2({ data, onChange }) {
  const sites = ['Tongue', 'Floor of Mouth', 'Buccal Mucosa', 'Gingiva', 'Palate', 'Lip'];
  const durations = ['< 2 weeks', '2-4 weeks', '1-3 months', '> 3 months'];

  return (
    <div className="space-y-7">
      <div>
        <div className="text-[11px] uppercase tracking-[0.14em] text-cyan-200/70">Step 2 • Clinical</div>
        <h3 className="mt-1 text-2xl font-black text-white">Clinical Characteristics</h3>
        <p className="mt-1 text-sm text-white/60">Document lesion context and symptom signals.</p>
      </div>

      <div>
        <div className="mb-2 text-xs text-white/65">Lesion Site</div>
        <div className="flex flex-wrap gap-2">
          {sites.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onChange({ ...data, site: s })}
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all ${
                data.site === s
                  ? 'border-blue-300/50 bg-blue-500/20 text-blue-100'
                  : 'border-white/15 bg-white/[0.03] text-white/70 hover:bg-white/[0.06]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between text-xs text-white/65">
          <span>Lesion Size</span>
          <span className="rounded-full bg-blue-500/20 border border-blue-300/40 px-2.5 py-0.5 text-blue-100 font-bold">{data.size || 10} mm</span>
        </div>
        <input
          type="range"
          min="1"
          max="50"
          value={data.size || 10}
          onChange={(e) => onChange({ ...data, size: e.target.value })}
          className="w-full accent-blue-500"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <div className="mb-2 text-xs text-white/65">Duration</div>
          <select
            value={data.duration || ''}
            onChange={(e) => onChange({ ...data, duration: e.target.value })}
            className="w-full rounded-2xl border border-white/15 bg-white/[0.04] px-3 py-3 text-sm text-white outline-none"
          >
            <option value="">Select duration</option>
            {durations.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
        <div>
          <div className="mb-2 text-xs text-white/65">Clinical Flags</div>
          <div className="flex items-center gap-2">
            {[
              ['Pain', 'pain'],
              ['Bleeding', 'bleeding'],
              ['Lymph', 'lymph'],
            ].map(([label, key]) => {
              const active = !!data[key];
              return (
                <motion.button
                  key={key}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onChange({ ...data, [key]: !data[key] })}
                  className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? 'border-amber-300/50 bg-amber-500/20 text-amber-100'
                      : 'border-white/15 bg-white/[0.03] text-white/65'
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
  );
}

function Step3({ data, onChange }) {
  const genes = ['TP53', 'CDKN2A', 'PIK3CA', 'PTEN', 'HRAS', 'NOTCH1', 'FAT1', 'CASP8'];
  const statuses = ['Positive', 'Negative', 'Unknown'];

  const badgeClass = (status) => {
    if (status === 'Positive') return 'bg-red-500/15 text-red-100 border-red-300/40';
    if (status === 'Negative') return 'bg-emerald-500/15 text-emerald-100 border-emerald-300/40';
    return 'bg-amber-500/15 text-amber-100 border-amber-300/40';
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="text-[11px] uppercase tracking-[0.14em] text-cyan-200/70">Step 3 • Genomic</div>
        <h3 className="mt-1 text-2xl font-black text-white">Genomic Mutation Matrix</h3>
        <p className="mt-1 text-sm text-white/60">Use status badges to encode mutation outcomes.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {genes.map((gene, idx) => {
          const status = data[gene] || 'Unknown';
          return (
            <motion.div
              key={gene}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.03 }}
              className="rounded-2xl border border-white/15 bg-white/[0.04] p-3"
            >
              <div className="mb-2 flex items-center justify-between">
                <div className="text-sm font-bold text-white">{gene}</div>
                <span className={`rounded-full border px-2 py-1 text-[11px] font-semibold ${badgeClass(status)}`}>{status}</span>
              </div>
              <div className="flex gap-1.5">
                {statuses.map((s) => (
                  <motion.button
                    key={s}
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => onChange({ ...data, [gene]: s })}
                    className={`flex-1 rounded-lg border px-2 py-1.5 text-[11px] font-semibold transition-all ${
                      s === status ? badgeClass(s) : 'border-white/15 bg-white/[0.02] text-white/65'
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
        <div className="text-[11px] uppercase tracking-[0.14em] text-cyan-200/70">Step 4 • Imaging</div>
        <h3 className="mt-1 text-2xl font-black text-white">Oral Image Upload</h3>
        <p className="mt-1 text-sm text-white/60">Drop intraoral capture for visual lesion analysis.</p>
      </div>

      <div
        {...getRootProps()}
        className={`relative overflow-hidden rounded-3xl border-2 border-dashed p-10 md:p-12 text-center cursor-pointer transition-all ${
          isDragActive
            ? 'border-cyan-300/70 bg-cyan-500/10'
            : 'border-white/20 bg-white/[0.04] hover:border-cyan-300/50'
        }`}
      >
        <input {...getInputProps()} />
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{ opacity: [0.15, 0.4, 0.15] }}
          transition={{ duration: 2.3, repeat: Infinity }}
          style={{
            background: 'linear-gradient(120deg, transparent 20%, rgba(49,199,255,0.22) 50%, transparent 80%)',
          }}
        />
        <div className="relative flex flex-col items-center gap-4">
          <div className="h-20 w-20 rounded-3xl border border-white/20 bg-white/10 flex items-center justify-center text-cyan-100">
            <Upload size={30} />
          </div>
          <div>
            <div className="text-lg font-bold text-white">Drag & drop oral scan</div>
            <div className="mt-1 text-xs text-white/60">PNG / JPG / WEBP • max 10MB • min 800x600</div>
          </div>
          <span className="rounded-xl bg-blue-500 px-4 py-2 text-xs font-semibold text-white shadow-[0_0_20px_rgba(37,99,235,0.4)]">
            Browse Files
          </span>
        </div>
      </div>

      {preview && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-white/20 bg-white/[0.04] p-4"
        >
          <div className="mb-2 flex items-center justify-between">
            <div className="text-sm font-semibold text-white">Scan Preview</div>
            <div className="text-[11px] rounded-full border border-cyan-300/40 bg-cyan-500/15 px-2 py-1 text-cyan-100 font-semibold">Scan in progress</div>
          </div>
          <div className="relative rounded-2xl overflow-hidden border border-white/15">
            <img src={preview} alt="preview" className="w-full max-h-72 object-contain bg-[#081426]" />
            <motion.div
              animate={{ y: ['0%', '100%'] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
              className="absolute left-0 right-0 h-10 bg-gradient-to-b from-cyan-300/20 to-transparent"
            />
          </div>
        </motion.div>
      )}

      <button type="button" className="w-full rounded-2xl border border-white/20 bg-white/[0.04] py-3 text-sm font-semibold text-white/85 hover:bg-white/[0.07] transition-all">
        <Camera size={16} className="inline mr-2" /> Capture from Camera
      </button>
    </div>
  );
}

function Step5({ allData }) {
  const genomicPositive = Object.entries(allData.genomic || {}).filter(([, v]) => v === 'Positive').length;
  return (
    <div className="space-y-6">
      <div>
        <div className="text-[11px] uppercase tracking-[0.14em] text-cyan-200/70">Step 5 • Review</div>
        <h3 className="mt-1 text-2xl font-black text-white">Review & Run AI Analysis</h3>
        <p className="mt-1 text-sm text-white/60">Validate captured signals before multimodal inference.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-4">
          <div className="text-xs text-white/60">Patient</div>
          <div className="mt-1 text-sm font-semibold text-white">{allData.profile?.name || 'Unnamed patient'}</div>
          <div className="mt-2 text-xs text-white/55">ID: {allData.profile?.pid || '-'} • Age: {allData.profile?.age || '-'}</div>
        </div>
        <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-4">
          <div className="text-xs text-white/60">Clinical Summary</div>
          <div className="mt-1 text-sm font-semibold text-white">{allData.clinical?.site || 'Site not selected'}</div>
          <div className="mt-2 text-xs text-white/55">Size: {allData.clinical?.size || 10} mm • Duration: {allData.clinical?.duration || '-'}</div>
        </div>
        <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-4">
          <div className="text-xs text-white/60">Genomic Signals</div>
          <div className="mt-1 text-sm font-semibold text-white">{genomicPositive} positive markers</div>
          <div className="mt-2 text-xs text-white/55">Panel status encoded for TP53, CDKN2A, PIK3CA and others.</div>
        </div>
        <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-4">
          <div className="text-xs text-white/60">Imaging</div>
          <div className="mt-1 text-sm font-semibold text-white">{allData.image?.image ? 'Scan attached' : 'No scan attached'}</div>
          <div className="mt-2 text-xs text-white/55">GradCAM and explainability will be generated post-inference.</div>
        </div>
      </div>

      <div className="rounded-2xl border border-blue-300/35 bg-blue-500/15 p-4 flex items-start gap-3">
        <Shield size={18} className="text-cyan-100 mt-0.5" />
        <div>
          <div className="text-sm font-bold text-white">Clinical AI Safety Checks Ready</div>
          <div className="text-xs text-white/65 mt-1">Model confidence calibration, feature explainability and triage recommendation will be included.</div>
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
      className="fixed inset-0 z-[90] bg-[#070f1f]/95 backdrop-blur-xl flex items-center justify-center"
    >
      <div className="w-full max-w-2xl px-8 text-center">
        <div className="relative mx-auto h-40 w-40">
          <motion.div
            className="absolute inset-0 rounded-full border border-cyan-300/30"
            animate={{ rotate: 360 }}
            transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            className="absolute inset-5 rounded-full border border-blue-300/40"
            animate={{ rotate: -360 }}
            transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
          />
          <div className="absolute inset-10 rounded-full bg-gradient-to-br from-blue-500/40 to-cyan-400/25 border border-white/20 flex items-center justify-center">
            <BrainCircuit size={34} className="text-cyan-100" />
          </div>
        </div>
        <h3 className="mt-8 text-2xl font-black text-white">Analyzing multimodal patient data...</h3>
        <p className="mt-2 text-sm text-white/65">Clinical + genomic + imaging models are synchronizing for risk prediction.</p>
        <div className="mt-6 h-2 w-full rounded-full bg-white/10 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-300"
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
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
  const [profileData, setProfile] = useState({});
  const [clinData, setClinical] = useState({});
  const [genomData, setGenomic] = useState({});
  const [imgData, setImage] = useState({});

  const allData = { profile: profileData, clinical: clinData, genomic: genomData, image: imgData };

  const next = () => {
    if (step < 5) {
      setStep((s) => s + 1);
      return;
    }
    setLaunching(true);
    setTimeout(() => navigate('/processing'), 1600);
  };

  const back = () => {
    if (step > 1) setStep((s) => s - 1);
    else navigate('/dashboard');
  };

  return (
    <PageWrapper>
      <div className="min-h-screen bg-gradient-to-br from-[#0B1F3A] via-[#0F172A] to-[#081426] text-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-35" style={{ background: 'radial-gradient(circle at 80% 15%, rgba(37,99,235,0.35), transparent 35%)' }} />
        <div className="absolute -right-28 -top-20 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl pointer-events-none" />
        <div className="absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex min-h-screen">
          <LeftVisualPanel step={step} />

          <div className="w-full lg:w-[60%] p-4 sm:p-6 lg:p-10 flex items-center justify-center">
            <div className="w-full max-w-4xl rounded-[28px] border border-white/10 bg-white/[0.05] backdrop-blur-xl shadow-[0_18px_60px_rgba(4,10,23,0.45)] overflow-hidden">
              <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-white/10 bg-white/[0.03]">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-xl bg-blue-500/25 border border-blue-300/40 flex items-center justify-center">
                    <Activity size={16} className="text-blue-100" />
                  </div>
                  <div>
                    <div className="text-sm font-extrabold tracking-wide">New Patient Analysis</div>
                    <div className="text-[11px] text-white/55">AI-enabled multimodal intake workflow</div>
                  </div>
                </div>
                <button onClick={() => navigate('/dashboard')} className="text-xs text-white/60 hover:text-white transition-colors">Cancel</button>
              </div>

              <div className="px-5 sm:px-7 pt-5">
                <StepBar current={step} />
              </div>

              <div className="px-5 sm:px-7 pb-6 pt-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 36 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -36 }}
                    transition={glowTransition}
                  >
                    {step === 1 && <Step1 data={profileData} onChange={setProfile} />}
                    {step === 2 && <Step2 data={clinData} onChange={setClinical} />}
                    {step === 3 && <Step3 data={genomData} onChange={setGenomic} />}
                    {step === 4 && <Step4 data={imgData} onChange={setImage} />}
                    {step === 5 && <Step5 allData={allData} />}
                  </motion.div>
                </AnimatePresence>

                <div className="mt-7 pt-5 border-t border-white/10 flex items-center justify-between">
                  <button onClick={back} className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-white/85 hover:bg-white/[0.08] transition-all">
                    <ChevronLeft size={15} /> Back
                  </button>

                  <div className="hidden sm:flex items-center gap-1.5">
                    {STEPS.map((s) => (
                      <div key={s.id} className={`h-1.5 rounded-full transition-all ${s.id === step ? 'w-7 bg-blue-400' : s.id < step ? 'w-4 bg-cyan-300/75' : 'w-4 bg-white/20'}`} />
                    ))}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={next}
                    className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white transition-all ${
                      step === 5
                        ? 'bg-gradient-to-r from-blue-500 to-cyan-400 shadow-[0_0_22px_rgba(37,99,235,0.5)] animate-pulse'
                        : 'bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-cyan-500'
                    }`}
                  >
                    {step === 5 ? <><Sparkles size={15} /> Run AI Analysis</> : <>Next <ChevronRight size={15} /></>}
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <AnimatePresence>{isLaunching && <LaunchOverlay />}</AnimatePresence>
      </div>
    </PageWrapper>
  );
}
