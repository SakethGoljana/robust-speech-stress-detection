import React from 'react';
import { Database, Zap, GitCommit, CheckCircle2, Award, BrainCircuit, ActivitySquare, Rocket } from 'lucide-react';

const Metrics = () => {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 pb-20 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="text-center mb-16 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-500/10 blur-[100px] rounded-full z-0 pointer-events-none"></div>
        <div className="relative z-10 inline-flex items-center justify-center p-4 bg-purple-500/10 rounded-3xl mb-6 text-purple-400 ring-1 ring-purple-500/20 shadow-[0_0_40px_rgba(168,85,247,0.2)] transition-transform hover:scale-105 duration-300">
          <Database size={40} />
        </div>
        <h1 className="relative z-10 text-5xl md:text-6xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-rose-400 text-transparent bg-clip-text drop-shadow-sm">
          Model Analytics
        </h1>
        <p className="relative z-10 text-slate-400 text-xl max-w-2xl mx-auto leading-relaxed">
          Deep dive into the neural architecture, dataset parameters, and performance validation metrics of the speech-to-stress AI engine.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <MetricCard title="Training Accuracy" value="96.20%" icon={<Award className="text-emerald-400" size={28} />} color="emerald" shadowColor="shadow-emerald-500/20" />
        <MetricCard title="Validation Accuracy" value="99.58%" icon={<CheckCircle2 className="text-cyan-400" size={28} />} color="cyan" shadowColor="shadow-cyan-500/20" />
        <MetricCard title="Total Samples" value="2,400" icon={<ActivitySquare className="text-indigo-400" size={28} />} color="indigo" shadowColor="shadow-indigo-500/20" />
        <MetricCard title="Audio Features" value="180" icon={<Zap className="text-amber-400" size={28} />} color="amber" shadowColor="shadow-amber-500/20" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
        
        {/* Dataset Breakdown */}
        <div className="glassmorphism rounded-[2.5rem] p-8 hover:border-purple-500/30 transition-all duration-500 shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
          <div className="flex items-center gap-4 mb-6 border-b border-slate-700/50 pb-6">
            <div className="p-3 bg-pink-500/10 rounded-2xl ring-1 ring-pink-500/30">
              <GitCommit className="text-pink-400" size={28} />
            </div>
            <h3 className="text-2xl font-bold tracking-wide text-slate-100">Dataset & Pipeline</h3>
          </div>
          
          <ul className="space-y-4">
            <li className="flex justify-between items-center bg-slate-800/40 hover:bg-slate-800/60 transition-colors p-5 rounded-2xl ring-1 ring-white/5">
              <span className="text-slate-300 font-medium">Source Corpus</span>
              <span className="font-semibold text-white bg-slate-700/50 px-4 py-1.5 rounded-xl">TESS Dataset</span>
            </li>
            <li className="flex justify-between items-center bg-slate-800/40 hover:bg-slate-800/60 transition-colors p-5 rounded-2xl ring-1 ring-white/5">
              <span className="text-slate-300 font-medium">Data Split (Train/Test)</span>
              <span className="font-semibold text-emerald-400 bg-emerald-400/10 px-4 py-1.5 rounded-xl tracking-wider ring-1 ring-emerald-500/20">80% / 20% (1920 / 480)</span>
            </li>
            <li className="flex justify-between items-center bg-slate-800/40 hover:bg-slate-800/60 transition-colors p-5 rounded-2xl ring-1 ring-white/5">
              <span className="text-slate-300 font-medium">Classification Mapping</span>
              <div className="text-right flex flex-col gap-1.5">
                <div className="text-sm font-semibold text-rose-400 bg-rose-500/10 px-3 py-1 rounded-lg">Stress (Angry, Fear, Sad, Disgust)</div>
                <div className="text-sm font-semibold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-lg">Calm (Happy, Neutral, PSR)</div>
              </div>
            </li>
            <li className="flex justify-between items-center bg-slate-800/40 hover:bg-slate-800/60 transition-colors p-5 rounded-2xl ring-1 ring-white/5">
              <span className="text-slate-300 font-medium">Feature Engineering</span>
              <span className="text-sm text-right text-slate-300">40 MFCC + 12 Chroma + 128 Mel<br/><span className="text-indigo-400 font-bold block mt-2 text-base">180 Dimensional Vectors</span></span>
            </li>
          </ul>
        </div>

        {/* Architecture Specs */}
        <div className="glassmorphism rounded-[2.5rem] p-8 hover:border-indigo-500/30 transition-all duration-500 shadow-[0_16px_40px_rgba(0,0,0,0.2)] relative overflow-hidden group">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-indigo-500/10 blur-[80px] rounded-full pointer-events-none group-hover:bg-indigo-500/20 transition-all duration-1000"></div>
          <div className="flex items-center gap-4 mb-6 border-b border-slate-700/50 pb-6 relative z-10">
            <div className="p-3 bg-indigo-500/10 rounded-2xl ring-1 ring-indigo-500/30">
              <BrainCircuit className="text-indigo-400" size={28} />
            </div>
            <h3 className="text-2xl font-bold tracking-wide text-slate-100">Neural Architecture</h3>
          </div>

          <div className="space-y-4 relative z-10 py-2">
             <ArchNode layer="1. Input Space" details="Tensor (Batch, 130 timesteps, 180 features)" color="bg-slate-800/60 text-slate-300 ring-1 ring-white/5" />
             <div className="w-1 h-5 bg-gradient-to-b from-slate-700 to-blue-500/50 mx-auto rounded-full"></div>
             <ArchNode layer="2. 1D-CNN Block" details="Conv1d -> BatchNorm -> MaxPool -> ReLU (Spatial Features)" color="bg-blue-900/40 text-blue-300 ring-1 ring-blue-500/30" />
             <div className="w-1 h-5 bg-gradient-to-b from-blue-500/50 to-indigo-500/50 mx-auto rounded-full"></div>
             <ArchNode layer="3. Bi-directional LSTM" details="2 Layers, 128 Hidden Units (Temporal Context & Sequencing)" color="bg-indigo-900/40 text-indigo-300 ring-1 ring-indigo-500/30" />
             <div className="w-1 h-5 bg-gradient-to-b from-indigo-500/50 to-purple-500/50 mx-auto rounded-full"></div>
             <ArchNode layer="4. Self-Attention Mechanism" details="Context Vector Extraction (Feature Weighing)" color="bg-purple-900/40 text-purple-300 ring-1 ring-purple-500/30" />
             <div className="w-1 h-5 bg-gradient-to-b from-purple-500/50 to-rose-500/50 mx-auto rounded-full"></div>
             <ArchNode layer="5. Fully Connected Classifier" details="Linear -> Dropout -> Sigmoid Output (Binary Confidence Level)" color="bg-rose-900/40 text-rose-300 ring-1 ring-rose-500/30 shadow-[0_0_20px_rgba(244,63,94,0.1)]" />
          </div>
        </div>

      </div>

      {/* Future Scope */}
      <div className="mt-12 glassmorphism rounded-[2.5rem] p-8 hover:border-amber-500/30 transition-all duration-500 shadow-[0_16px_40px_rgba(0,0,0,0.2)] relative overflow-hidden group">
        <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-amber-500/10 blur-[80px] rounded-full pointer-events-none group-hover:bg-amber-500/20 transition-all duration-1000"></div>
        <div className="flex items-center gap-4 mb-6 border-b border-slate-700/50 pb-6 relative z-10">
          <div className="p-3 bg-amber-500/10 rounded-2xl ring-1 ring-amber-500/30">
            <Rocket className="text-amber-400" size={28} />
          </div>
          <h3 className="text-2xl font-bold tracking-wide text-slate-100">Future Scope</h3>
        </div>
        <ul className="space-y-4 relative z-10">
          <li className="flex justify-between items-center bg-slate-800/40 hover:bg-slate-800/60 transition-colors p-5 rounded-2xl ring-1 ring-white/5">
            <div className="flex flex-col gap-1">
              <span className="text-white font-bold text-lg">Facebook Wav2Vec 2.0 Transformer</span>
              <span className="text-slate-400 text-sm">Replace MFCC pipelines with pre-trained contextual speech embeddings (768-D) for robust cross-speaker generalization.</span>
            </div>
            <span className="font-semibold text-amber-400 bg-amber-400/10 px-4 py-1.5 rounded-xl text-sm ring-1 ring-amber-500/20 whitespace-nowrap">Planned</span>
          </li>
          <li className="flex justify-between items-center bg-slate-800/40 hover:bg-slate-800/60 transition-colors p-5 rounded-2xl ring-1 ring-white/5">
            <div className="flex flex-col gap-1">
              <span className="text-white font-bold text-lg">Multi-Dataset Training (RAVDESS + CREMA-D)</span>
              <span className="text-slate-400 text-sm">Merge diverse speaker corpora for broader demographic coverage and improved real-world accuracy.</span>
            </div>
            <span className="font-semibold text-amber-400 bg-amber-400/10 px-4 py-1.5 rounded-xl text-sm ring-1 ring-amber-500/20 whitespace-nowrap">Planned</span>
          </li>
          <li className="flex justify-between items-center bg-slate-800/40 hover:bg-slate-800/60 transition-colors p-5 rounded-2xl ring-1 ring-white/5">
            <div className="flex flex-col gap-1">
              <span className="text-white font-bold text-lg">7-Class Emotion Classifier</span>
              <span className="text-slate-400 text-sm">Expand binary stress detection to full multi-emotion classification (Happy, Sad, Angry, Fear, Disgust, Surprise, Neutral).</span>
            </div>
            <span className="font-semibold text-amber-400 bg-amber-400/10 px-4 py-1.5 rounded-xl text-sm ring-1 ring-amber-500/20 whitespace-nowrap">Planned</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

const MetricCard = ({ title, value, icon, color, shadowColor }) => {
  return (
    <div className={`glassmorphism rounded-3xl p-6 relative overflow-hidden group hover:-translate-y-2 transition-all duration-500 shadow-xl ${shadowColor} hover:shadow-2xl hover:${shadowColor}`}>
      <div className={`absolute top-0 left-0 w-1.5 h-full bg-${color}-500/80`}></div>
      <div className={`absolute -right-8 -top-8 bg-${color}-500/10 w-32 h-32 rounded-full blur-2xl group-hover:bg-${color}-500/20 group-hover:scale-150 transition-transform duration-700`}></div>
      <div className="flex justify-between items-start mb-6 relative z-10">
        <h4 className="text-sm font-bold text-slate-400 tracking-wider uppercase mt-1">{title}</h4>
        <div className="bg-slate-900/50 p-3 rounded-2xl ring-1 ring-white/10 shadow-inner">
          {icon}
        </div>
      </div>
      <div className="text-5xl font-black tracking-tighter text-white relative z-10 drop-shadow-md">
        {value}
      </div>
    </div>
  );
}

const ArchNode = ({ layer, details, color }) => (
  <div className={`p-5 rounded-2xl flex flex-col items-center justify-center text-center backdrop-blur-sm ${color} transition-all hover:brightness-110`}>
    <span className="font-bold text-lg mb-1 tracking-wide">{layer}</span>
    <span className="text-sm opacity-80">{details}</span>
  </div>
);

export default Metrics;
