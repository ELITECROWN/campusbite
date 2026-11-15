import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Sun, 
  Moon, 
  Clock, 
  ChefHat, 
  Compass,
  ArrowRight,
  ArrowLeft,
  GraduationCap,
  LogIn,
  LogOut,
  Menu
} from 'lucide-react';

const ACCENT_NAVBAR_STYLES = {
  emerald: {
    bg: 'bg-emerald-600 dark:bg-emerald-800',
    border: 'border-emerald-700/80 dark:border-emerald-900',
    accentText: 'text-emerald-100',
    signInText: 'text-emerald-800'
  },
  blue: {
    bg: 'bg-blue-600 dark:bg-blue-800',
    border: 'border-blue-700/80 dark:border-blue-900',
    accentText: 'text-blue-100',
    signInText: 'text-blue-800'
  },
  purple: {
    bg: 'bg-purple-600 dark:bg-purple-800',
    border: 'border-purple-700/80 dark:border-purple-900',
    accentText: 'text-purple-100',
    signInText: 'text-purple-800'
  },
  amber: {
    bg: 'bg-amber-600 dark:bg-amber-800',
    border: 'border-amber-700/80 dark:border-amber-900',
    accentText: 'text-amber-100',
    signInText: 'text-amber-800'
  },
  rose: {
    bg: 'bg-rose-600 dark:bg-rose-800',
    border: 'border-rose-700/80 dark:border-rose-900',
    accentText: 'text-rose-100',
    signInText: 'text-rose-800'
  }
};

export function Navbar() {
  const { 
    theme, 
    toggleTheme, 
    currentRoute, 
    navigate, 
    currentUser, 
    switchUser, 
    signOut,
    activeStudentOrders,
    setIsMenuOpen,
    setIsSignInOpen
  } = useApp();

  const isVendorPortal = currentRoute.startsWith('/vendor');
  const readyOrdersCount = activeStudentOrders.filter(o => o.status === 'ready').length;

  const isOrdersPage = currentRoute === '/orders' || currentRoute === '/student/orders';

  const handleOpenLatestTracker = () => {
    navigate('/orders');
  };

  const handleGoToStudent = () => {
    switchUser({
      role: 'student',
      name: 'Alex Rivera',
      studentId: 'CS-2024-88',
      email: 'alex.rivera@campus.edu'
    });
    navigate('/student');
  };

  const currentAccent = currentUser?.accentColor || 'emerald';
  const navStyle = isVendorPortal 
    ? ACCENT_NAVBAR_STYLES.amber 
    : (ACCENT_NAVBAR_STYLES[currentAccent] || ACCENT_NAVBAR_STYLES.emerald);

  return (
    <header className={`sticky top-0 z-40 ${navStyle.bg} text-white shadow-md border-b ${navStyle.border} transition-colors duration-200`}>
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Top Left: 3-Lines Button + Logo */}
        <div className="flex items-center space-x-1.5 sm:space-x-3">
          {/* Three Lines Menu Icon */}
          <button
            onClick={() => setIsMenuOpen(prev => !prev)}
            className="p-1.5 sm:p-2 rounded-xl text-white/90 hover:text-white hover:bg-white/15 active:bg-white/20 transition-colors cursor-pointer"
            aria-label="Open navigation menu"
            title="Open Menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Logo & Text -> Navigates to Home Screen */}
          <a
            href="/"
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && e.button === 0) {
                e.preventDefault();
                navigate('/');
              }
            }}
            className="flex items-center space-x-2 cursor-pointer p-1 rounded-xl hover:opacity-90 transition-all text-left select-none group"
            title="Go to Home Screen (Ctrl+click or right-click to open in new tab)"
            aria-label="CampusBite Home"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center bg-white/20 backdrop-blur-xs border border-white/30 text-white shadow-xs group-hover:scale-105 transition-transform">
              <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8h1a4 4 0 0 1 0 8h-1"/>
                <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/>
                <line x1="6" y1="1" x2="6" y2="4"/>
                <line x1="10" y1="1" x2="10" y2="4"/>
                <line x1="14" y1="2" x2="14" y2="4"/>
              </svg>
            </div>

            <div className="flex items-center space-x-1 sm:space-x-2">
              <span className="font-extrabold text-lg sm:text-xl text-white tracking-tight drop-shadow-xs">
                Campus<span className={navStyle.accentText}>Bite</span>
              </span>
            </div>
          </a>
        </div>

        {/* Right Action Icons */}
        <div className="flex items-center space-x-1.5 sm:space-x-3">
          
          {/* STUDENT ONLY: Active Orders Tracker Pill */}
          {!isVendorPortal && (
            <a
              href="/orders"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && e.button === 0) {
                  e.preventDefault();
                  handleOpenLatestTracker();
                }
              }}
              className={`relative flex items-center space-x-1.5 sm:space-x-2 px-2.5 sm:px-3 py-1.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                isOrdersPage
                  ? 'bg-white text-slate-800 border-white shadow-sm ring-2 ring-white/50'
                  : readyOrdersCount > 0
                  ? 'bg-white text-emerald-800 border-white shadow-md animate-pulse-ready'
                  : activeStudentOrders.length > 0
                  ? 'bg-white/20 hover:bg-white/25 border-white/30 text-white'
                  : 'bg-white/10 hover:bg-white/20 border-white/20 text-white/90'
              }`}
              title="View Active Pre-Orders & Pickup Tokens (Ctrl+click to open in new tab)"
            >
              <Clock className={`w-4 h-4 ${
                isOrdersPage 
                  ? 'text-emerald-600' 
                  : readyOrdersCount > 0 
                  ? 'text-emerald-600 animate-bounce' 
                  : 'text-white'
              }`} />
              <span className="hidden min-[420px]:inline">My Orders</span>
              {readyOrdersCount > 0 && (
                <span className="min-[420px]:hidden w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              )}
            </a>
          )}

          {/* Profile Button (Student Only) */}
          {!isVendorPortal && currentUser?.isSignedIn && currentUser.role === 'student' && (
            <a
              href="/student/profile"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && e.button === 0) {
                  e.preventDefault();
                  navigate('/student/profile');
                }
              }}
              className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                currentRoute === '/student/profile'
                  ? 'bg-white text-slate-800 border-white shadow-sm ring-2 ring-white/50'
                  : 'bg-white/15 hover:bg-white/25 border-white/25 text-white'
              }`}
              title="Student Profile & Customization (Ctrl+click to open in new tab)"
            >
              <span className="text-base select-none leading-none">{currentUser.avatar || '🎓'}</span>
              <span className="hidden sm:inline">Profile</span>
            </a>
          )}

          {/* Kitchen KDS Button (Vendor outside vendor view) */}
          {!isVendorPortal && currentUser?.isSignedIn && currentUser.role === 'vendor' && (
            <a
              href="/vendor"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && e.button === 0) {
                  e.preventDefault();
                  navigate('/vendor');
                }
              }}
              className="flex items-center space-x-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-white hover:bg-amber-50 text-amber-800 text-xs font-bold shadow-sm transition-all cursor-pointer"
              title="Return to Kitchen KDS (Ctrl+click to open in new tab)"
            >
              <ChefHat className="w-3.5 h-3.5" />
              <span className="max-w-[80px] sm:max-w-none truncate">{currentUser.stallName || 'Kitchen POS'}</span>
            </a>
          )}

          {/* Sign In (when signed out) OR Sign Out (when signed in) */}
          {!isVendorPortal && (
            currentUser?.isSignedIn ? (
              <button
                onClick={signOut}
                className="flex items-center space-x-1 sm:space-x-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-white/15 hover:bg-rose-500/80 border border-white/25 text-white text-xs font-bold shadow-sm transition-all cursor-pointer"
                title="Sign Out"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden min-[380px]:inline">Sign Out</span>
              </button>
            ) : (
              <a
                href="/signin"
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && e.button === 0) {
                    e.preventDefault();
                    setIsSignInOpen(true);
                  }
                }}
                className={`flex items-center space-x-1 sm:space-x-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-xl bg-white hover:bg-slate-50 ${navStyle.signInText} text-xs font-bold shadow-sm hover:shadow transition-all cursor-pointer`}
                title="Sign In (Ctrl+click or right click to open in another tab)"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </a>
            )
          )}

          {/* Exit Vendor Portal Button (Vendor Only) */}
          {isVendorPortal && (
            <button
              onClick={handleGoToStudent}
              className="flex items-center space-x-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-white hover:bg-amber-50 text-amber-800 text-xs font-bold shadow-sm transition-all cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden min-[400px]:inline">Exit Vendor</span>
            </button>
          )}

          {/* Sun / Moon Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="p-1.5 sm:p-2 rounded-xl border border-white/25 bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          >
            {theme === 'light' ? (
              <Moon className="w-4 h-4 text-white" />
            ) : (
              <Sun className="w-4 h-4 text-amber-300" />
            )}
          </button>

        </div>

      </div>
    </header>
  );
}