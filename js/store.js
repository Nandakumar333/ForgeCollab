// ============================================================
// ForgeCollab State Management (store.js)
// localStorage-backed reactive state management
// ============================================================

const ForgeStore = (() => {
  const STORAGE_KEY = 'forgecollab_state';
  const listeners = new Map();
  let state = {};

  // ── Default State Schema ──
  const defaultState = {
    auth: {
      isAuthenticated: false,
      currentUser: null,
      currentRole: 'product-manager',
      token: null
    },
    tenant: {
      id: 'tenant-1',
      name: 'Forge Digital',
      logo: null,
      timezone: 'UTC+5:30',
      repoProvider: 'github',
      plan: 'professional'
    },
    currentProject: 'project-1',
    projects: {},
    users: {},
    features: {},
    requirements: {},
    estimations: {},
    contracts: {},
    specs: {},
    tasks: {},
    threads: {},
    messages: {},
    chatChannels: {},
    chatMessages: {},
    notifications: [],
    auditLog: [],
    ragDocuments: {},
    settings: {
      theme: 'dark',
      sidebarCollapsed: false,
      notificationPreferences: {
        email: 'daily',
        inApp: true
      }
    }
  };

  // ── Initialize ──
  function init(mockData) {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        state = JSON.parse(saved);
        // Merge any new default keys
        state = deepMerge(defaultState, state);
      } catch (e) {
        console.warn('Failed to parse saved state, initializing fresh');
        state = { ...defaultState };
      }
    } else {
      state = { ...defaultState };
    }

    // Load mock data if no projects exist
    if (mockData && Object.keys(state.projects).length === 0) {
      state = deepMerge(state, mockData);
    }

    persist();
    return state;
  }

  // ── Deep Merge Utility ──
  function deepMerge(target, source) {
    const result = { ...target };
    for (const key of Object.keys(source)) {
      if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
        result[key] = deepMerge(result[key] || {}, source[key]);
      } else {
        result[key] = source[key];
      }
    }
    return result;
  }

  // ── Get State ──
  function get(path) {
    if (!path) return state;
    return path.split('.').reduce((obj, key) => obj?.[key], state);
  }

  // ── Set State ──
  function set(path, value) {
    const keys = path.split('.');
    const lastKey = keys.pop();
    let obj = state;
    for (const key of keys) {
      if (!obj[key] || typeof obj[key] !== 'object') {
        obj[key] = {};
      }
      obj = obj[key];
    }
    const oldValue = obj[lastKey];
    obj[lastKey] = value;
    persist();
    notify(path, value, oldValue);
  }

  // ── Update (partial merge) ──
  function update(path, updates) {
    const current = get(path);
    if (current && typeof current === 'object') {
      set(path, { ...current, ...updates });
    } else {
      set(path, updates);
    }
  }

  // ── Push to Array ──
  function push(path, item) {
    const arr = get(path);
    if (Array.isArray(arr)) {
      arr.unshift(item); // Add to beginning
      persist();
      notify(path, arr);
    }
  }

  // ── Delete key ──
  function remove(path) {
    const keys = path.split('.');
    const lastKey = keys.pop();
    const parent = keys.length > 0 ? get(keys.join('.')) : state;
    if (parent) {
      delete parent[lastKey];
      persist();
      notify(path, undefined);
    }
  }

  // ── Persist to localStorage ──
  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Failed to persist state:', e);
    }
  }

  // ── Subscribe to changes ──
  function subscribe(path, callback) {
    if (!listeners.has(path)) {
      listeners.set(path, new Set());
    }
    listeners.get(path).add(callback);
    return () => listeners.get(path)?.delete(callback);
  }

  // ── Notify listeners ──
  function notify(changedPath, newValue, oldValue) {
    for (const [path, cbs] of listeners) {
      if (changedPath.startsWith(path) || path.startsWith(changedPath)) {
        for (const cb of cbs) {
          try { cb(newValue, oldValue, changedPath); } catch (e) { console.error('Listener error:', e); }
        }
      }
    }
  }

  // ── Reset ──
  function reset() {
    localStorage.removeItem(STORAGE_KEY);
    state = { ...defaultState };
    persist();
    for (const [, cbs] of listeners) {
      for (const cb of cbs) { try { cb(); } catch (e) {} }
    }
  }

  // ── Audit Log Helper ──
  function addAuditEntry(action, entity, entityId, payload = {}) {
    const entry = {
      id: 'audit-' + Date.now(),
      tenantId: state.tenant?.id || 'tenant-1',
      actorId: state.auth?.currentUser?.id || 'system',
      actorName: state.auth?.currentUser?.name || 'System',
      actorRole: state.auth?.currentRole || 'system',
      action,
      entity,
      entityId,
      payload,
      timestamp: new Date().toISOString()
    };
    push('auditLog', entry);
    return entry;
  }

  // ── Notification Helper ──
  function addNotification(type, title, message, projectId, extra = {}) {
    const notification = {
      id: 'notif-' + Date.now() + Math.random().toString(36).substr(2, 4),
      userId: state.auth?.currentUser?.id || null,
      projectId: projectId || state.currentProject,
      type,
      title,
      message,
      read: false,
      createdAt: new Date().toISOString(),
      ...extra
    };
    push('notifications', notification);
    return notification;
  }

  // ── Generate ID ──
  function generateId(prefix = 'id') {
    return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`;
  }

  return {
    init,
    get,
    set,
    update,
    push,
    remove,
    subscribe,
    reset,
    addAuditEntry,
    addNotification,
    generateId,
    persist
  };
})();
