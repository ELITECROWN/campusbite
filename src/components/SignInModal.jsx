import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  GraduationCap, 
  ChefHat, 
  Sparkles, 
  Zap, 
  ArrowRight, 
  ShieldCheck, 
  UserCheck,
  ExternalLink
} from 'lucide-react';

export function SignInModal({ isOpen, onClose, isStandalonePage = false }) {
  const { currentUser, switchUser, stalls, setIsExploreOpen, navigate } = useApp();

  const [authRole, setAuthRole] = useState('student');
  const [selectedStallId, setSelectedStallId] = useState('buttys');
  const [studentId, setStudentId] = useState('CS-2024-88');
  const [studentName, setStudentName] = useState('Alex Rivera');
  const [password, setPassword] = useState('••••••••');

  if (!isOpen) return null;

  const handleQuickDemoLogin = (role) => {
    if (role === 'student') {
      switchUser({
        isSignedIn: true,
        role: 'student',
        name: studentName.trim() || 'Alex Rivera',
        studentId: studentId.trim() || 'CS-2024-88',
        email: 'alex.rivera@campus.edu',
        avatar: currentUser?.avatar || '🎓',
        accentColor: currentUser?.accentColor || 'emerald',
        dietaryPreference: currentUser?.dietaryPreference || 'All Diets'
      });
      onClose();
      navigate('/student');
    } else {
      const stall = stalls.find(s => s.id === selectedStallId) || stalls[0];
      switchUser({
        isSignedIn: true,
        role: 'vendor',
        name: `${stall.name} Kitchen Manager`,
        stallId: stall.id,
        stallName: stall.name,
        counterNumber: stall.counterNumber
      });
      onClose();
      navigate('/vendor');
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    handleQuickDemoLogin(authRole);
  };

  return (
    <div className={isStandalonePage 
      ? "w-full max-w-md mx-auto my-6 animate-in fade-in duration-200" 
      : "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200"}>
      <div 
        className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 overflow-hidden relative animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Actions */}
        <div className="absolute top-4 right-4 flex items-center space-x-1">
          {!isStandalonePage && (
            <a
              href="/signin"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Open Sign In in a new tab"
              aria-label="Open Sign In in a new tab"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Top Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-3 shadow-xs">
            <Sparkles className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">
            Sign In to CampusBite
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Choose your campus role to order food or manage your kitchen KDS
          </p>
        </div>

        {/* Segmented Switcher */}
        <div className="p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 grid grid-cols-2 gap-1 mb-5">
          <button
            type="button"
            onClick={() => setAuthRole('student')}
            className={`py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center space-x-2 transition-all ${
              authRole === 'student'
                ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>Student Login</span>
          </button>

          <button
            type="button"
            onClick={() => setAuthRole('vendor')}
            className={`py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center space-x-2 transition-all ${
              authRole === 'vendor'
                ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            <ChefHat className="w-4 h-4" />
            <span>Vendor Login</span>
          </button>
        </div>

        {/* Quick Demo Login Button */}
        <div className="mb-5">
          <button
            type="button"
            onClick={() => handleQuickDemoLogin(authRole)}
            className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center space-x-2 shadow-md hover:shadow-lg transition-all"
          >
            <Zap className="w-4 h-4 text-amber-200 fill-amber-200" />
            <span>⚡ Instant Demo Login as {authRole === 'student' ? 'Student (Alex)' : 'Vendor (KDS)'}</span>
          </button>
        </div>

        <div className="relative my-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200 dark:border-slate-800"></div>
          </div>
          <div className="relative flex justify-center text-[10px] uppercase">
            <span className="bg-white dark:bg-slate-900 px-3 text-slate-400">or sign in with campus credentials</span>
          </div>
        </div>

        {/* Form Inputs */}
        <form onSubmit={handleFormSubmit} className="space-y-3.5">
          {authRole === 'student' ? (
            <>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Roll Number / Campus ID
                </label>
                <input
                  type="text"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  required
                  placeholder="e.g. CS-2024-88"
                  className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  required
                  placeholder="e.g. Alex Rivera"
                  className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-emerald-500"
                />
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Select Restaurant / Food Stall
                </label>
                <select
                  value={selectedStallId}
                  onChange={(e) => setSelectedStallId(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-emerald-500"
                >
                  {stalls.map(s => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Kitchen PIN Code
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="4-digit PIN"
                  className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-emerald-500"
                />
              </div>
            </>
          )}

          <button
            type="submit"
            className="w-full py-2.5 px-4 rounded-xl bg-slate-800 dark:bg-slate-100 hover:bg-slate-700 dark:hover:bg-white text-white dark:text-slate-900 font-bold text-xs flex items-center justify-center space-x-1.5 transition-colors shadow-sm"
          >
            <span>Sign In to {authRole === 'student' ? 'Food Court' : 'Kitchen POS'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-center">
          <span className="text-[11px] text-slate-400">
            Currently active session: <strong>{currentUser.name}</strong> ({currentUser.role})
          </span>
        </div>

      </div>
    </div>
  );
}
