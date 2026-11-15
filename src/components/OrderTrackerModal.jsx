import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  Clock, 
  CheckCircle2, 
  ChefHat, 
  Store, 
  Sparkles, 
  AlertCircle, 
  ArrowRight,
  Flame,
  Volume2,
  Share2
} from 'lucide-react';
import { playOrderReadySound } from '../utils/audio';

export function OrderTrackerModal() {
  const { 
    isTrackerOpen, 
    setIsTrackerOpen, 
    trackedOrderId, 
    setTrackedOrderId, 
    orders,
    currentUser 
  } = useApp();

  // Find the student's own orders
  const studentOrders = orders.filter(
    o => o.studentId === currentUser.studentId || o.studentName === currentUser.name
  );

  // Find the currently tracked order (only from student's own orders)
  const currentOrder = studentOrders.find(o => o.id === trackedOrderId) || studentOrders[0];

  // Time remaining calculator
  const [secondsRemaining, setSecondsRemaining] = useState(0);

  useEffect(() => {
    if (!currentOrder) return;

    const calculateRemaining = () => {
      const waitMinutes = currentOrder.confirmedWaitMinutes || currentOrder.totalEstimatedWaitMinutes || 10;
      const startTime = currentOrder.confirmedAt || currentOrder.createdAt;
      const targetTime = startTime + waitMinutes * 60 * 1000;
      const diffSecs = Math.max(0, Math.floor((targetTime - Date.now()) / 1000));
      setSecondsRemaining(diffSecs);
    };

    calculateRemaining();
    const interval = setInterval(calculateRemaining, 1000);
    return () => clearInterval(interval);
  }, [currentOrder]);

  if (!isTrackerOpen || !currentOrder) return null;

  const isReady = currentOrder.status === 'ready';
  const isPreparing = currentOrder.status === 'preparing';
  const isNew = currentOrder.status === 'new';
  const isCompleted = currentOrder.status === 'completed';

  const formatCountdown = (secs) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins}m ${remainingSecs < 10 ? '0' : ''}${remainingSecs}s`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="w-full max-w-xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/50">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
            <span className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">
              Live Order Tracker & Pickup Token
            </span>
          </div>

          <button
            onClick={() => setIsTrackerOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 sm:space-y-6">

          {/* Big High-Contrast Token Card */}
          <div className={`rounded-2xl p-5 sm:p-6 text-center border transition-all ${
            isReady 
              ? 'bg-gradient-to-b from-emerald-50 to-emerald-100/60 dark:from-emerald-950/40 dark:to-emerald-900/40 border-emerald-400 dark:border-emerald-600 shadow-lg animate-pulse-ready'
              : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700'
          }`}>
            <span className="text-[10px] sm:text-xs uppercase tracking-widest font-semibold text-slate-500 dark:text-slate-400">
              Food Court Pickup Token
            </span>
            
            <div className="my-1.5 sm:my-2 flex items-center justify-center space-x-2">
              <span className={`text-4xl sm:text-6xl font-extrabold tracking-tight font-mono ${
                isReady 
                  ? 'text-emerald-600 dark:text-emerald-400' 
                  : 'text-slate-800 dark:text-slate-100'
              }`}>
                #{currentOrder.token}
              </span>
            </div>

            <div className="flex items-center justify-center space-x-2 text-sm text-slate-600 dark:text-slate-300">
              <Store className="w-4 h-4 text-emerald-600" />
              <span className="font-semibold text-slate-800 dark:text-slate-200">{currentOrder.stallName}</span>
            </div>

            {/* Prominent Status Callout */}
            <div className="mt-4">
              {isReady && (
                <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-sm shadow-md animate-bounce">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>YOUR FOOD IS READY FOR PICKUP!</span>
                </div>
              )}

              {isPreparing && (
                <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 text-sm font-semibold">
                  <Flame className="w-4 h-4 text-amber-500 animate-pulse" />
                  <span>Cooking Now in Kitchen • Confirmed by Vendor</span>
                </div>
              )}

              {isNew && (
                <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-sm font-semibold">
                  <Clock className="w-4 h-4 text-blue-500 animate-spin" />
                  <span>Order Placed • Awaiting Vendor Confirmation</span>
                </div>
              )}

              {isCompleted && (
                <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-sm font-medium">
                  <CheckCircle2 className="w-4 h-4 text-slate-400" />
                  <span>Order Picked Up & Completed</span>
                </div>
              )}
            </div>
          </div>

          {/* Stepper Progress Bar */}
          <div className="bg-white dark:bg-slate-800/40 p-4 rounded-xl border border-slate-200 dark:border-slate-700/80">
            <div className="grid grid-cols-4 gap-2 text-center text-xs">
              
              {/* Step 1: Placed */}
              <div className="flex flex-col items-center">
                <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-xs mb-1.5">
                  ✓
                </div>
                <span className="font-semibold text-slate-800 dark:text-slate-200">Placed</span>
                <span className="text-[10px] text-slate-400">Recorded</span>
              </div>

              {/* Step 2: Confirmed */}
              <div className="flex flex-col items-center">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs mb-1.5 transition-colors ${
                  isPreparing || isReady || isCompleted
                    ? 'bg-emerald-500 text-white'
                    : 'bg-slate-200 dark:bg-slate-700 text-slate-500'
                }`}>
                  {isPreparing || isReady || isCompleted ? '✓' : '2'}
                </div>
                <span className="font-semibold text-slate-800 dark:text-slate-200">Confirmed</span>
                <span className="text-[10px] text-slate-400">ETA Sent</span>
              </div>

              {/* Step 3: Preparing */}
              <div className="flex flex-col items-center">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs mb-1.5 transition-colors ${
                  isPreparing
                    ? 'bg-amber-500 text-white animate-pulse'
                    : isReady || isCompleted
                    ? 'bg-emerald-500 text-white'
                    : 'bg-slate-200 dark:bg-slate-700 text-slate-500'
                }`}>
                  {isReady || isCompleted ? '✓' : '3'}
                </div>
                <span className="font-semibold text-slate-800 dark:text-slate-200">Cooking</span>
                <span className="text-[10px] text-slate-400">In Pan/Oven</span>
              </div>

              {/* Step 4: Ready */}
              <div className="flex flex-col items-center">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs mb-1.5 transition-colors ${
                  isReady
                    ? 'bg-emerald-500 text-white ring-4 ring-emerald-200 dark:ring-emerald-900 animate-bounce'
                    : isCompleted
                    ? 'bg-emerald-500 text-white'
                    : 'bg-slate-200 dark:bg-slate-700 text-slate-500'
                }`}>
                  {isReady || isCompleted ? '✓' : '4'}
                </div>
                <span className="font-semibold text-slate-800 dark:text-slate-200">Ready</span>
                <span className="text-[10px] text-slate-400">At Counter</span>
              </div>

            </div>
          </div>

          {/* Wait Time Comparison: Algorithmic Estimate vs Confirmed Vendor ETA */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            
            {/* Algorithmic Estimate Card */}
            <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/50 dark:bg-slate-800/40">
              <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                Algorithmic Prediction
              </span>
              <div className="flex items-baseline space-x-1.5">
                <span className="text-xl font-bold text-slate-700 dark:text-slate-200">
                  ~{currentOrder.totalEstimatedWaitMinutes || (currentOrder.algorithmicPrepTime + 8)}
                </span>
                <span className="text-xs text-slate-500">mins total</span>
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                Queue wait ({currentOrder.currentQueueWaitAtPlacement || 8}m) + Prep ({currentOrder.algorithmicPrepTime}m)
              </p>
            </div>

            {/* Confirmed Vendor ETA Card */}
            <div className={`p-3.5 rounded-xl border transition-all ${
              currentOrder.confirmedWaitMinutes
                ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800'
                : 'bg-slate-50/50 dark:bg-slate-800/40 border-dashed border-slate-300 dark:border-slate-700'
            }`}>
              <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                Confirmed Kitchen ETA
              </span>
              <div className="flex items-baseline space-x-1.5">
                {currentOrder.confirmedWaitMinutes ? (
                  <>
                    <span className="text-xl font-bold text-emerald-600 dark:text-emerald-400">
                      {currentOrder.confirmedWaitMinutes} mins
                    </span>
                    <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      (Accepted)
                    </span>
                  </>
                ) : (
                  <span className="text-sm font-semibold text-amber-600 dark:text-amber-400 flex items-center space-x-1">
                    <Clock className="w-3.5 h-3.5 animate-spin" />
                    <span>Awaiting confirmation...</span>
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                {currentOrder.confirmedWaitMinutes 
                  ? `Kitchen confirmed at ${new Date(currentOrder.confirmedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
                  : 'Vendor is reviewing order queue now'}
              </p>
            </div>

          </div>

          {/* Countdown timer remaining */}
          {!isReady && !isCompleted && (
            <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-xl p-3 flex items-center justify-between text-xs">
              <div className="flex items-center space-x-2 text-emerald-800 dark:text-emerald-200">
                <Clock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Estimated Target Countdown:</span>
              </div>
              <span className="font-mono font-bold text-sm text-emerald-700 dark:text-emerald-300">
                {secondsRemaining > 0 ? formatCountdown(secondsRemaining) : 'Moments away...'}
              </span>
            </div>
          )}

          {/* Itemized Order Breakdown */}
          <div className="border border-slate-200 dark:border-slate-800 rounded-xl p-4 bg-white dark:bg-slate-900">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Order Items ({currentOrder.items.length})
            </h4>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {currentOrder.items.map((it, idx) => (
                <div key={idx} className="py-2 flex items-center justify-between text-xs sm:text-sm">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      {it.quantity}x
                    </span>
                    <span className="text-slate-700 dark:text-slate-200 font-medium">{it.name}</span>
                    <span className="text-[11px] text-slate-400 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                      Prep: {it.prepTime}m
                    </span>
                  </div>
                  <span className="font-semibold text-slate-800 dark:text-slate-100">
                    ₹{(it.price * it.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            {currentOrder.notes && (
              <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500">
                <span className="font-semibold text-slate-600 dark:text-slate-300">Notes: </span>
                {currentOrder.notes}
              </div>
            )}
          </div>

          {/* Pickup Instructions Box */}
          <div className="rounded-xl p-3.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs space-y-1.5">
            <div className="flex items-center space-x-2 font-semibold text-slate-700 dark:text-slate-200">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>Express Pickup Instructions:</span>
            </div>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
              When token #{currentOrder.token} turns green, head directly to <strong>{currentOrder.stallName}</strong> and show your screen to collect your hot meal. Zero line waiting required!
            </p>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 flex items-center justify-between">
          <span className="text-[11px] text-slate-400">
            Student: {currentOrder.studentName} ({currentOrder.studentId})
          </span>
          <button
            onClick={() => setIsTrackerOpen(false)}
            className="px-4 py-2 rounded-xl bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900 text-xs font-semibold hover:bg-slate-700 transition-colors shadow-sm"
          >
            Minimize Tracker
          </button>
        </div>

      </div>
    </div>
  );
}
