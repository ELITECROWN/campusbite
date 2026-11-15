import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  ShoppingBag, 
  RotateCcw, 
  ExternalLink,
  Receipt,
  Compass
} from 'lucide-react';

export function OrdersPage() {
  const { 
    orders, 
    currentUser, 
    setTrackedOrderId, 
    setIsTrackerOpen,
    reorderPastOrder,
    navigate
  } = useApp();

  const [selectedReceiptOrder, setSelectedReceiptOrder] = useState(null);

  // Filter orders for current student
  const studentOrders = orders.filter(
    o => o.studentId === currentUser.studentId || o.studentName === currentUser.name
  );

  const activeOrders = studentOrders.filter(o => o.status !== 'completed');
  const pastOrders = studentOrders.filter(o => o.status === 'completed');

  const handleTrackOrder = (orderId) => {
    setTrackedOrderId(orderId);
    setIsTrackerOpen(true);
  };

  return (
    <div className="max-w-3xl mx-auto w-full px-3.5 sm:px-6 lg:px-8 py-5 sm:py-12 space-y-6 sm:space-y-8 animate-in fade-in duration-200">
      
      {/* Top Header: write only Order nothing else */}
      <div className="flex items-center justify-between pb-4 sm:pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-700 flex items-center justify-center text-emerald-700 dark:text-emerald-400 shadow-xs">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">
            Order
          </h1>
        </div>
      </div>

      {/* SECTION 1: Current Order (Live with Popping Dot) */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2.5">
          <span className="relative flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
          </span>
          <h2 className="text-base font-bold text-slate-800 dark:text-slate-100 tracking-tight">
            Current Order
          </h2>
          {activeOrders.length > 0 && (
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
              Live
            </span>
          )}
        </div>

        {activeOrders.length > 0 ? (
          <div className="space-y-4">
            {activeOrders.map(order => {
              const isReady = order.status === 'ready';
              const isPrep = order.status === 'preparing';

              return (
                <div
                  key={order.id}
                  className={`p-4 sm:p-6 rounded-2xl sm:rounded-3xl border transition-all space-y-4 shadow-sm ${
                    isReady
                      ? 'bg-gradient-to-b from-emerald-50 to-emerald-100/60 dark:from-emerald-950/40 dark:to-emerald-900/40 border-emerald-400 dark:border-emerald-600 shadow-md animate-pulse-ready'
                      : isPrep
                      ? 'bg-amber-50/40 dark:bg-amber-950/20 border-amber-300 dark:border-amber-900/60'
                      : 'bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {/* Token & Live Status Pill */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center space-x-2.5">
                        <span className={`font-mono text-3xl sm:text-4xl font-extrabold ${
                          isReady ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-800 dark:text-slate-100'
                        }`}>
                          #{order.token}
                        </span>
                      </div>
                      <span className="text-sm font-bold text-slate-700 dark:text-slate-200 block mt-1">
                        {order.stallName}
                      </span>
                    </div>

                    <div>
                      {isReady && (
                        <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-600 text-white animate-bounce inline-block shadow-sm">
                          🔔 READY FOR PICKUP
                        </span>
                      )}
                      {isPrep && (
                        <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border border-amber-300">
                          🍳 Cooking in Kitchen
                        </span>
                      )}
                      {order.status === 'new' && (
                        <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200">
                          ⏳ In Line
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Items */}
                  <div className="bg-white/90 dark:bg-slate-900/90 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-2 text-sm">
                    {order.items.map((it, idx) => (
                      <div key={idx} className="flex justify-between items-center text-slate-700 dark:text-slate-300">
                        <span><strong>{it.quantity}x</strong> {it.name}</span>
                        <span className="text-slate-400 font-mono">₹{(it.price * it.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  {/* Pricing, ETA & Track Action */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-slate-200 dark:border-slate-700">
                    <div className="flex items-center space-x-4 text-xs w-full sm:w-auto justify-between sm:justify-start">
                      <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                        Total: ₹{(order.totalAmount || 8).toFixed(2)}
                      </span>
                      <span className="text-slate-500 font-mono">
                        ETA: {order.confirmedWaitMinutes ? `${order.confirmedWaitMinutes} mins` : `~${order.algorithmicPrepTime} mins`}
                      </span>
                    </div>

                    <button
                      onClick={() => handleTrackOrder(order.id)}
                      className={`w-full sm:w-auto px-5 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center space-x-2 transition-all shadow-xs cursor-pointer ${
                        isReady
                          ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                          : 'bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900 hover:bg-slate-700'
                      }`}
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>{isReady ? 'Show Pickup Screen' : 'Open Live Tracker'}</span>
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-12 px-4 text-center border border-dashed border-slate-200 dark:border-slate-800 rounded-3xl space-y-3 bg-slate-50/50 dark:bg-slate-800/30">
            <p className="font-semibold text-slate-600 dark:text-slate-300 text-sm">No live orders in progress.</p>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">Browse food court stalls, calculate prep times, and pre-order meals for fast counter pickup.</p>
            <button
              onClick={() => navigate('/student')}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors shadow-xs cursor-pointer inline-flex items-center space-x-2"
            >
              <Compass className="w-4 h-4" />
              <span>Browse Stalls</span>
            </button>
          </div>
        )}
      </div>

      {/* SECTION 2: Previous Orders (Visible Directly Below) */}
      <div className="pt-8 border-t border-slate-200 dark:border-slate-800 space-y-4">
        <div>
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 tracking-tight">
            Previous Orders
          </h2>
        </div>

        {pastOrders.length > 0 ? (
          <div className="space-y-4">
            {pastOrders.map(order => (
              <div
                key={order.id}
                className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60 space-y-3.5 shadow-xs"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-mono font-bold text-base text-slate-800 dark:text-slate-100">
                        Token #{order.token}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                        Picked Up
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mt-1">
                      {order.stallName}
                    </span>
                  </div>

                  <div className="text-right font-mono">
                    <span className="font-extrabold text-sm text-slate-800 dark:text-slate-100 block">
                      ₹{(order.totalAmount || 8).toFixed(2)}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                {/* Items */}
                <div className="bg-slate-50 dark:bg-slate-900/60 p-3 rounded-xl border border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 space-y-1">
                  {order.items.map((it, idx) => (
                    <div key={idx} className="flex justify-between">
                      <span><strong>{it.quantity}x</strong> {it.name}</span>
                      <span className="font-mono text-slate-400">₹{(it.price * it.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center justify-end space-x-2 pt-1 border-t border-slate-100 dark:border-slate-800 text-xs">
                  <button
                    onClick={() => setSelectedReceiptOrder(order)}
                    className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-emerald-300 font-semibold flex items-center space-x-1 cursor-pointer"
                  >
                    <Receipt className="w-3.5 h-3.5" />
                    <span>Receipt</span>
                  </button>

                  <button
                    onClick={() => reorderPastOrder(order)}
                    className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center space-x-1.5 shadow-xs transition-all cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Re-Order</span>
                  </button>
                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="py-8 text-center text-xs text-slate-400 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
            No previous orders found.
          </div>
        )}
      </div>

      {/* Itemized Receipt Popover */}
      {selectedReceiptOrder && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs">
          <div className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-2xl space-y-4 font-mono text-xs text-slate-700 dark:text-slate-300 animate-in zoom-in-95">
            
            <div className="text-center pb-3 border-b border-dashed border-slate-300 dark:border-slate-700 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 block">
                Campus Food Court
              </span>
              <h4 className="font-extrabold text-base text-slate-800 dark:text-slate-100">
                {selectedReceiptOrder.stallName}
              </h4>
              <p className="text-[11px] text-slate-400">
                Pickup Token #{selectedReceiptOrder.token}
              </p>
            </div>

            <div className="space-y-1 text-[11px]">
              <div className="flex justify-between">
                <span className="text-slate-400">Ref:</span>
                <span className="font-bold">{selectedReceiptOrder.transactionId || 'TXN-9021'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Date:</span>
                <span>{new Date(selectedReceiptOrder.createdAt).toLocaleDateString()}</span>
              </div>
            </div>

            {/* Items Breakdown */}
            <div className="py-2 border-y border-dashed border-slate-300 dark:border-slate-700 space-y-1.5">
              {selectedReceiptOrder.items.map((it, idx) => (
                <div key={idx} className="flex justify-between">
                  <span>{it.quantity}x {it.name}</span>
                  <span>₹{(it.price * it.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between font-bold text-sm text-slate-900 dark:text-slate-100 pt-1">
              <span>Total Paid:</span>
              <span className="text-emerald-600">₹{(selectedReceiptOrder.totalAmount || 8).toFixed(2)}</span>
            </div>

            <button
              onClick={() => setSelectedReceiptOrder(null)}
              className="w-full py-2.5 rounded-xl bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900 font-bold text-xs hover:bg-slate-700 transition-colors cursor-pointer"
            >
              Close Receipt
            </button>

          </div>
        </div>
      )}

    </div>
  );
}
