import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  ChefHat, 
  Clock, 
  CheckCircle2, 
  Flame, 
  Bell, 
  Store, 
  Users, 
  Filter, 
  Check, 
  AlertCircle,
  Timer,
  ChevronRight,
  Sparkles,
  Volume2,
  VolumeX,
  RefreshCw,
  ArrowLeft,
  GraduationCap,
  ExternalLink,
  Zap,
  LogOut
} from 'lucide-react';
import { setAudioMuted, getAudioMuted, playKitchenChime, playOrderReadySound } from '../utils/audio';

export function VendorPortal() {
  const { 
    orders, 
    stalls, 
    vendorAcceptOrder, 
    vendorMarkReady, 
    vendorCompleteOrder,
    currentUser,
    switchUser,
    signOut,
    navigate
  } = useApp();

  const [vendorStallId, setVendorStallId] = useState('buttys');
  const [vendorPin, setVendorPin] = useState('••••');

  const [etaInputs, setEtaInputs] = useState({}); // orderId -> minutes custom input
  const [isMuted, setIsMutedState] = useState(getAudioMuted());
  const [mobileTab, setMobileTab] = useState('all'); // 'all', 'new', 'prep', 'ready'

  // If this tab is NOT signed in as a vendor, render pure Vendor Sign In (no student sign in visible)
  if (!currentUser?.isSignedIn || currentUser?.role !== 'vendor') {
    const selectedStall = stalls.find(s => s.id === vendorStallId) || stalls[0];

    const handleVendorSignIn = (e) => {
      if (e) e.preventDefault();
      switchUser({
        isSignedIn: true,
        role: 'vendor',
        name: `${selectedStall.name} Kitchen Manager`,
        stallId: selectedStall.id,
        stallName: selectedStall.name,
        counterNumber: selectedStall.counterNumber
      });
    };

    return (
      <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center p-4 animate-in fade-in duration-200">
        <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6">
          
          {/* Header: Pure Vendor Branding */}
          <div className="text-center space-y-2">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 flex items-center justify-center text-amber-600 dark:text-amber-400 shadow-xs">
              <Store className="w-7 h-7" />
            </div>
            <h1 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">
              Vendor Kitchen Sign In
            </h1>
            <p className="text-xs text-slate-400">
              Kitchen Display System (KDS) & Real-Time Order Dispatch Board
            </p>
          </div>

          {/* Quick Demo Login Button */}
          <button
            type="button"
            onClick={handleVendorSignIn}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center space-x-2 shadow-md hover:shadow-lg transition-all cursor-pointer"
          >
            <Zap className="w-4 h-4 text-amber-200 fill-amber-200" />
            <span>⚡ Instant Demo Login as {selectedStall.name}</span>
          </button>

          <div className="relative my-2">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200 dark:border-slate-800"></div>
            </div>
            <div className="relative flex justify-center text-[10px] uppercase">
              <span className="bg-white dark:bg-slate-900 px-3 text-slate-400">or sign in with kitchen credentials</span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleVendorSignIn} className="space-y-4">
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                Select Your Food Court Restaurant / Stall
              </label>
              <select
                value={vendorStallId}
                onChange={(e) => setVendorStallId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-amber-500 font-medium cursor-pointer"
              >
                {stalls.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.cuisineTag})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                Kitchen Manager PIN Code
              </label>
              <input
                type="password"
                value={vendorPin}
                onChange={(e) => setVendorPin(e.target.value)}
                placeholder="4-digit PIN"
                className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-amber-500 font-mono tracking-widest"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-slate-800 dark:bg-slate-100 hover:bg-slate-900 dark:hover:bg-white text-white dark:text-slate-900 font-bold text-xs sm:text-sm flex items-center justify-center space-x-2 transition-colors cursor-pointer shadow-sm"
            >
              <ChefHat className="w-4 h-4" />
              <span>Sign In to {selectedStall.name} KDS</span>
            </button>
          </form>

        </div>
      </div>
    );
  }

  const activeStallId = currentUser.stallId || 'buttys';
  const currentStall = stalls.find(s => s.id === activeStallId) || stalls[0];
  const displayName = currentUser.stallName || currentStall?.name || "Butty's";

  const handleToggleMute = () => {
    const nextState = !isMuted;
    setAudioMuted(nextState);
    setIsMutedState(nextState);
  };

  // Filter orders by active vendor stall
  const filteredOrders = orders.filter(ord => ord.stallId === activeStallId);

  // Categorize orders into the 3 POS columns
  const newRequests = filteredOrders.filter(ord => ord.status === 'new');
  const preparingOrders = filteredOrders.filter(ord => ord.status === 'preparing');
  const readyOrders = filteredOrders.filter(ord => ord.status === 'ready');
  const completedOrders = filteredOrders.filter(ord => ord.status === 'completed');

  // Handle preset ETA click
  const setPresetEta = (orderId, mins) => {
    setEtaInputs(prev => ({ ...prev, [orderId]: mins }));
  };

  const handleAcceptAndSendEta = (order) => {
    const customOrPreset = etaInputs[order.id];
    const finalMinutes = customOrPreset ? Number(customOrPreset) : (order.algorithmicPrepTime || 10);
    vendorAcceptOrder(order.id, finalMinutes);
  };

  const getElapsedTimeText = (timestamp) => {
    if (!timestamp) return 'Just now';
    const mins = Math.floor((Date.now() - timestamp) / 60000);
    if (mins <= 0) return 'Just now';
    return `${mins}m ago`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8 transition-colors">
      
      {/* Top Header: Restaurant Name & Multi-tab quick action */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center space-x-3.5">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 flex items-center justify-center text-amber-600 dark:text-amber-400 shadow-xs shrink-0">
            <Store className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">
              {displayName}
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => {
              signOut();
              navigate('/vendor');
            }}
            className="flex-1 sm:flex-none flex items-center justify-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-rose-600 dark:bg-slate-800 dark:hover:bg-rose-950/40 text-slate-700 dark:text-slate-300 text-xs font-semibold transition-colors cursor-pointer border border-slate-200 dark:border-slate-700 shadow-xs"
            title="Switch Restaurant or Sign Out of Kitchen POS"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Switch Restaurant</span>
          </button>

          <a
            href="/vendor"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 sm:flex-none flex items-center justify-center space-x-1.5 px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/50 dark:hover:bg-amber-900/50 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs font-bold transition-colors shadow-xs whitespace-nowrap"
            title="Open Vendor POS/KDS in a separate tab to monitor live orders"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Open in New Tab</span>
          </a>
        </div>
      </div>

      {/* Real-time Metrics Pill Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 mb-6 sm:mb-8">
        <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] sm:text-[11px] text-slate-400 uppercase font-semibold">New Requests</span>
            <div className="text-lg sm:text-xl font-bold text-blue-600 dark:text-blue-400">{newRequests.length}</div>
          </div>
          <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center text-blue-600 text-xs font-bold">
            1
          </span>
        </div>

        <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] sm:text-[11px] text-slate-400 uppercase font-semibold">In Cooking Prep</span>
            <div className="text-lg sm:text-xl font-bold text-amber-600 dark:text-amber-400">{preparingOrders.length}</div>
          </div>
          <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-amber-50 dark:bg-amber-950/50 flex items-center justify-center text-amber-600 text-xs font-bold">
            2
          </span>
        </div>

        <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] sm:text-[11px] text-slate-400 uppercase font-semibold">Ready for Pickup</span>
            <div className="text-lg sm:text-xl font-bold text-emerald-600 dark:text-emerald-400">{readyOrders.length}</div>
          </div>
          <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 flex items-center justify-center text-emerald-600 text-xs font-bold">
            3
          </span>
        </div>

        <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] sm:text-[11px] text-slate-400 uppercase font-semibold">Handed Over</span>
            <div className="text-lg sm:text-xl font-bold text-slate-600 dark:text-slate-400">{completedOrders.length}</div>
          </div>
          <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 text-xs font-bold">
            ✓
          </span>
        </div>
      </div>

      {/* Mobile Column Segmented Tabs: Instant filtering on phones */}
      <div className="lg:hidden flex items-center space-x-1.5 overflow-x-auto pb-1 mb-5 -mx-4 px-4 scrollbar-none">
        <button
          type="button"
          onClick={() => setMobileTab('all')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all border shrink-0 cursor-pointer ${
            mobileTab === 'all'
              ? 'bg-slate-800 text-white dark:bg-slate-100 dark:text-slate-900 border-slate-800 dark:border-slate-100 shadow-xs'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
          }`}
        >
          All ({filteredOrders.length})
        </button>
        <button
          type="button"
          onClick={() => setMobileTab('new')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all border shrink-0 cursor-pointer ${
            mobileTab === 'new'
              ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
          }`}
        >
          New ({newRequests.length})
        </button>
        <button
          type="button"
          onClick={() => setMobileTab('prep')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all border shrink-0 cursor-pointer ${
            mobileTab === 'prep'
              ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
          }`}
        >
          Cooking ({preparingOrders.length})
        </button>
        <button
          type="button"
          onClick={() => setMobileTab('ready')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all border shrink-0 cursor-pointer ${
            mobileTab === 'ready'
              ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
          }`}
        >
          Ready ({readyOrders.length})
        </button>
      </div>

      {/* ================= THREE AIRY ODOO POS COLUMNS ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* ================= COLUMN 1: NEW REQUESTS ================= */}
        <div className={`bg-slate-50/70 dark:bg-slate-900/60 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-4 ${
          mobileTab === 'all' || mobileTab === 'new' ? 'block' : 'hidden lg:block'
        }`}>
          
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
              <h2 className="font-bold text-sm text-slate-800 dark:text-slate-100 uppercase tracking-wide">
                New Requests
              </h2>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold text-xs">
              {newRequests.length}
            </span>
          </div>

          {newRequests.length === 0 ? (
            <div className="py-12 text-center text-xs text-slate-400 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
              No new incoming requests waiting.
            </div>
          ) : (
            <div className="space-y-4">
              {newRequests.map(order => {
                const currentSelectedEta = etaInputs[order.id] ?? order.algorithmicPrepTime ?? 10;

                return (
                  <div
                    key={order.id}
                    className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm hover:border-blue-300 dark:hover:border-blue-700 transition-all space-y-3"
                  >
                    {/* Card Top: Token, Time, Student */}
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-mono text-2xl font-extrabold text-blue-600 dark:text-blue-400">
                            #{order.token}
                          </span>
                          <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                            {order.studentName}
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-400">
                          {order.studentId} • Received {getElapsedTimeText(order.createdAt)}
                        </span>
                      </div>
                    </div>

                    {/* Itemized Dishes List with system prep time */}
                    <div className="bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 space-y-1.5 text-xs">
                      {order.items.map((it, idx) => (
                        <div key={idx} className="flex items-center justify-between">
                          <span className="font-medium text-slate-700 dark:text-slate-200">
                            <strong className="text-emerald-600 dark:text-emerald-400">{it.quantity}x</strong> {it.name}
                          </span>
                          <span className="text-[11px] text-slate-400">
                            Prep: {it.prepTime}m
                          </span>
                        </div>
                      ))}

                      {order.notes && (
                        <div className="pt-1.5 border-t border-slate-200/60 dark:border-slate-700 text-[11px] text-amber-700 dark:text-amber-400 font-medium">
                          Note: "{order.notes}"
                        </div>
                      )}
                    </div>

                    {/* Algorithmic Estimate Pill */}
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>Calculated Prep Time:</span>
                      <span className="font-mono font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                        ~{order.algorithmicPrepTime} mins
                      </span>
                    </div>

                    {/* ETA Selector Controls: Preset Buttons + Custom Input */}
                    <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                      <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                        Confirm Pickup ETA (Mins):
                      </span>
                      
                      <div className="grid grid-cols-4 gap-1.5">
                        {[5, 10, 15, 20].map(mins => (
                          <button
                            key={mins}
                            type="button"
                            onClick={() => setPresetEta(order.id, mins)}
                            className={`py-1 rounded-lg text-xs font-bold transition-all border ${
                              Number(currentSelectedEta) === mins
                                ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                            }`}
                          >
                            {mins}m
                          </button>
                        ))}
                      </div>

                      {/* Custom input */}
                      <div className="flex items-center space-x-2 pt-1">
                        <span className="text-[11px] text-slate-400">Custom:</span>
                        <input
                          type="number"
                          min="1"
                          max="60"
                          value={currentSelectedEta}
                          onChange={(e) => setPresetEta(order.id, e.target.value)}
                          className="w-16 px-2 py-1 rounded-lg text-xs font-mono font-bold text-center bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100"
                        />
                        <span className="text-[11px] text-slate-400">minutes</span>
                      </div>
                    </div>

                    {/* Accept & Send ETA Button */}
                    <button
                      onClick={() => handleAcceptAndSendEta(order)}
                      className="w-full py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center space-x-1.5 shadow-sm transition-all"
                    >
                      <Check className="w-4 h-4" />
                      <span>Accept & Send {currentSelectedEta}m ETA</span>
                    </button>

                  </div>
                );
              })}
            </div>
          )}

        </div>

        {/* ================= COLUMN 2: PREPARING ================= */}
        <div className={`bg-slate-50/70 dark:bg-slate-900/60 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-4 ${
          mobileTab === 'all' || mobileTab === 'prep' ? 'block' : 'hidden lg:block'
        }`}>
          
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse"></span>
              <h2 className="font-bold text-sm text-slate-800 dark:text-slate-100 uppercase tracking-wide">
                Cooking / Preparing
              </h2>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 font-bold text-xs">
              {preparingOrders.length}
            </span>
          </div>

          {preparingOrders.length === 0 ? (
            <div className="py-12 text-center text-xs text-slate-400 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
              No orders currently in the kitchen.
            </div>
          ) : (
            <div className="space-y-4">
              {preparingOrders.map(order => {
                const targetMins = order.confirmedWaitMinutes || 10;
                const elapsedMins = Math.floor((Date.now() - (order.confirmedAt || order.createdAt)) / 60000);
                const remainingMins = Math.max(0, targetMins - elapsedMins);

                return (
                  <div
                    key={order.id}
                    className="bg-white dark:bg-slate-900 rounded-xl border border-amber-200 dark:border-amber-900/60 p-4 shadow-sm space-y-3"
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-mono text-2xl font-extrabold text-amber-600 dark:text-amber-400">
                            #{order.token}
                          </span>
                          <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                            {order.studentName}
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-400">
                          {order.studentId} • Cooking started {getElapsedTimeText(order.confirmedAt)}
                        </span>
                      </div>

                      <div className="text-right">
                        <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                          ETA: {targetMins}m
                        </span>
                      </div>
                    </div>

                    {/* Items */}
                    <div className="bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 space-y-1 text-xs">
                      {order.items.map((it, idx) => (
                        <div key={idx} className="flex items-center justify-between">
                          <span className="font-medium text-slate-700 dark:text-slate-200">
                            {it.quantity}x {it.name}
                          </span>
                          <span className="text-slate-400 font-mono text-[11px]">
                            ₹{(it.price * it.quantity).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Progress indicator */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px] text-slate-500">
                        <span>Kitchen Timer</span>
                        <span className="font-bold text-amber-600 dark:text-amber-400">
                          {remainingMins > 0 ? `~${remainingMins} mins left` : 'Due right now!'}
                        </span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div 
                          className="bg-amber-500 h-full rounded-full transition-all"
                          style={{ width: `${Math.min(100, (elapsedMins / targetMins) * 100)}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* "Mark Ready for Pickup" Button */}
                    <button
                      onClick={() => vendorMarkReady(order.id)}
                      className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold text-xs flex items-center justify-center space-x-1.5 shadow-md hover:shadow-lg transition-all"
                    >
                      <Sparkles className="w-4 h-4 text-emerald-100" />
                      <span>Mark Ready for Pickup 🔔</span>
                    </button>

                  </div>
                );
              })}
            </div>
          )}

        </div>

        {/* ================= COLUMN 3: READY FOR PICKUP ================= */}
        <div className={`bg-emerald-50/40 dark:bg-slate-900/60 rounded-2xl border border-emerald-200 dark:border-emerald-900/60 p-4 space-y-4 ${
          mobileTab === 'all' || mobileTab === 'ready' ? 'block' : 'hidden lg:block'
        }`}>
          
          <div className="flex items-center justify-between pb-3 border-b border-emerald-200 dark:border-emerald-900/60">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-bounce"></span>
              <h2 className="font-bold text-sm text-emerald-900 dark:text-emerald-300 uppercase tracking-wide">
                Ready for Pickup
              </h2>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-emerald-200 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-300 font-bold text-xs">
              {readyOrders.length}
            </span>
          </div>

          {readyOrders.length === 0 ? (
            <div className="py-12 text-center text-xs text-slate-400 border border-dashed border-emerald-200 dark:border-slate-800 rounded-xl">
              No orders waiting at the counter.
            </div>
          ) : (
            <div className="space-y-4">
              {readyOrders.map(order => (
                <div
                  key={order.id}
                  className="bg-white dark:bg-slate-900 rounded-xl border-2 border-emerald-400 dark:border-emerald-600 p-4 shadow-md space-y-3 relative overflow-hidden animate-pulse-ready"
                >
                  <div className="absolute top-0 right-0 bg-emerald-500 text-white text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-bl">
                    At Counter
                  </div>

                  {/* High-Contrast Token Badge in Bright Medium Green */}
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-mono text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
                          #{order.token}
                        </span>
                        <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                          {order.studentName}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-400">
                        {order.studentId} • Ready since {getElapsedTimeText(order.readyAt)}
                      </span>
                    </div>
                  </div>

                  {/* Items */}
                  <div className="bg-emerald-50/50 dark:bg-slate-800/50 p-2.5 rounded-lg border border-emerald-100 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 space-y-1">
                    {order.items.map((it, idx) => (
                      <div key={idx} className="flex items-center justify-between">
                        <span><strong>{it.quantity}x</strong> {it.name}</span>
                        <span className="text-slate-400 font-mono">₹{(it.price * it.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  {/* "Hand Over / Complete" Button */}
                  <button
                    onClick={() => vendorCompleteOrder(order.id)}
                    className="w-full py-2.5 px-3 rounded-xl bg-slate-800 dark:bg-slate-100 hover:bg-slate-900 dark:hover:bg-white text-white dark:text-slate-900 font-bold text-xs flex items-center justify-center space-x-1.5 transition-all shadow-sm"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
                    <span>Customer Picked Up (Complete)</span>
                  </button>

                </div>
              ))}
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
