import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  ArrowLeft, 
  Check, 
  Sparkles, 
  Palette, 
  Sun, 
  Moon, 
  CreditCard, 
  Plus, 
  ShieldCheck, 
  GraduationCap, 
  Bell, 
  Utensils, 
  User, 
  Mail, 
  Hash,
  Smile,
  LogOut
} from 'lucide-react';

export function StudentProfilePage() {
  const { 
    currentUser, 
    updateStudentProfile, 
    signOut,
    theme, 
    toggleTheme, 
    campusWalletBalance, 
    setCampusWalletBalance, 
    navigate,
    setIsSignInOpen,
    AVATAR_OPTIONS,
    ACCENT_THEMES
  } = useApp();

  // Protect route: profile is only available after signin
  if (!currentUser?.isSignedIn) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-16 h-16 mx-auto rounded-3xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-2xl shadow-xs">
          🔒
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">
            Sign In Required
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Student profile, customizable avatars, and theme settings are only available after signing in with your campus account.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            onClick={() => setIsSignInOpen(true)}
            className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-md transition-all cursor-pointer flex items-center justify-center space-x-2"
          >
            <GraduationCap className="w-4 h-4" />
            <span>Sign In to Access Profile</span>
          </button>
          <button
            onClick={() => navigate('/student')}
            className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-sm border border-slate-200 dark:border-slate-700 transition-all cursor-pointer"
          >
            <span>Back to Food Court</span>
          </button>
        </div>
      </div>
    );
  }

  const [nameInput, setNameInput] = useState(currentUser.name || 'Alex Rivera');
  const [studentIdInput, setStudentIdInput] = useState(currentUser.studentId || 'CS-2024-88');
  const [emailInput, setEmailInput] = useState(currentUser.email || 'alex.rivera@campus.edu');
  const [selectedAvatar, setSelectedAvatar] = useState(currentUser.avatar || '🎓');
  const [selectedAccent, setSelectedAccent] = useState(currentUser.accentColor || 'emerald');
  const [dietaryPref, setDietaryPref] = useState(currentUser.dietaryPreference || 'All Diets');
  const [notifsEnabled, setNotifsEnabled] = useState(currentUser.notificationsEnabled ?? true);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const dietaryOptions = ['All Diets', 'Vegetarian 🌿', 'Vegan 🌱', 'Halal 🥩', 'Gluten-Free 🌾'];

  const handleSave = (e) => {
    e?.preventDefault();
    updateStudentProfile({
      name: nameInput.trim() || 'Alex Rivera',
      studentId: studentIdInput.trim() || 'CS-2024-88',
      email: emailInput.trim() || 'alex.rivera@campus.edu',
      avatar: selectedAvatar,
      accentColor: selectedAccent,
      dietaryPreference: dietaryPref,
      notificationsEnabled: notifsEnabled
    });

    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  const handleAddBalance = (amount) => {
    const updated = Math.round((campusWalletBalance + amount) * 100) / 100;
    setCampusWalletBalance(updated);
  };

  // Find theme styling for the avatar preview badge
  const activeThemeMeta = ACCENT_THEMES.find(t => t.id === selectedAccent) || ACCENT_THEMES[0];

  return (
    <div className="max-w-4xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 transition-colors">
      
      {/* Top Back Navigation */}
      <div className="mb-4 sm:mb-6 flex items-center justify-between">
        <button
          onClick={() => navigate('/student')}
          className="inline-flex items-center space-x-2 text-xs font-semibold text-slate-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Restaurants</span>
        </button>

        <span className="text-[11px] font-mono text-slate-400">
          Route: /student/profile
        </span>
      </div>

      {/* Main Profile Header Card */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 p-5 sm:p-8 mb-6 sm:mb-8 shadow-xs">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-6 text-center sm:text-left">
          
          {/* Live Customizable Avatar Showcase */}
          <div className="relative group shrink-0">
            <div className={`w-20 h-20 sm:w-24 sm:h-24 rounded-2xl sm:rounded-3xl ${activeThemeMeta.softBg} border-2 ${activeThemeMeta.activeBorder} flex items-center justify-center text-4xl sm:text-5xl shadow-md transition-all group-hover:scale-105 select-none`}>
              {selectedAvatar}
            </div>
            <span className="absolute -bottom-1.5 -right-1.5 px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 shadow-xs">
              Avatar
            </span>
          </div>

          {/* Student Info Summary */}
          <div className="flex-1 space-y-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h1 className="text-xl sm:text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">
                {nameInput || 'Alex Rivera'}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 inline-flex items-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Verified Student</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Campus ID: <strong className="font-mono text-slate-700 dark:text-slate-200">{studentIdInput}</strong> • {emailInput}
            </p>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-2 text-xs">
              <span className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium border border-slate-200 dark:border-slate-700 flex items-center space-x-1.5">
                <CreditCard className="w-3.5 h-3.5 text-emerald-600" />
                <span>Meal Plan: <strong>₹{campusWalletBalance.toFixed(2)}</strong></span>
              </span>
              <span className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium border border-slate-200 dark:border-slate-700">
                Diet: <strong>{dietaryPref}</strong>
              </span>
            </div>
          </div>

        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        
        {/* ================= 1. AVATAR PICKER SECTION ================= */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-7 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Smile className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-bold text-base text-slate-800 dark:text-slate-100">
                  Customizable Campus Avatar
                </h2>
                <p className="text-xs text-slate-400">
                  Choose an avatar character to represent you on your pickup tokens and dining tray.
                </p>
              </div>
            </div>

            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Selected: <span className="text-xl inline-block align-middle ml-1">{selectedAvatar}</span>
            </span>
          </div>

          {/* Avatar Choices Grid */}
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 pt-2">
            {AVATAR_OPTIONS.map(av => {
              const isSelected = selectedAvatar === av.emoji;
              return (
                <button
                  type="button"
                  key={av.id}
                  onClick={() => setSelectedAvatar(av.emoji)}
                  className={`p-3 rounded-2xl border transition-all flex flex-col items-center justify-center space-y-1.5 cursor-pointer text-center group ${
                    isSelected
                      ? `${activeThemeMeta.softBg} ${activeThemeMeta.activeBorder} ring-2 ${activeThemeMeta.ring} shadow-xs scale-105`
                      : 'bg-slate-50/50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <span className="text-3xl group-hover:scale-110 transition-transform select-none">
                    {av.emoji}
                  </span>
                  <span className={`text-[11px] font-semibold ${
                    isSelected 
                      ? 'text-slate-800 dark:text-slate-100 font-bold' 
                      : 'text-slate-500 dark:text-slate-400'
                  }`}>
                    {av.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ================= 2. THEMES & COLOR ACCENTS ================= */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-7 shadow-xs space-y-6">
          <div className="flex items-center space-x-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="w-8 h-8 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center">
              <Palette className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold text-base text-slate-800 dark:text-slate-100">
                Customizable Themes & Appearance
              </h2>
              <p className="text-xs text-slate-400">
                Personalize your student portal accent color and light / dark mode preference.
              </p>
            </div>
          </div>

          {/* Accent Color Palette Selector */}
          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              Portal Accent Palette
            </label>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {ACCENT_THEMES.map(acc => {
                const isSelected = selectedAccent === acc.id;
                return (
                  <button
                    type="button"
                    key={acc.id}
                    onClick={() => setSelectedAccent(acc.id)}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-center space-x-3 ${
                      isSelected
                        ? 'border-slate-800 dark:border-slate-200 bg-slate-50 dark:bg-slate-800 ring-2 ring-slate-800 dark:ring-slate-200 shadow-xs'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300'
                    }`}
                  >
                    <span 
                      className="w-5 h-5 rounded-full shrink-0 shadow-xs flex items-center justify-center text-white text-[10px]"
                      style={{ backgroundColor: acc.color }}
                    >
                      {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                    </span>
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                      {acc.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Light / Dark Mode Toggle */}
          <div className="space-y-3 pt-2">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              Display Mode
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => theme !== 'light' && toggleTheme()}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                  theme === 'light'
                    ? 'border-emerald-500 bg-emerald-50/50 ring-2 ring-emerald-400 shadow-xs'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center border border-amber-200">
                    <Sun className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-bold text-sm text-slate-800 block">Light Mode</span>
                    <span className="text-xs text-slate-500">Airy, clean white Odoo aesthetic</span>
                  </div>
                </div>
                {theme === 'light' && <Check className="w-5 h-5 text-emerald-600" />}
              </button>

              <button
                type="button"
                onClick={() => theme !== 'dark' && toggleTheme()}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                  theme === 'dark'
                    ? 'border-emerald-500 bg-slate-800 ring-2 ring-emerald-400 shadow-xs'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-800 text-blue-400 flex items-center justify-center border border-slate-700">
                    <Moon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-bold text-sm text-slate-100 block">Dark Mode</span>
                    <span className="text-xs text-slate-400">Deep slate theme for night dining</span>
                  </div>
                </div>
                {theme === 'dark' && <Check className="w-5 h-5 text-emerald-400" />}
              </button>
            </div>
          </div>
        </div>

        {/* ================= 3. STUDENT CREDENTIALS & DIETARY ================= */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-7 shadow-xs space-y-5">
          <div className="flex items-center space-x-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center">
              <GraduationCap className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold text-base text-slate-800 dark:text-slate-100">
                Student Identity & Dining Details
              </h2>
              <p className="text-xs text-slate-400">
                Appears on your counter pre-order tickets and pickup receipt cards.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Student Full Name */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5 flex items-center space-x-1">
                <User className="w-3.5 h-3.5 text-slate-400" />
                <span>Full Name</span>
              </label>
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                required
                className="w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-emerald-500 font-medium"
              />
            </div>

            {/* Campus Student ID */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5 flex items-center space-x-1">
                <Hash className="w-3.5 h-3.5 text-slate-400" />
                <span>Campus Student ID</span>
              </label>
              <input
                type="text"
                value={studentIdInput}
                onChange={(e) => setStudentIdInput(e.target.value)}
                required
                className="w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-emerald-500 font-mono"
              />
            </div>

            {/* Campus Email */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5 flex items-center space-x-1">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <span>Campus Email</span>
              </label>
              <input
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                required
                className="w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Dietary Preference Selector */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center space-x-1">
              <Utensils className="w-3.5 h-3.5 text-slate-400" />
              <span>Dietary Preference</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {dietaryOptions.map(opt => (
                <button
                  type="button"
                  key={opt}
                  onClick={() => setDietaryPref(opt)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all border cursor-pointer ${
                    dietaryPref === opt
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-400 text-emerald-800 dark:text-emerald-300 shadow-xs'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ================= 4. CAMPUS MEAL PLAN WALLET RELOAD ================= */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-7 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <CreditCard className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-bold text-base text-slate-800 dark:text-slate-100">
                  Campus Meal Card Balance
                </h2>
                <p className="text-xs text-slate-400">
                  Instant counter pre-order payments with zero transaction fees.
                </p>
              </div>
            </div>

            <span className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">
              ₹{campusWalletBalance.toFixed(2)}
            </span>
          </div>

          {/* Quick Reload Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Top up meal balance:
            </span>
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => handleAddBalance(100)}
                className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 hover:text-emerald-600 border border-slate-200 dark:border-slate-700 text-xs font-bold transition-all cursor-pointer"
              >
                + ₹100
              </button>
              <button
                type="button"
                onClick={() => handleAddBalance(250)}
                className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 hover:text-emerald-600 border border-slate-200 dark:border-slate-700 text-xs font-bold transition-all cursor-pointer"
              >
                + ₹250
              </button>
              <button
                type="button"
                onClick={() => handleAddBalance(500)}
                className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all cursor-pointer shadow-xs"
              >
                + ₹500
              </button>
            </div>
          </div>
        </div>

        {/* ================= 5. SAVE BUTTON & FEEDBACK ================= */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={signOut}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-600 dark:text-rose-400 font-semibold text-xs flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out of Profile</span>
          </button>

          <div className="flex items-center space-x-3 w-full sm:w-auto justify-end">
            {saveSuccess && (
              <span className="inline-flex items-center space-x-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 animate-in fade-in duration-200">
                <Check className="w-4 h-4" />
                <span>Profile & preferences saved!</span>
              </span>
            )}

            <button
              type="submit"
              className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-md hover:shadow-xl transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Save Profile Preferences</span>
            </button>
          </div>
        </div>

      </form>

    </div>
  );
}