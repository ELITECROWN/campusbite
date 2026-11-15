import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Home, 
  Compass, 
  LogIn, 
  LogOut, 
  X, 
  Receipt, 
  User, 
  Sparkles
} from 'lucide-react';

export function ThreeLinesListingMenu({ isOpen, onClose }) {
  const { 
    currentRoute, 
    navigate, 
    setIsSignInOpen, 
    signOut, 
    currentUser 
  } = useApp();

  const [greetingIndex, setGreetingIndex] = useState(0);

  const greetings = [
    "Hello!",
    "Hey there ✨",
    "Hungry? 🍕",
    "What's cooking? 🔥",
    "Hot & fresh ⚡"
  ];

  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      setGreetingIndex((prev) => (prev + 1) % greetings.length);
    }, 2400);
    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

  const isHome = currentRoute === '/' || currentRoute === '';
  const isStudent = (currentRoute.startsWith('/student') || currentRoute.startsWith('/stalls')) && !currentRoute.startsWith('/student/profile') && !currentRoute.startsWith('/student/orders');
  const isOrders = currentRoute === '/orders' || currentRoute === '/student/orders';
  const isProfile = currentRoute === '/student/profile';

  const handleGoHome = () => {
    navigate('/');
    onClose();
  };

  const handleOpenExplore = () => {
    onClose();
    navigate('/student');
  };

  const handleOpenOrders = () => {
    onClose();
    navigate('/orders');
  };

  const handleOpenProfile = () => {
    onClose();
    navigate('/student/profile');
  };

  const handleOpenSignIn = () => {
    onClose();
    setIsSignInOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-start p-3 sm:p-5 pt-16 sm:pt-18 bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-200">
      
      {/* Background click to dismiss */}
      <div className="absolute inset-0" onClick={onClose}></div>

      {/* 3-Lines Listing Menu Card in Top Left Corner */}
      <div 
        className="relative z-10 w-full max-w-sm bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-3.5 animate-in slide-in-from-top-4 slide-in-from-left-4 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header: Small animated greeting + Close Button */}
        <div className="flex items-center justify-between pb-1">
          <div className="flex items-center space-x-1.5 py-1 px-2.5 rounded-full bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60 select-none shadow-xs">
            <span className="text-xs animate-wave inline-block">👋</span>
            <span 
              key={greetingIndex}
              className="text-[11px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-500 to-green-500 dark:from-emerald-400 dark:via-teal-300 dark:to-green-400 inline-block animate-fade-in-up"
            >
              {greetings[greetingIndex]}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Close menu"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* ================= CLEAN NAVIGATION LISTING ================= */}
        <div className="space-y-2.5">

          {/* 1. HOME */}
          <button
            onClick={handleGoHome}
            className={`w-full flex items-center justify-between p-3.5 rounded-2xl border transition-all text-left group cursor-pointer ${
              isHome
                ? 'bg-emerald-50/70 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700 shadow-xs'
                : 'bg-slate-50/60 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700/80 hover:border-emerald-300'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105 ${
                isHome
                  ? 'bg-emerald-600 text-white'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
              }`}>
                <Home className="w-4 h-4" />
              </div>

              <div>
                <span className="font-bold text-sm text-slate-800 dark:text-slate-100 block">
                  Home
                </span>
                <span className="text-xs text-slate-400">Campus food court overview</span>
              </div>
            </div>
          </button>

          {/* 2. EXPLORE RESTAURANTS */}
          <button
            onClick={handleOpenExplore}
            className={`w-full flex items-center justify-between p-3.5 rounded-2xl border transition-all text-left group cursor-pointer ${
              isStudent && !isProfile
                ? 'bg-emerald-50/70 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700 shadow-xs'
                : 'bg-slate-50/60 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700/80 hover:border-emerald-300'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105 ${
                isStudent && !isProfile
                  ? 'bg-emerald-600 text-white'
                  : 'bg-white dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 border border-slate-200 dark:border-slate-700'
              }`}>
                <Compass className="w-4 h-4" />
              </div>

              <div>
                <span className="font-bold text-sm text-slate-800 dark:text-slate-100 block">
                  Explore
                </span>
                <span className="text-xs text-slate-400">Browse stalls & pre-order dishes</span>
              </div>
            </div>
          </button>

          {/* 3. ORDERS */}
          <button
            onClick={handleOpenOrders}
            className={`w-full flex items-center justify-between p-3.5 rounded-2xl border transition-all text-left group cursor-pointer ${
              isOrders
                ? 'bg-emerald-50/70 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700 shadow-xs'
                : 'bg-slate-50/60 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700/80 hover:border-emerald-300 dark:hover:border-emerald-700'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105 ${
                isOrders
                  ? 'bg-emerald-600 text-white'
                  : 'bg-white dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 border border-slate-200 dark:border-slate-700'
              }`}>
                <Receipt className="w-4 h-4" />
              </div>

              <div>
                <span className="font-bold text-sm text-slate-800 dark:text-slate-100 block">
                  Orders
                </span>
                <span className="text-xs text-slate-400">Live order & past pickups</span>
              </div>
            </div>
          </button>

          {/* 4. PROFILE (ONLY AVAILABLE AFTER SIGN IN) */}
          {currentUser?.isSignedIn && (
            <button
              onClick={handleOpenProfile}
              className={`w-full flex items-center justify-between p-3.5 rounded-2xl border transition-all text-left group cursor-pointer ${
                isProfile
                  ? 'bg-emerald-50/70 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700 shadow-xs'
                  : 'bg-slate-50/60 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700/80 hover:border-emerald-300'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-xl bg-white dark:bg-slate-800 text-xl flex items-center justify-center border border-slate-200 dark:border-slate-700 transition-transform group-hover:scale-105 select-none">
                  {currentUser.avatar || '🎓'}
                </div>

                <div>
                  <span className="font-bold text-sm text-slate-800 dark:text-slate-100 block">
                    Profile
                  </span>
                  <span className="text-xs text-slate-400">Custom avatars, themes & meal card</span>
                </div>
              </div>
            </button>
          )}

        </div>

        {/* ================= AUTH / SIGN IN AT THE BOTTOM ================= */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
          {currentUser?.isSignedIn ? (
            <div className="space-y-2">
              <button
                onClick={() => {
                  onClose();
                  signOut();
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer border border-slate-200 dark:border-slate-700"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>

              <p className="text-[11px] text-center text-slate-400 dark:text-slate-500">
                Signed in as: <strong className="text-slate-700 dark:text-slate-200">{currentUser.name}</strong> ({currentUser.role})
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              <button
                onClick={handleOpenSignIn}
                className="w-full py-3 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-md hover:shadow-lg"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In</span>
              </button>
              
              <p className="text-[11px] text-center text-slate-400 dark:text-slate-500">
                Sign in to view your profile and personalize themes
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
