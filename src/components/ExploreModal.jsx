import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  Compass, 
  Store, 
  Clock, 
  Users, 
  ChefHat, 
  Sparkles, 
  Layers, 
  Plus, 
  Minus, 
  CheckCircle2, 
  Flame, 
  ArrowRight,
  ExternalLink,
  Zap,
  ShoppingBag
} from 'lucide-react';

export function ExploreModal({ isOpen, onClose }) {
  const { 
    stalls, 
    stallMetrics, 
    orders, 
    cart, 
    cartTotals, 
    addToCart, 
    updateCartQuantity, 
    clearCart, 
    placePreOrder, 
    navigate,
    currentUser
  } = useApp();

  const [activeTab, setActiveTab] = useState('stalls'); // 'stalls' | 'calculator' | 'kds'
  const [selectedStallId, setSelectedStallId] = useState('wok-roll');

  if (!isOpen) return null;

  const selectedStall = stalls.find(s => s.id === selectedStallId) || stalls[0];
  const stallMetric = stallMetrics[selectedStall.id] || { baseWaitMinutes: 12, activeOrdersCount: 2 };

  // Orders ahead in line for selected stall
  const activeOrdersForStall = orders.filter(
    o => o.stallId === selectedStall.id && (o.status === 'new' || o.status === 'preparing')
  );

  const handleOpenFullStall = (id) => {
    onClose();
    navigate(`/stalls/${id}`);
  };

  const handleOpenKDS = () => {
    onClose();
    navigate('/vendor');
  };

  const handleExplorePlaceOrder = () => {
    if (cart.items.length === 0) return;
    placePreOrder(currentUser.name || 'Alex Rivera', currentUser.studentId || 'CS-2024-88', 'Campus Meal Card');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="w-full max-w-4xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Modal Top Header */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/70 dark:bg-slate-800/60">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-700 flex items-center justify-center text-emerald-700 dark:text-emerald-400 shadow-xs">
              <Compass className="w-5 h-5 animate-spin-slow" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-bold text-base text-slate-800 dark:text-slate-100">
                  Explore Food Court & Live Queues
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  Interactive Preview
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Check counters, calculate live dish prep times, and preview kitchen tickets
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs (Odoo POS Segmented Controls) */}
        <div className="px-6 pt-3 pb-2 border-b border-slate-100 dark:border-slate-800/80 bg-white dark:bg-slate-900 flex items-center justify-between gap-2 overflow-x-auto">
          <div className="flex items-center space-x-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold">
            <button
              onClick={() => setActiveTab('stalls')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg transition-all ${
                activeTab === 'stalls'
                  ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              <Store className="w-3.5 h-3.5" />
              <span>Campus Stalls (4)</span>
            </button>

            <button
              onClick={() => setActiveTab('calculator')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg transition-all ${
                activeTab === 'calculator'
                  ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Wait-Time Calculator</span>
            </button>

            <button
              onClick={() => setActiveTab('kds')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg transition-all ${
                activeTab === 'kds'
                  ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              <ChefHat className="w-3.5 h-3.5" />
              <span>Live Kitchen POS</span>
            </button>
          </div>

          <div className="text-xs text-slate-400 hidden sm:flex items-center space-x-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Zero Map / Express Counter Pickup</span>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* ================= TAB 1: STALLS DIRECTORY ================= */}
          {activeTab === 'stalls' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Select any stall to inspect queue time and menu:</span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                  4 Counters Active Today
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {stalls.map(stall => {
                  const metric = stallMetrics[stall.id] || { baseWaitMinutes: 10, activeOrdersCount: 2 };
                  const isSelected = selectedStallId === stall.id;

                  return (
                    <div
                      key={stall.id}
                      onClick={() => setSelectedStallId(stall.id)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-3 ${
                        isSelected
                          ? 'bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-400 dark:border-emerald-600 shadow-md ring-2 ring-emerald-500/20'
                          : 'bg-white dark:bg-slate-800/60 border-slate-200 dark:border-slate-700/80 hover:border-emerald-300'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center space-x-2">
                            <h4 className="font-bold text-sm text-slate-800 dark:text-slate-100">
                              {stall.name}
                            </h4>
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                              {stall.counterNumber}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            {stall.cuisineTag}
                          </p>
                        </div>

                        <span className="text-xs font-bold text-amber-600 bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded-lg border border-amber-200 dark:border-amber-800">
                          ★ {stall.rating}
                        </span>
                      </div>

                      {/* Wait time and Queue metrics */}
                      <div className="grid grid-cols-2 gap-2 text-xs p-2.5 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-700/60">
                        <div>
                          <span className="text-[10px] text-slate-400 uppercase font-semibold block">Queue Ahead</span>
                          <span className="font-bold text-slate-700 dark:text-slate-200">
                            {metric.activeOrdersCount} in line
                          </span>
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-400 uppercase font-semibold block">Wait Time</span>
                          <span className="font-bold text-emerald-600 dark:text-emerald-400">
                            ~{metric.baseWaitMinutes} mins
                          </span>
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="pt-2 flex items-center justify-between text-xs">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedStallId(stall.id);
                            setActiveTab('calculator');
                          }}
                          className="font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center space-x-1"
                        >
                          <span>Quick Calculator</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>

                        <a
                          href={`/student/${stall.id}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => {
                            e.stopPropagation();
                          }}
                          className="text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400 flex items-center space-x-1 text-[11px] font-semibold p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                          title={`Open ${stall.name} menu in a new tab`}
                        >
                          <span>Full Menu</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>

                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ================= TAB 2: SMART CALCULATOR ================= */}
          {activeTab === 'calculator' && (
            <div className="space-y-6">
              
              {/* Stall selector pills */}
              <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
                <span className="text-xs text-slate-400 font-medium">Stall:</span>
                {stalls.map(s => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedStallId(s.id)}
                    className={`px-3 py-1 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
                      selectedStallId === s.id
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                        : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {s.name.split(' ')[0]} ({s.counterNumber})
                  </button>
                ))}
              </div>

              {/* Dynamic Math Box */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50/60 dark:from-emerald-950/40 dark:to-teal-950/20 border border-emerald-200 dark:border-emerald-800 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-emerald-800 dark:text-emerald-300 flex items-center space-x-1.5">
                    <Zap className="w-4 h-4 text-emerald-600" />
                    <span>Real-Time Math Formula</span>
                  </span>
                  <span className="font-mono text-emerald-700 dark:text-emerald-400 font-bold bg-white dark:bg-slate-900 px-2.5 py-0.5 rounded-lg border border-emerald-200 dark:border-emerald-800">
                    Total Wait: ~{stallMetric.baseWaitMinutes + cartTotals.estimatedPrepMinutes} mins
                  </span>
                </div>

                <div className="text-xs text-slate-600 dark:text-slate-300 grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1 font-mono">
                  <div className="bg-white/80 dark:bg-slate-900/80 p-2 rounded-xl text-center border border-emerald-100 dark:border-slate-800">
                    <span className="text-[10px] text-slate-400 block font-sans">Queue Ahead</span>
                    <strong className="text-slate-800 dark:text-slate-200">{stallMetric.baseWaitMinutes} mins</strong>
                  </div>
                  <div className="bg-white/80 dark:bg-slate-900/80 p-2 rounded-xl text-center border border-emerald-100 dark:border-slate-800">
                    <span className="text-[10px] text-slate-400 block font-sans">Selected Prep</span>
                    <strong className="text-emerald-600 dark:text-emerald-400">+{cartTotals.estimatedPrepMinutes} mins</strong>
                  </div>
                  <div className="bg-emerald-100/80 dark:bg-emerald-900/60 p-2 rounded-xl text-center border border-emerald-300 dark:border-emerald-700">
                    <span className="text-[10px] text-emerald-700 dark:text-emerald-300 block font-sans">Ready At</span>
                    <strong className="text-emerald-900 dark:text-emerald-100">
                      {new Date(Date.now() + (stallMetric.baseWaitMinutes + cartTotals.estimatedPrepMinutes) * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </strong>
                  </div>
                </div>
              </div>

              {/* Sample items to click and calculate */}
              <div>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                  Sample Dishes from {selectedStall.name}:
                </span>
                <div className="space-y-2">
                  {selectedStall.menu.slice(0, 4).map(item => {
                    const inCart = cart.stallId === selectedStall.id && cart.items.find(i => i.id === item.id);
                    const qty = inCart ? inCart.quantity : 0;

                    return (
                      <div
                        key={item.id}
                        className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between text-xs"
                      >
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="font-bold text-slate-800 dark:text-slate-200">{item.name}</span>
                            <span className="px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-semibold text-[10px]">
                              Prep: {item.prepTime}m
                            </span>
                          </div>
                          <span className="text-slate-400 font-mono">₹{item.price.toFixed(2)}</span>
                        </div>

                        <div className="flex items-center space-x-1.5">
                          {qty > 0 ? (
                            <div className="flex items-center space-x-2 bg-emerald-50 dark:bg-emerald-950 p-1 rounded-lg border border-emerald-200 dark:border-emerald-800">
                              <button
                                onClick={() => updateCartQuantity(item.id, -1)}
                                className="w-5 h-5 rounded bg-white dark:bg-slate-800 text-slate-600 flex items-center justify-center font-bold"
                              >
                                -
                              </button>
                              <span className="font-mono font-bold text-emerald-700 dark:text-emerald-300 w-4 text-center">
                                {qty}
                              </span>
                              <button
                                onClick={() => updateCartQuantity(item.id, 1)}
                                className="w-5 h-5 rounded bg-white dark:bg-slate-800 text-slate-600 flex items-center justify-center font-bold"
                              >
                                +
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => addToCart(selectedStall.id, item)}
                              className="px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-emerald-400 font-bold text-slate-700 dark:text-slate-300 flex items-center space-x-1"
                            >
                              <Plus className="w-3 h-3" />
                              <span>Add</span>
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Instant place pre-order CTA if cart has items */}
              {cart.items.length > 0 && (
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="font-bold text-xs text-slate-800 dark:text-slate-200 block">
                      {cartTotals.totalCount} items in tray • Total: ₹{cartTotals.subtotal.toFixed(2)}
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Estimated pickup in ~{stallMetric.baseWaitMinutes + cartTotals.estimatedPrepMinutes} minutes
                    </span>
                  </div>

                  <button
                    onClick={handleExplorePlaceOrder}
                    className="py-2 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center space-x-1.5 shadow-sm"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Generate Token & Place Order</span>
                  </button>
                </div>
              )}

            </div>
          )}

          {/* ================= TAB 3: KITCHEN KDS PREVIEW ================= */}
          {activeTab === 'kds' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">Live order tickets waiting in the food court kitchen:</span>
                <button
                  onClick={handleOpenKDS}
                  className="font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center space-x-1"
                >
                  <span>Open Full Screen KDS</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                
                {/* New Column */}
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex justify-between items-center text-xs font-bold text-blue-600">
                    <span>1. New Requests</span>
                    <span className="bg-blue-100 dark:bg-blue-950 px-1.5 py-0.2 rounded text-[11px]">
                      {orders.filter(o => o.status === 'new').length}
                    </span>
                  </div>
                  {orders.filter(o => o.status === 'new').slice(0, 2).map(o => (
                    <div key={o.id} className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs space-y-1">
                      <div className="flex justify-between font-bold">
                        <span className="text-blue-600 font-mono">#{o.token}</span>
                        <span className="text-slate-500">{o.studentName}</span>
                      </div>
                      <p className="text-[11px] text-slate-400 line-clamp-1">{o.stallName}</p>
                    </div>
                  ))}
                </div>

                {/* Preparing Column */}
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex justify-between items-center text-xs font-bold text-amber-600">
                    <span>2. Cooking Prep</span>
                    <span className="bg-amber-100 dark:bg-amber-950 px-1.5 py-0.2 rounded text-[11px]">
                      {orders.filter(o => o.status === 'preparing').length}
                    </span>
                  </div>
                  {orders.filter(o => o.status === 'preparing').slice(0, 2).map(o => (
                    <div key={o.id} className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-900/60 text-xs space-y-1">
                      <div className="flex justify-between font-bold">
                        <span className="text-amber-600 font-mono">#{o.token}</span>
                        <span className="text-slate-500">ETA: {o.confirmedWaitMinutes || 10}m</span>
                      </div>
                      <p className="text-[11px] text-slate-400 line-clamp-1">{o.stallName}</p>
                    </div>
                  ))}
                </div>

                {/* Ready Column */}
                <div className="p-3 rounded-xl bg-emerald-50/50 dark:bg-slate-800/50 border border-emerald-200 dark:border-emerald-900/60 space-y-2">
                  <div className="flex justify-between items-center text-xs font-bold text-emerald-600">
                    <span>3. Ready at Counter</span>
                    <span className="bg-emerald-100 dark:bg-emerald-950 px-1.5 py-0.2 rounded text-[11px]">
                      {orders.filter(o => o.status === 'ready').length}
                    </span>
                  </div>
                  {orders.filter(o => o.status === 'ready').slice(0, 2).map(o => (
                    <div key={o.id} className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border-2 border-emerald-400 dark:border-emerald-600 text-xs space-y-1 animate-pulse-ready">
                      <div className="flex justify-between font-bold">
                        <span className="text-emerald-600 font-mono text-sm">#{o.token}</span>
                        <span className="text-emerald-700 dark:text-emerald-300">COUNTER {o.counterNumber}</span>
                      </div>
                      <p className="text-[11px] text-slate-400 line-clamp-1">{o.studentName}</p>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          )}

        </div>

        {/* Modal Bottom Actions */}
        <div className="px-6 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/60 flex items-center justify-between text-xs">
          <span className="text-slate-500 dark:text-slate-400">
            Current Session: <strong className="text-slate-700 dark:text-slate-200">{currentUser.name}</strong> ({currentUser.role})
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900 font-bold hover:bg-slate-700 transition-colors shadow-sm"
          >
            Back to Landing Page
          </button>
        </div>

      </div>
    </div>
  );
}
