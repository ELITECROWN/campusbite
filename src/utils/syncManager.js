// Real-time synchronization utility across browser tabs and local windows using localStorage & StorageEvent
// Orders and themes are synchronized across tabs.
// User logins and sessions are scoped per-tab via sessionStorage so Student and Vendor tabs can run independently!

export const STORAGE_KEYS = {
  ORDERS: 'campusbite_orders_v3',
  THEME: 'campusbite_theme_v1',
  LAST_PING: 'campusbite_sync_ping_v1'
};

export const SESSION_KEYS = {
  CURRENT_USER: 'campusbite_tab_user_v1'
};

const SYNC_EVENT_NAME = 'campusbite_local_sync';

export function getStoredData(key, fallbackValue) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return fallbackValue;
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : fallbackValue;
  } catch (e) {
    console.error(`Failed to read ${key} from localStorage:`, e);
    return fallbackValue;
  }
}

export function setStoredData(key, value) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(key, JSON.stringify(value));
    window.localStorage.setItem(STORAGE_KEYS.LAST_PING, Date.now().toString());
    
    // Dispatch custom event for immediate same-tab awareness
    window.dispatchEvent(new CustomEvent(SYNC_EVENT_NAME, {
      detail: { key, value, timestamp: Date.now() }
    }));
  } catch (e) {
    console.error(`Failed to write ${key} to localStorage:`, e);
  }
}

export function getSessionData(key, fallbackValue) {
  try {
    if (typeof window === 'undefined' || !window.sessionStorage) return fallbackValue;
    const item = window.sessionStorage.getItem(key);
    return item ? JSON.parse(item) : fallbackValue;
  } catch (e) {
    console.error(`Failed to read ${key} from sessionStorage:`, e);
    return fallbackValue;
  }
}

export function setSessionData(key, value) {
  try {
    if (typeof window === 'undefined' || !window.sessionStorage) return;
    window.sessionStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error(`Failed to write ${key} to sessionStorage:`, e);
  }
}

export function subscribeToSync(onSyncUpdate) {
  // Listen for storage events across OTHER tabs (orders and themes only)
  const handleStorage = (event) => {
    if (Object.values(STORAGE_KEYS).includes(event.key)) {
      onSyncUpdate({
        key: event.key,
        newValue: event.newValue ? JSON.parse(event.newValue) : null,
        isCrossTab: true
      });
    }
  };

  // Listen for custom event in CURRENT tab
  const handleLocalSync = (event) => {
    onSyncUpdate({
      key: event.detail.key,
      newValue: event.detail.value,
      isCrossTab: false
    });
  };

  window.addEventListener('storage', handleStorage);
  window.addEventListener(SYNC_EVENT_NAME, handleLocalSync);

  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener(SYNC_EVENT_NAME, handleLocalSync);
  };
}
