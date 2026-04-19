import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { UploadCloud, Activity, ShieldCheck, AlertTriangle, Clock } from 'lucide-react';

const Home = () => {
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [history, setHistory] = useState([]);
  
  const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.PROD ? '' : 'http://localhost:5000');

  const fetchHistory = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/predictions`);
      if (res.data.success) {
        setHistory(res.data.data);
      }
    } catch (err) {
      console.error("Failed to fetch history", err);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const audioRef = useRef(null);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setResult(null);
      setError('');
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError('Please select an audio file first.');
      return;
    }

    const formData = new FormData();
    formData.append('audio', file);

    setIsUploading(true);
    setResult(null);
    setError('');

    try {
      const response = await axios.post(`${API_URL}/api/upload-audio`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data.success) {
        setResult(response.data.data);
        fetchHistory();
      } else {
        setError(response.data.error || 'Failed to process audio.');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'An error occurred while connecting to the server.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="w-full flex flex-col items-center animate-in fade-in slide-in-from-bottom-8 duration-700 pb-20">
      
      {/* Header Section */}
      <div className="text-center mb-16 max-w-3xl relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-500/10 blur-[100px] rounded-full z-0 pointer-events-none"></div>
        <div className="relative z-10 inline-flex items-center justify-center p-4 bg-indigo-500/10 rounded-3xl mb-6 text-indigo-400 ring-1 ring-indigo-500/20 shadow-[0_0_40px_rgba(99,102,241,0.2)] transition-transform hover:scale-105 duration-300">
          <Activity size={40} />
        </div>
        <h1 className="relative z-10 text-5xl md:text-6xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 text-transparent bg-clip-text drop-shadow-sm leading-tight pb-2">
          Robust Stress Detection
        </h1>
        <p className="relative z-10 text-slate-400 text-xl max-w-2xl mx-auto leading-relaxed">
          Upload an audio file to analyze speech for stress levels using our state-of-out-art Attention-Based Deep Learning Model.
        </p>
      </div>

      <div className="w-full max-w-xl grid gap-8 relative z-10">
        
        {/* Upload Card */}
        <div className="glassmorphism rounded-[2.5rem] p-10 flex flex-col items-center text-center transition-all duration-500 hover:border-indigo-500/40 shadow-[0_16px_40px_rgba(0,0,0,0.2)] hover:shadow-indigo-500/10 group">
          
          <div className="w-full border-2 border-dashed border-slate-700/60 hover:border-indigo-400 bg-slate-800/20 hover:bg-indigo-500/5 rounded-3xl p-10 transition-all duration-300 relative group-hover:shadow-[inset_0_0_20px_rgba(99,102,241,0.05)]">
            <input 
              type="file" 
              accept="audio/*" 
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            <div className="flex flex-col items-center gap-4 transition-transform group-hover:scale-105 duration-500">
              <div className="p-4 bg-indigo-500/10 rounded-full ring-1 ring-indigo-500/20 shadow-[0_0_20px_rgba(99,102,241,0.2)]">
                <UploadCloud size={48} className="text-indigo-400" />
              </div>
              <div className="text-xl font-bold text-slate-200 tracking-wide mt-2">
                {file ? file.name : "Drag & drop your audio file"}
              </div>
              <div className="text-sm text-slate-400 font-medium bg-slate-800/80 px-4 py-1.5 rounded-full ring-1 ring-white/5">
                {file ? `File ready to analyze` : "Supports .wav, .mp3, .ogg"}
              </div>
            </div>
          </div>

          {file && (
            <div className="w-full mt-8 flex flex-col items-center animate-in fade-in slide-in-from-top-4 duration-500">
              <audio 
                ref={audioRef} 
                src={URL.createObjectURL(file)} 
                controls 
                className="w-full h-14 rounded-2xl outline-none mb-8 bg-slate-900 border border-slate-700/50 shadow-inner"
              />
              <button
                onClick={handleUpload}
                disabled={isUploading}
                className="w-full py-4 px-8 rounded-2xl bg-gradient-to-r from-indigo-600 hover:from-indigo-500 to-purple-600 hover:to-purple-500 font-bold text-white text-lg shadow-[0_0_30px_rgba(99,102,241,0.4)] hover:shadow-[0_0_40px_rgba(99,102,241,0.6)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:-translate-y-1 active:translate-y-0 flex justify-center items-center gap-3 relative overflow-hidden"
              >
                {isUploading && (
                  <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                )}
                {isUploading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-6 w-6 text-white relative z-10" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span className="relative z-10">Running ML Pipeline...</span>
                  </>
                ) : (
                  <>
                    <Activity size={22} className="relative z-10" />
                    <span className="relative z-10 tracking-wide">Analyze Speech Signature</span>
                  </>
                )}
              </button>
            </div>
          )}

          {error && (
            <div className="w-full mt-6 p-5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm flex items-start gap-4 text-left animate-in fade-in slide-in-from-top-2">
              <div className="bg-rose-500/20 p-1.5 rounded-lg flex-shrink-0">
                <AlertTriangle size={20} />
              </div>
              <span className="mt-0.5 leading-relaxed font-medium">{error}</span>
            </div>
          )}

        </div>

        {/* Results Card */}
        {result && (
          <div className="glassmorphism rounded-[2.5rem] p-10 animate-in fade-in zoom-in-95 duration-500 shadow-[0_16px_40px_rgba(0,0,0,0.2)] border-t border-t-white/10 relative overflow-hidden">
            <div className={`absolute top-0 left-0 w-full h-1 ${result.prediction === 'Stressed' ? 'bg-gradient-to-r from-rose-500 via-rose-400 to-rose-500' : 'bg-gradient-to-r from-emerald-500 via-emerald-400 to-emerald-500'}`}></div>
            <h3 className="text-2xl font-bold mb-8 text-slate-100 flex items-center gap-3">
              <Activity size={24} className={result.prediction === 'Stressed' ? 'text-rose-400' : 'text-emerald-400'} />
              Analysis Results
            </h3>
            
            <div className="grid gap-8">
              <div className="bg-slate-900/60 rounded-3xl p-8 flex items-center justify-between border border-slate-700/50 shadow-inner group transition-colors hover:bg-slate-800/60">
                <div className="flex flex-col gap-2">
                  <span className="text-sm font-semibold text-slate-400 uppercase tracking-widest">Detected State</span>
                  <span className={`text-3xl font-black tracking-tight flex items-center gap-3 drop-shadow-md ${result.prediction === 'Stressed' ? 'text-rose-400' : 'text-emerald-400'}`}>
                    <div className={`p-2 rounded-xl ${result.prediction === 'Stressed' ? 'bg-rose-500/10 ring-1 ring-rose-500/30' : 'bg-emerald-500/10 ring-1 ring-emerald-500/30'}`}>
                      {result.prediction === 'Stressed' ? <AlertTriangle size={28} /> : <ShieldCheck size={28} />}
                    </div>
                    {result.prediction}
                  </span>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className="text-sm font-semibold text-slate-400 uppercase tracking-widest">Confidence</span>
                  <span className="text-3xl font-black text-white tracking-tight drop-shadow-md">
                    {result.confidenceScore}%
                  </span>
                </div>
              </div>

              <div className="w-full bg-slate-900/80 rounded-full h-4 overflow-hidden border border-slate-800 shadow-inner p-0.5">
                <div 
                  className={`h-full rounded-full transition-all duration-1000 ease-out relative overflow-hidden ${result.prediction === 'Stressed' ? 'bg-gradient-to-r from-rose-600 via-rose-500 to-rose-400 shadow-[0_0_20px_rgba(244,63,94,0.4)]' : 'bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.4)]'}`}
                  style={{ width: `${result.confidenceScore}%` }}
                >
                  <div className="absolute inset-0 bg-white/20 w-full h-full animate-[shimmer_2s_infinite]"></div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
      
      {/* History Section border */}
      {history.length > 0 && (
        <div className="w-full max-w-xl mx-auto mt-16 animate-in fade-in duration-700 relative z-10">
          <div className="flex items-center gap-3 mb-8 text-slate-300 border-b border-slate-700/50 pb-4">
            <div className="p-2 bg-slate-800 rounded-lg ring-1 ring-slate-700">
              <Clock size={22} className="text-slate-400" />
            </div>
            <h3 className="text-2xl font-bold tracking-wide">Recent Predictions</h3>
          </div>
          <div className="grid gap-4">
            {history.map((item) => (
              <div key={item._id} className="glassmorphism rounded-2xl p-5 flex items-center justify-between hover:border-indigo-500/40 hover:bg-slate-800/40 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 group">
                <div className="flex flex-col gap-1.5">
                  <span className="text-base font-semibold text-slate-200 truncate max-w-[220px] group-hover:text-indigo-300 transition-colors" title={item.fileName}>
                    {item.fileName}
                  </span>
                  <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                    {new Date(item.createdAt).toLocaleString()}
                  </span>
                </div>
                <div className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold tracking-wide ring-1 ${
                  item.prediction === 'Stressed' ? 'bg-rose-500/10 text-rose-400 ring-rose-500/20 shadow-[0_0_15px_rgba(244,63,94,0.1)]' : 'bg-emerald-500/10 text-emerald-400 ring-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.1)]'
                }`}>
                  {item.prediction === 'Stressed' ? <AlertTriangle size={16} /> : <ShieldCheck size={16} />}
                  {item.prediction} <span className="opacity-75 font-medium border-l border-current pl-2 ml-1">{item.confidenceScore}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      
    </div>
  );
};

export default Home;
