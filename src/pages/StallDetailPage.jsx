import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  ArrowLeft, 
  Clock, 
  Plus, 
  Minus, 
  Trash2, 
  Sparkles, 
  ShoppingBag,
  ExternalLink,
  ArrowRight
} from 'lucide-react';

export function StallDetailPage({ stallId }) {
  const { 
    stalls, 
    stallMetrics, 
    cart, 
    cartTotals, 
    addToCart, 
    updateCartQuantity, 
    clearCart, 
    setCartNotes,
    placePreOrder,
    navigate,
    currentUser
  } = useApp();

  const [activeMenuCategory, setActiveMenuCategory] = useState('All');
  const [studentNameInput, setStudentNameInput] = useState(currentUser.name || 'Alex Rivera');
  const [studentIdInput, setStudentIdInput] = useState(currentUser.studentId || 'CS-2024-88');
  const [paymentMethod, setPaymentMethod] = useState('Campus Meal Card');

  // Find stall
  const stall = stalls.find(s => s.id === stallId) || stalls[0];
  const metrics = stallMetrics[stall.id] || { baseWaitMinutes: 10 };
  const estimatedWaitMinutes = metrics.baseWaitMinutes || 10;

  // Menu filters
  const menuCategories = ['All', 'Bestsellers', 'Vegetarian', 'Non-Veg'];

  const filteredMenuItems = stall.menu.filter(item => {
    if (activeMenuCategory === 'All') return true;
    if (activeMenuCategory === 'Bestsellers') return item.bestseller;
    if (activeMenuCategory === 'Vegetarian') return item.veg;
    if (activeMenuCategory === 'Non-Veg') return !item.veg;
    return true;
  });

  const handlePlaceOrder = () => {
    if (cart.items.length === 0) return;
    placePreOrder(studentNameInput, studentIdInput, paymentMethod);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8 transition-colors pb-24 lg:pb-8">
      
      {/* Top Back Navigation */}
      <div className="mb-4 sm:mb-6">
        <button
          onClick={() => navigate('/student')}
          className="inline-flex items-center space-x-2 text-xs font-semibold text-slate-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Restaurants</span>
        </button>
      </div>

      {/* Stall Banner Header */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-6 mb-6 sm:mb-8 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {stall.cuisineTag}
              </span>
            </div>
            
            <h1 className="text-xl sm:text-3xl font-extrabold text-slate-800 dark:text-slate-100 mt-1">
              {stall.name}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              {stall.tagline} • Serving between {stall.openTime}
            </p>
          </div>

          {/* Action buttons & Estimated Wait */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            <a
              href={`/student/${stall.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-colors border border-slate-200 dark:border-slate-700"
              title="Open this stall menu in a separate browser tab"
            >
              <ExternalLink className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Open in New Tab</span>
            </a>

            {/* Simple Estimated Waiting Time Only */}
            <div className="flex items-center space-x-2 px-3 sm:px-4 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300">
              <Clock className="w-4 h-4 text-emerald-600" />
              <div>
                <span className="text-[9px] sm:text-[10px] text-emerald-600/80 dark:text-emerald-400/80 font-bold uppercase tracking-wider block">Estimated Wait</span>
                <span className="font-extrabold text-xs sm:text-sm">~{estimatedWaitMinutes} mins</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Main Grid: Left (Menu) + Right (Pre-Order Tray) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        
        {/* ================= LEFT COLUMN: Menu (7-8 cols) ================= */}
        <div className="lg:col-span-7 xl:col-span-8 space-y-6">
          
          {/* ============ MENU LIST ============ */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 sm:mb-6">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-800 dark:text-slate-100">
                  Counter Menu
                </h2>
                <p className="text-xs text-slate-400">
                  Select dishes to add to your counter pickup tray.
                </p>
              </div>

              {/* Menu Category Filter Pills: Edge-to-edge on phones */}
              <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none">
                {menuCategories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveMenuCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all border shrink-0 cursor-pointer ${
                      activeMenuCategory === cat
                        ? 'bg-slate-800 dark:bg-slate-100 text-white dark:text-slate-900 border-slate-800 dark:border-slate-100 shadow-xs'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Menu Items List */}
            <div className="space-y-3">
              {filteredMenuItems.map(item => {
                const inCart = cart.stallId === stall.id && cart.items.find(i => i.id === item.id);
                const quantity = inCart ? inCart.quantity : 0;

                return (
                  <div
                    key={item.id}
                    className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 hover:border-emerald-300 dark:hover:border-emerald-700 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs"
                  >
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className={`w-3.5 h-3.5 rounded-sm flex items-center justify-center border text-[9px] ${
                          item.veg 
                            ? 'border-emerald-500 text-emerald-600' 
                            : 'border-rose-500 text-rose-600'
                        }`}>
                          ●
                        </span>
                        <h4 className="font-bold text-sm text-slate-800 dark:text-slate-100">
                          {item.name}
                        </h4>
                        {item.bestseller && (
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                            Bestseller
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                        {item.description}
                      </p>
                      <div className="flex items-center space-x-2 mt-2">
                        <span className="font-bold text-sm text-slate-800 dark:text-slate-100 font-mono">
                          ₹{item.price.toFixed(2)}
                        </span>
                      </div>
                    </div>

                    {/* Stepper / Add button */}
                    <div className="shrink-0 flex items-center justify-end">
                      {quantity > 0 ? (
                        <div className="flex items-center space-x-2 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 rounded-xl p-1">
                          <button
                            onClick={() => updateCartQuantity(item.id, -1)}
                            className="w-7 h-7 rounded-lg bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center hover:bg-slate-100 shadow-xs cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-mono font-bold text-sm text-emerald-800 dark:text-emerald-300 px-2">
                            {quantity}
                          </span>
                          <button
                            onClick={() => updateCartQuantity(item.id, 1)}
                            className="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center hover:bg-emerald-500 shadow-xs cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => addToCart(stall.id, item)}
                          className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-600 text-slate-700 dark:text-slate-200 font-bold text-xs border border-slate-200 dark:border-slate-700 transition-all flex items-center space-x-1.5 cursor-pointer shadow-xs"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add to Tray</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* ================= RIGHT COLUMN: Clean Pre-Order Tray (4-5 cols) ================= */}
        <div id="preorder-tray-section" className="lg:col-span-5 xl:col-span-4 sticky top-24 space-y-4">
          
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-xs">
            
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center space-x-2">
                <ShoppingBag className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <h3 className="font-bold text-base text-slate-800 dark:text-slate-100">
                  Pre-Order Tray
                </h3>
              </div>
              {cart.items.length > 0 && (
                <button
                  onClick={clearCart}
                  className="text-xs text-slate-400 hover:text-rose-600 transition-colors flex items-center space-x-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear</span>
                </button>
              )}
            </div>

            {/* Cart Items List */}
            {cart.items.length > 0 ? (
              <div className="py-4 space-y-3 max-h-60 overflow-y-auto pr-1">
                {cart.items.map(cartItem => (
                  <div key={cartItem.id} className="flex items-center justify-between text-xs">
                    <div className="flex-1 pr-2">
                      <span className="font-semibold text-slate-700 dark:text-slate-200 block">
                        {cartItem.name}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        ₹{cartItem.price.toFixed(2)} each
                      </span>
                    </div>

                    {/* Stepper */}
                    <div className="flex items-center space-x-1.5 shrink-0">
                      <button
                        onClick={() => updateCartQuantity(cartItem.id, -1)}
                        className="w-5 h-5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 flex items-center justify-center hover:bg-slate-200 cursor-pointer"
                      >
                        -
                      </button>
                      <span className="font-mono font-bold text-slate-800 dark:text-slate-200 w-4 text-center">
                        {cartItem.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQuantity(cartItem.id, 1)}
                        className="w-5 h-5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 flex items-center justify-center hover:bg-slate-200 cursor-pointer"
                      >
                        +
                      </button>
                    </div>

                    <span className="font-mono font-bold text-slate-800 dark:text-slate-200 ml-3">
                      ₹{(cartItem.price * cartItem.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-8 text-center text-xs text-slate-400 space-y-2">
                <ShoppingBag className="w-8 h-8 mx-auto text-slate-300 dark:text-slate-700" />
                <p>Your pre-order tray is empty.</p>
                <p className="text-[11px]">Add dishes from the counter menu to pre-order.</p>
              </div>
            )}

            {/* Checkout Area */}
            {cart.items.length > 0 && (
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-4">
                
                {/* Simple Estimated Waiting Time Pill (No Calculator) */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                  <span className="flex items-center space-x-1.5">
                    <Clock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Estimated Waiting Time:</span>
                  </span>
                  <span className="font-bold text-sm">~{estimatedWaitMinutes} mins</span>
                </div>

                {/* Special Instructions Notes */}
                <div>
                  <label className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">
                    Kitchen Prep Notes (Optional)
                  </label>
                  <input
                    type="text"
                    value={cart.notes}
                    onChange={(e) => setCartNotes(e.target.value)}
                    placeholder="e.g. Less spicy, extra sauce"
                    className="w-full px-3 py-1.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                {/* Student Verification info */}
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div>
                    <label className="block text-slate-400 mb-0.5">Name</label>
                    <input
                      type="text"
                      value={studentNameInput}
                      onChange={(e) => setStudentNameInput(e.target.value)}
                      className="w-full px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-0.5">Campus ID</label>
                    <input
                      type="text"
                      value={studentIdInput}
                      onChange={(e) => setStudentIdInput(e.target.value)}
                      className="w-full px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100"
                    />
                  </div>
                </div>

                {/* Payment Method Selector */}
                <div className="space-y-1.5 pt-1">
                  <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    Payment Method
                  </label>
                  <div className="grid grid-cols-3 gap-1 text-[11px]">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('Campus Meal Card')}
                      className={`p-1.5 rounded-lg border text-center transition-all cursor-pointer ${
                        paymentMethod === 'Campus Meal Card'
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-400 text-emerald-700 dark:text-emerald-300 font-bold'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      💳 Campus Card
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('Apple Pay')}
                      className={`p-1.5 rounded-lg border text-center transition-all cursor-pointer ${
                        paymentMethod === 'Apple Pay'
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-400 text-emerald-700 dark:text-emerald-300 font-bold'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      📱 Apple Pay
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('Counter Cash')}
                      className={`p-1.5 rounded-lg border text-center transition-all cursor-pointer ${
                        paymentMethod === 'Counter Cash'
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-400 text-emerald-700 dark:text-emerald-300 font-bold'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      💵 Pay on Pickup
                    </button>
                  </div>
                </div>

                {/* Totals Breakdown */}
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1 text-xs">
                  <div className="flex justify-between text-slate-500 dark:text-slate-400">
                    <span>Subtotal ({cartTotals.totalCount} items)</span>
                    <span className="font-mono">₹{cartTotals.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-slate-800 dark:text-slate-100 pt-1 border-t border-slate-100 dark:border-slate-800">
                    <span>Total</span>
                    <span className="font-mono text-emerald-600 dark:text-emerald-400">
                      ₹{cartTotals.subtotal.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* "Place Pre-Order" Button -> Generates 4-digit token */}
                <button
                  onClick={handlePlaceOrder}
                  className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center space-x-2 shadow-md hover:shadow-lg transition-all cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Place Pre-Order & Get Pickup Token</span>
                </button>

                <p className="text-[11px] text-center text-slate-400 leading-tight">
                  ⚡ Generates a 4-digit pickup token. Pick up hot when your number is called.
                </p>

              </div>
            )}

          </div>

        </div>

      </div>

      {/* Mobile Sticky Floating Cart Bar: Easy thumb access on phones */}
      {cart.items.length > 0 && cart.stallId === stall.id && (
        <div className="lg:hidden fixed bottom-4 left-3 right-3 z-30 animate-in slide-in-from-bottom-4 duration-200">
          <div className="bg-emerald-600 text-white p-3.5 rounded-2xl shadow-2xl flex items-center justify-between border border-emerald-500">
            <div>
              <div className="text-[11px] font-semibold text-emerald-100">
                {cartTotals.totalCount} {cartTotals.totalCount === 1 ? 'item' : 'items'} in Tray
              </div>
              <div className="text-base font-extrabold font-mono">
                ₹{cartTotals.subtotal.toFixed(2)}
              </div>
            </div>
            <button
              onClick={() => {
                const el = document.getElementById('preorder-tray-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-4 py-2 bg-white text-emerald-800 font-bold text-xs rounded-xl shadow-md flex items-center space-x-1.5 cursor-pointer active:scale-95 transition-transform"
            >
              <span>View Tray</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
}