import React from 'react';
import { useApp } from '../context/AppContext';
import { RotateCcw, ShieldCheck, Zap, Info, MapPinOff } from 'lucide-react';

export function Footer() {
  const { resetDemoData, navigate } = useApp();

  return (
    <footer className="mt-auto border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 text-xs text-slate-500 dark:text-slate-400 py-6 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Pickup Only Notice */}
          <div className="flex items-center space-x-2 text-center md:text-left">
            <span className="p-1 rounded-md bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400">
              <MapPinOff className="w-3.5 h-3.5" />
            </span>
            <span className="font-medium text-slate-600 dark:text-slate-300">
              Campus Food Court Express Pickup Only
            </span>
            <span className="text-slate-400 dark:text-slate-500 hidden sm:inline">•</span>
            <span className="hidden sm:inline">Zero Delivery Surcharges • Strictly Counter Pickup</span>
          </div>

          {/* Center: Live Sync Pill */}
          <div className="flex items-center space-x-2 text-[11px] bg-white dark:bg-slate-800 px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="font-medium text-slate-600 dark:text-slate-300">Cross-Tab Storage Sync Active</span>
            <span className="text-slate-400">(Open 2 tabs to test live KDS)</span>
          </div>

          {/* Right Action: Reset Demo Data */}
          <div className="flex items-center space-x-3">
            <button
              onClick={resetDemoData}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-rose-600 hover:border-rose-200 dark:hover:border-rose-900 transition-colors shadow-sm"
              title="Reset all stalls, queue metrics, and order boards to initial state"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="font-medium">Reset Demo Data</span>
            </button>
          </div>

        </div>

        <div className="mt-4 pt-4 border-t border-slate-200/60 dark:border-slate-800/60 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 dark:text-slate-500">
          <p>© {new Date().getFullYear()} CampusBite POS & KDS • Minimalist Odoo-Inspired Food Court Infrastructure</p>
          <div className="flex items-center space-x-4 mt-2 sm:mt-0">
            <button onClick={() => navigate('/stalls')} className="hover:text-emerald-600 transition-colors">Stalls Directory</button>
            <button onClick={() => navigate('/vendor')} className="hover:text-emerald-600 transition-colors">Kitchen POS (KDS)</button>
            <button onClick={() => navigate('/')} className="hover:text-emerald-600 transition-colors">Auth & Switcher</button>
          </div>
        </div>

      </div>
    </footer>
  );
}
