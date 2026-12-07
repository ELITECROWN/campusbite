import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { INITIAL_STALLS, INITIAL_ORDERS } from '../data/mockData';
import { 
  STORAGE_KEYS, 
  SESSION_KEYS, 
  getStoredData, 
  setStoredData, 
  getSessionData, 
  setSessionData, 
  subscribeToSync 
} from '../utils/syncManager';
import { playOrderPlacedSound, playKitchenChime, playOrderReadySound } from '../utils/audio';

const AppContext = createContext();

export const AVATAR_OPTIONS = [
  { id: 'grad', emoji: '🎓', label: 'Scholar' },
  { id: 'coffee', emoji: '☕', label: 'Coffee Buff' },
  { id: 'pizza', emoji: '🍕', label: 'Foodie' },
  { id: 'speed', emoji: '⚡', label: 'Speedster' },
  { id: 'fox', emoji: '🦊', label: 'Clever Fox' },
  { id: 'cat', emoji: '🐱', label: 'Campus Cat' },
  { id: 'rocket', emoji: '🚀', label: 'Rocket Mind' },
  { id: 'music', emoji: '🎧', label: 'Lo-Fi Beats' },
  { id: 'plant', emoji: '🌿', label: 'Eco Mind' },
  { id: 'athlete', emoji: '🏀', label: 'Athlete' },
  { id: 'code', emoji: '💻', label: 'Code Ninja' },
  { id: 'art', emoji: '🎨', label: 'Artist' }
];

export const ACCENT_THEMES = [
  { id: 'emerald', name: 'Emerald Mint', color: '#10B981', ring: 'ring-emerald-500', bg: 'bg-emerald-500', activeBorder: 'border-emerald-500', softBg: 'bg-emerald-50 dark:bg-emerald-950/40' },
  { id: 'blue', name: 'Ocean Blue', color: '#3B82F6', ring: 'ring-blue-500', bg: 'bg-blue-500', activeBorder: 'border-blue-500', softBg: 'bg-blue-50 dark:bg-blue-950/40' },
  { id: 'purple', name: 'Royal Violet', color: '#8B5CF6', ring: 'ring-purple-500', bg: 'bg-purple-500', activeBorder: 'border-purple-500', softBg: 'bg-purple-50 dark:bg-purple-950/40' },
  { id: 'amber', name: 'Sunset Orange', color: '#F59E0B', ring: 'ring-amber-500', bg: 'bg-amber-500', activeBorder: 'border-amber-500', softBg: 'bg-amber-50 dark:bg-amber-950/40' },
  { id: 'rose', name: 'Berry Rose', color: '#F43F5E', ring: 'ring-rose-500', bg: 'bg-rose-500', activeBorder: 'border-rose-500', softBg: 'bg-rose-50 dark:bg-rose-950/40' }
];

export function AppProvider({ children }) {
  // 1. Theme State (Default Light Mode as requested)
  const [theme, setTheme] = useState(() => {
    return getStoredData(STORAGE_KEYS.THEME, 'light');
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    setStoredData(STORAGE_KEYS.THEME, theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  // 2. Navigation State (supports both clean pathname links and hash routing)
  const getInitialRoute = () => {
    if (typeof window === 'undefined') return '/';
    const path = window.location.pathname;
    if (path && path !== '/') return path;
    const hash = window.location.hash.replace('#', '');
    if (hash && hash !== '/') return hash;
    return '/';
  };

  const [currentRoute, setCurrentRoute] = useState(getInitialRoute);

  useEffect(() => {
    const handleLocationChange = () => {
      const path = window.location.pathname;
      const hash = window.location.hash.replace('#', '');
      const target = (path && path !== '/') ? path : (hash || '/');
      setCurrentRoute(target);
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  const navigate = (path) => {
    try {
      window.history.pushState({}, '', path);
    } catch {
      window.location.hash = path;
    }
    setCurrentRoute(path);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  // 3. Current User Role & Session (Scoped to THIS tab using sessionStorage)
  // This allows one tab to be logged in as Student (Alex Rivera) and another tab as Vendor (Butty's) independently!
  const [currentUser, setCurrentUser] = useState(() => {
    // 1. Check if this specific tab already has a saved session in sessionStorage
    const sessionUser = getSessionData(SESSION_KEYS.CURRENT_USER, null);
    if (sessionUser && typeof sessionUser.isSignedIn === 'boolean') {
      return sessionUser;
    }

    // 2. Default initial state for fresh tabs: Signed Out Guest
    return {
      isSignedIn: false,
      role: 'guest',
      name: 'Guest',
      studentId: '',
      email: '',
      avatar: '🎓',
      accentColor: 'emerald',
      dietaryPreference: 'All Diets',
      notificationsEnabled: true
    };
  });

  useEffect(() => {
    if (currentUser?.accentColor) {
      document.documentElement.setAttribute('data-accent', currentUser.accentColor);
    } else {
      document.documentElement.setAttribute('data-accent', 'emerald');
    }
  }, [currentUser?.accentColor]);

  const switchUser = (newUser) => {
    const userToSave = { ...newUser, isSignedIn: newUser.isSignedIn ?? true };
    setCurrentUser(userToSave);
    setSessionData(SESSION_KEYS.CURRENT_USER, userToSave);
  };

  const signOut = () => {
    const guestUser = {
      isSignedIn: false,
      role: 'guest',
      name: 'Guest',
      studentId: '',
      email: '',
      avatar: '🎓',
      accentColor: 'emerald',
      dietaryPreference: 'All Diets',
      notificationsEnabled: true
    };
    setCurrentUser(guestUser);
    setSessionData(SESSION_KEYS.CURRENT_USER, guestUser);
    navigate('/');
  };

  const updateStudentProfile = (updates) => {
    setCurrentUser(prev => {
      const updated = { ...prev, ...updates };
      setSessionData(SESSION_KEYS.CURRENT_USER, updated);
      return updated;
    });
  };

  // 4. Stalls & Orders State
  // Clear any legacy cross-tab user in localStorage once so tabs stay strictly independent
  useEffect(() => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.removeItem('campusbite_user_v1');
      }
    } catch {}
  }, []);

  const [stalls] = useState(INITIAL_STALLS);
  const [orders, setOrders] = useState(() => {
    return getStoredData(STORAGE_KEYS.ORDERS, INITIAL_ORDERS);
  });

  // Track modals: order tracker, explore, menu drawer, sign-in, orders/payments/history
  const [trackedOrderId, setTrackedOrderId] = useState(null);
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);
  const [isExploreOpen, setIsExploreOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [isOrdersModalOpen, setIsOrdersModalOpen] = useState(false);
  const [ordersModalTab, setOrdersModalTab] = useState('active'); // 'active' | 'payments' | 'history'
  const [campusWalletBalance, setCampusWalletBalance] = useState(500.00);

  // 5. Cross-tab live sync listener
  useEffect(() => {
    const unsubscribe = subscribeToSync(({ key, newValue, isCrossTab }) => {
      if (key === STORAGE_KEYS.ORDERS && newValue) {
        setOrders(newValue);
        if (isCrossTab) {
          // Play notification if an order status changed to ready or new
          console.log('Synchronized orders across tab update:', newValue.length);
        }
      }
      if (key === STORAGE_KEYS.THEME && newValue) {
        setTheme(newValue);
      }
      // Note: User login sessions are intentionally NOT synced across tabs so Student and Vendor tabs operate independently!
    });

    return () => unsubscribe();
  }, []);

  // Sync orders to localStorage whenever local updates happen
  const updateOrdersState = (newOrders) => {
    setOrders(newOrders);
    setStoredData(STORAGE_KEYS.ORDERS, newOrders);
  };

  // 6. Dynamic Queue Metrics per Stall
  const stallMetrics = useMemo(() => {
    const metricsMap = {};

    stalls.forEach(stall => {
      const activeOrders = orders.filter(
        ord => ord.stallId === stall.id && (ord.status === 'new' || ord.status === 'preparing')
      );

      // Algorithmic wait calculation: sum of remaining item prep times
      const activeQueuePrepSum = activeOrders.reduce((sum, ord) => {
        return sum + (ord.confirmedWaitMinutes || ord.algorithmicPrepTime || 6);
      }, 0);

      // Average base queue wait time (at least 3 mins per order or default base wait)
      const calculatedWaitTime = activeOrders.length > 0 
        ? Math.max(stall.baseWait, Math.round(activeQueuePrepSum * 0.75))
        : 4;

      metricsMap[stall.id] = {
        activeOrdersCount: activeOrders.length,
        baseWaitMinutes: calculatedWaitTime,
        activeOrders: activeOrders
      };
    });

    return metricsMap;
  }, [stalls, orders]);

  // 7. Cart State (Stall specific)
  const [cart, setCart] = useState({
    stallId: null,
    items: [],
    notes: ''
  });

  const addToCart = (stallId, item) => {
    setCart(prev => {
      // If switching stall, confirm or start fresh
      if (prev.stallId && prev.stallId !== stallId && prev.items.length > 0) {
        const switchStall = window.confirm(
          "Your cart contains items from another food court stall. Would you like to clear your cart and start an order from this stall?"
        );
        if (!switchStall) return prev;
        return {
          stallId,
          items: [{ ...item, quantity: 1 }],
          notes: ''
        };
      }

      const existingIndex = prev.items.findIndex(i => i.id === item.id);
      let updatedItems = [];
      if (existingIndex > -1) {
        updatedItems = prev.items.map((i, idx) => 
          idx === existingIndex ? { ...i, quantity: i.quantity + 1 } : i
        );
      } else {
        updatedItems = [...prev.items, { ...item, quantity: 1 }];
      }

      return {
        stallId,
        items: updatedItems,
        notes: prev.notes
      };
    });
  };

  const updateCartQuantity = (itemId, delta) => {
    setCart(prev => {
      const updatedItems = prev.items
        .map(i => {
          if (i.id === itemId) {
            const newQty = i.quantity + delta;
            return newQty > 0 ? { ...i, quantity: newQty } : null;
          }
          return i;
        })
        .filter(Boolean);

      return {
        ...prev,
        stallId: updatedItems.length === 0 ? null : prev.stallId,
        items: updatedItems
      };
    });
  };

  const clearCart = () => {
    setCart({
      stallId: null,
      items: [],
      notes: ''
    });
  };

  const setCartNotes = (notes) => {
    setCart(prev => ({ ...prev, notes }));
  };

  // Cart summary calculations
  const cartTotals = useMemo(() => {
    const totalCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    
    // Algorithmic prep time: longest prep item + 1 min for each additional item (realistic parallel kitchen prep)
    const maxItemPrep = cart.items.reduce((max, item) => Math.max(max, item.prepTime || 4), 0);
    const additionalPrep = Math.max(0, totalCount - 1) * 1.5;
    const estimatedPrepMinutes = totalCount > 0 ? Math.ceil(maxItemPrep + additionalPrep) : 0;

    return {
      totalCount,
      subtotal,
      estimatedPrepMinutes
    };
  }, [cart]);

  // 8. Order Placement & Lifecycle Actions
  const placePreOrder = (customStudentName, customStudentId, paymentMethod = 'Campus Meal Card') => {
    if (!cart.stallId || cart.items.length === 0) return null;

    const stall = stalls.find(s => s.id === cart.stallId);
    const stallInfo = stallMetrics[cart.stallId] || { baseWaitMinutes: 10 };

    // Generate unique 3-4 digit pickup token (e.g. 408, 512)
    const randomSuffix = Math.floor(100 + Math.random() * 900);
    const token = `${randomSuffix}`;
    const orderId = `ord-${Date.now()}-${token}`;
    const transactionId = `TXN-${Math.floor(1000 + Math.random() * 9000)}-${paymentMethod.includes('Campus') ? 'CAMPUS' : 'DIGITAL'}`;

    const newOrder = {
      id: orderId,
      token,
      stallId: cart.stallId,
      stallName: stall ? stall.name : 'Campus Food Stall',
      counterNumber: stall ? stall.counterNumber : 'Counter 1',
      studentName: customStudentName || currentUser.name || 'Campus Student',
      studentId: customStudentId || currentUser.studentId || 'CS-2024-88',
      status: 'new',
      items: [...cart.items],
      totalAmount: cartTotals.subtotal,
      paymentStatus: 'paid',
      paymentMethod: paymentMethod,
      transactionId: transactionId,
      algorithmicPrepTime: cartTotals.estimatedPrepMinutes,
      currentQueueWaitAtPlacement: stallInfo.baseWaitMinutes,
      totalEstimatedWaitMinutes: stallInfo.baseWaitMinutes + cartTotals.estimatedPrepMinutes,
      confirmedWaitMinutes: null,
      createdAt: Date.now(),
      confirmedAt: null,
      readyAt: null,
      completedAt: null,
      notes: cart.notes || ''
    };

    const updated = [newOrder, ...orders];
    updateOrdersState(updated);
    
    // Deduct from campus wallet balance if using meal card
    if (paymentMethod.includes('Campus')) {
      setCampusWalletBalance(prev => Math.max(0, +(prev - cartTotals.subtotal).toFixed(2)));
    }

    clearCart();

    // Play pleasant order placed chime
    playOrderPlacedSound();

    // Open tracker modal for this order
    setTrackedOrderId(orderId);
    setIsTrackerOpen(true);

    return newOrder;
  };

  const reorderPastOrder = (pastOrder) => {
    if (!pastOrder || !pastOrder.items) return;
    setCart({
      stallId: pastOrder.stallId,
      items: pastOrder.items.map(it => ({ ...it })),
      notes: pastOrder.notes || ''
    });
    setIsOrdersModalOpen(false);
    navigate(`/student/${pastOrder.stallId}`);
  };

  // Vendor Actions
  const vendorAcceptOrder = (orderId, confirmedWaitMinutes) => {
    const updated = orders.map(ord => {
      if (ord.id === orderId) {
        return {
          ...ord,
          status: 'preparing',
          confirmedWaitMinutes: Number(confirmedWaitMinutes),
          confirmedAt: Date.now()
        };
      }
      return ord;
    });

    updateOrdersState(updated);
    playKitchenChime();
  };

  const vendorMarkReady = (orderId) => {
    const updated = orders.map(ord => {
      if (ord.id === orderId) {
        return {
          ...ord,
          status: 'ready',
          readyAt: Date.now()
        };
      }
      return ord;
    });

    updateOrdersState(updated);
    playOrderReadySound();
  };

  const vendorCompleteOrder = (orderId) => {
    const updated = orders.map(ord => {
      if (ord.id === orderId) {
        return {
          ...ord,
          status: 'completed',
          completedAt: Date.now()
        };
      }
      return ord;
    });

    updateOrdersState(updated);
  };

  // Reset Demo Data
  const resetDemoData = () => {
    const confirmReset = window.confirm("Reset all stalls, queue metrics, and order board back to initial demo state?");
    if (!confirmReset) return;

    setOrders(INITIAL_ORDERS);
    setStoredData(STORAGE_KEYS.ORDERS, INITIAL_ORDERS);
    clearCart();
    setTrackedOrderId(null);
    setIsTrackerOpen(false);
  };

  // Active student orders (for the floating tracker badge)
  const activeStudentOrders = useMemo(() => {
    if (!currentUser?.isSignedIn || currentUser.role !== 'student') {
      return [];
    }
    return orders.filter(
      ord => ord.status !== 'completed' && (ord.studentId === currentUser.studentId || ord.studentName === currentUser.name)
    );
  }, [orders, currentUser]);

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        currentRoute,
        navigate,
        currentUser,
        switchUser,
        signOut,
        updateStudentProfile,
        AVATAR_OPTIONS,
        ACCENT_THEMES,
        stalls,
        orders,
        stallMetrics,
        cart,
        cartTotals,
        addToCart,
        updateCartQuantity,
        clearCart,
        setCartNotes,
        placePreOrder,
        vendorAcceptOrder,
        vendorMarkReady,
        vendorCompleteOrder,
        resetDemoData,
        trackedOrderId,
        setTrackedOrderId,
        isTrackerOpen,
        setIsTrackerOpen,
        isExploreOpen,
        setIsExploreOpen,
        isMenuOpen,
        setIsMenuOpen,
        isSignInOpen,
        setIsSignInOpen,
        isOrdersModalOpen,
        setIsOrdersModalOpen,
        ordersModalTab,
        setOrdersModalTab,
        campusWalletBalance,
        setCampusWalletBalance,
        reorderPastOrder,
        activeStudentOrders
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
