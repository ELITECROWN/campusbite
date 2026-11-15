import React from 'react';
import { useApp } from '../context/AppContext';
import { Compass, Sparkles, Store, ArrowUpRight } from 'lucide-react';

export function FloatingExploreButton() {
  const { navigate } = useApp();

  return (
    <div className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-40 select-none animate-in fade-in slide-in-from-bottom-6 duration-300">
      
      {/* Outer Pulse Glow Effect */}
      <div className="relative group">
        <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-emerald-500 to-green-500 opacity-40 blur-md group-hover:opacity-75 transition duration-300 animate-pulse"></div>

        {/* Floating Button Element */}
        <button
          onClick={() => navigate('/stalls')}
          aria-label="Explore Food Court Stalls and Live Queues"
          className="relative flex items-center space-x-3 px-5 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-xl hover:shadow-2xl border border-emerald-400/40 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer backdrop-blur-xs"
        >
          {/* Compass Icon with Rotation */}
          <span className="w-6 h-6 rounded-full bg-emerald-700/80 flex items-center justify-center text-emerald-200 shadow-inner group-hover:rotate-45 transition-transform duration-500">
            <Compass className="w-4 h-4 text-emerald-100" />
          </span>

          {/* Button Text */}
          <span className="tracking-tight text-white font-extrabold text-sm flex items-center space-x-1">
            <span>Explore</span>
            <span className="hidden sm:inline font-medium text-emerald-100">Food Court</span>
          </span>

          {/* Live Status Chip inside the button */}
          <span className="flex items-center space-x-1 text-[11px] font-bold bg-emerald-700/90 text-emerald-100 px-2.5 py-0.5 rounded-full border border-emerald-400/30">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-ping"></span>
            <span>4 Stalls</span>
          </span>

          <ArrowUpRight className="w-4 h-4 text-emerald-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>

      </div>
    </div>
  );
}
