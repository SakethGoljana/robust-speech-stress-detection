import React from 'react';
import { NavLink } from 'react-router-dom';
import { Activity, BarChart2 } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="w-full relative z-50 glassmorphism border-b border-white/5 py-4 px-6 md:px-12 flex justify-between items-center shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-xl mb-12 sticky top-0">
      <div className="flex items-center gap-3">
        <div className="bg-gradient-to-tr from-indigo-500 to-purple-500 p-2.5 rounded-2xl text-white shadow-lg shadow-indigo-500/30">
          <Activity size={24} strokeWidth={2.5} />
        </div>
        <span className="text-xl font-bold bg-gradient-to-r from-white to-slate-300 text-transparent bg-clip-text tracking-wide">
          NeuroVibe AI
        </span>
      </div>
      
      <div className="flex gap-2 bg-slate-950/40 p-1.5 rounded-2xl border border-white/5 ring-1 ring-white/5">
        <NavLink 
          to="/" 
          className={({ isActive }) => 
            `px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${isActive ? 'bg-indigo-500/20 text-indigo-300 shadow-[inset_0_0_20px_rgba(99,102,241,0.2)]' : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'}`
          }
        >
          <Activity size={18} />
          Detector
        </NavLink>
        <NavLink 
          to="/metrics" 
          className={({ isActive }) => 
            `px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${isActive ? 'bg-purple-500/20 text-purple-300 shadow-[inset_0_0_20px_rgba(168,85,247,0.2)]' : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'}`
          }
        >
          <BarChart2 size={18} />
          Metrics Dashboard
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
