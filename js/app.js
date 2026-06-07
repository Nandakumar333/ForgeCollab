// ============================================================
// ForgeCollab App (app.js)
// Main application initialization & module orchestration
// ============================================================

const ForgeApp = (() => {
  // ── SVG Icons ──
  const icons = {
    dashboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
    forum: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
    requirements: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>',
    estimation: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
    contract: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/></svg>',
    specs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    progress: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
    teams: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    rag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>',
    audit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    notification: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    chevronDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
    chevronRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
    upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z"/><path d="M19 13l.75 2.25L22 16l-2.25.75L19 19l-.75-2.25L16 16l2.25-.75L19 13z"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    arrowLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
    paperclip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>',
    filter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
    git: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><path d="M18 9v1a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9"/><line x1="12" y1="12" x2="12" y2="15"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    alertTriangle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    hash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/></svg>',
    externalLink: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>'
  };

  function icon(name, cls = '') {
    return `<span class="icon ${cls}">${icons[name] || ''}</span>`;
  }

  // ── Role display names ──
  const roleNames = {
    'super-admin': 'Super Admin',
    'product-manager': 'Product Manager',
    'finance-approver': 'Finance Approver',
    'legal-manager': 'Legal Manager',
    'team-manager': 'Team Manager',
    'team-lead': 'Team Lead',
    'developer': 'Developer',
    'qa-engineer': 'QA Engineer',
    'devops': 'DevOps / Infra',
    'client-admin': 'Client Admin',
    'client-stakeholder': 'Client Stakeholder',
    'client-technical-lead': 'Client Technical Lead'
  };

  const roleDescriptions = {
    'super-admin': 'Full platform access',
    'product-manager': 'Project lifecycle control',
    'finance-approver': 'Budget & cost approval',
    'legal-manager': 'Contracts & legal',
    'team-manager': 'Team & feature scope',
    'team-lead': 'Specs & task management',
    'developer': 'Task execution & code',
    'qa-engineer': 'Quality & testing',
    'devops': 'Infrastructure & deploy',
    'client-admin': 'Client-side control',
    'client-stakeholder': 'Read-only view',
    'client-technical-lead': 'Tech review & feedback'
  };

  // ── Toast notifications ──
  function showToast(title, message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const iconMap = {
      success: icons.check,
      error: icons.close,
      warning: icons.alertTriangle,
      info: icons.notification
    };

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <span class="toast-icon">${iconMap[type]}</span>
      <div class="toast-content">
        <div class="toast-title">${title}</div>
        <div class="toast-message">${message}</div>
      </div>
      <button class="toast-close" onclick="this.parentElement.remove()">${icons.close}</button>
    `;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 5000);
  }

  // ── Modal management ──
  function showModal(title, contentHTML, options = {}) {
    const overlay = document.getElementById('modal-overlay');
    if (!overlay) return;

    const sizeClass = options.size === 'lg' ? 'modal-lg' : options.size === 'xl' ? 'modal-xl' : '';
    overlay.innerHTML = `
      <div class="modal ${sizeClass}">
        <div class="modal-header">
          <h3>${title}</h3>
          <button class="btn btn-icon btn-ghost" onclick="ForgeApp.closeModal()">${icons.close}</button>
        </div>
        <div class="modal-body">${contentHTML}</div>
        ${options.footer ? `<div class="modal-footer">${options.footer}</div>` : ''}
      </div>
    `;
    overlay.classList.add('show');
    overlay.onclick = (e) => { if (e.target === overlay) ForgeApp.closeModal(); };
  }

  function closeModal() {
    const overlay = document.getElementById('modal-overlay');
    if (overlay) overlay.classList.remove('show');
  }

  // ── Get user helper ──
  function getUser(userId) {
    return ForgeStore.get(`users.${userId}`) || { name: 'Unknown', avatarClass: 'a1' };
  }

  function getUserAvatar(userId, size = '') {
    const user = getUser(userId);
    const initials = user.name.split(' ').map(n => n[0]).join('').toUpperCase();
    return `<div class="avatar ${user.avatarClass || 'a1'} ${size}">${initials}</div>`;
  }

  // ── Format helpers ──
  function formatDate(dateStr) {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function formatTime(dateStr) {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  }

  function formatRelative(dateStr) {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    const now = new Date();
    const diff = now - d;
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    if (days < 7) return `${days}d ago`;
    return formatDate(dateStr);
  }

  function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount);
  }

  // ── Build sidebar navigation ──
  function buildSidebar() {
    const navSections = [
      {
        title: 'Overview',
        items: [
          { route: 'dashboard', label: 'Dashboard', icon: 'dashboard' }
        ]
      },
      {
        title: 'Communication',
        items: [
          { route: 'forum', label: 'Forum', icon: 'forum', badge: 2 },
          { route: 'chat', label: 'Chat', icon: 'chat', badge: 3 }
        ]
      },
      {
        title: 'Project',
        items: [
          { route: 'requirements', label: 'Requirements', icon: 'requirements' },
          { route: 'estimation', label: 'Estimation', icon: 'estimation' },
          { route: 'contract', label: 'Contract', icon: 'contract' }
        ]
      },
      {
        title: 'Development',
        items: [
          { route: 'specs', label: 'Specifications', icon: 'specs' },
          { route: 'progress', label: 'Progress', icon: 'progress' },
          { route: 'teams', label: 'Team', icon: 'teams' }
        ]
      },
      {
        title: 'Intelligence',
        items: [
          { route: 'rag', label: 'Knowledge Base', icon: 'rag' }
        ]
      },
      {
        title: 'Admin',
        items: [
          { route: 'settings', label: 'Settings', icon: 'settings' },
          { route: 'audit', label: 'Audit Log', icon: 'audit' }
        ]
      }
    ];

    const nav = document.getElementById('sidebar-nav');
    if (!nav) return;

    nav.innerHTML = navSections.map(section => {
      const visibleItems = section.items.filter(item => ForgeRouter.canAccess(item.route));
      if (visibleItems.length === 0) return '';
      return `
        <div class="nav-section">
          <div class="nav-section-title">${section.title}</div>
          ${visibleItems.map(item => `
            <button class="nav-item" data-route="${item.route}" onclick="ForgeRouter.navigate('${item.route}')">
              ${icon(item.icon)}
              <span class="nav-label">${item.label}</span>
              ${item.badge ? `<span class="nav-badge">${item.badge}</span>` : ''}
            </button>
          `).join('')}
        </div>
      `;
    }).join('');
  }

  // ── Build role switcher ──
  function buildRoleSwitcher() {
    const container = document.getElementById('role-switcher-panel');
    if (!container) return;

    const currentRole = ForgeStore.get('auth.currentRole');
    const serviceRoles = ['super-admin', 'product-manager', 'finance-approver', 'legal-manager', 'team-manager', 'team-lead', 'developer', 'qa-engineer', 'devops'];
    const clientRoles = ['client-admin', 'client-stakeholder', 'client-technical-lead'];

    container.innerHTML = `
      <div class="role-switcher-title">${icon('users')} Switch Role (Demo)</div>
      <div class="role-switcher-divider">Service Company</div>
      ${serviceRoles.map(role => `
        <button class="role-option ${role === currentRole ? 'selected' : ''}" onclick="ForgeApp.switchRole('${role}')">
          <span class="role-badge ${role}">${roleNames[role].substring(0, 2).toUpperCase()}</span>
          <div>
            <div class="role-name">${roleNames[role]}</div>
            <div class="role-desc">${roleDescriptions[role]}</div>
          </div>
        </button>
      `).join('')}
      <div class="role-switcher-divider">Client Side</div>
      ${clientRoles.map(role => `
        <button class="role-option ${role === currentRole ? 'selected' : ''}" onclick="ForgeApp.switchRole('${role}')">
          <span class="role-badge ${role}">${roleNames[role].substring(0, 2).toUpperCase()}</span>
          <div>
            <div class="role-name">${roleNames[role]}</div>
            <div class="role-desc">${roleDescriptions[role]}</div>
          </div>
        </button>
      `).join('')}
    `;
  }

  // ── Switch role ──
  function switchRole(role) {
    ForgeStore.set('auth.currentRole', role);
    // Update user context based on role
    const roleUserMap = {
      'super-admin': 'user-2', 'product-manager': 'user-1', 'finance-approver': 'user-10',
      'legal-manager': 'user-9', 'team-manager': 'user-3', 'team-lead': 'user-4',
      'developer': 'user-5', 'qa-engineer': 'user-7', 'devops': 'user-8',
      'client-admin': 'user-11', 'client-stakeholder': 'user-12', 'client-technical-lead': 'user-13'
    };
    const userId = roleUserMap[role];
    const user = ForgeStore.get(`users.${userId}`);
    if (user) {
      ForgeStore.set('auth.currentUser', { id: user.id, name: user.name, email: user.email });
    }

    showToast('Role Switched', `Now viewing as ${roleNames[role]}`, 'info');
    buildSidebar();
    buildRoleSwitcher();
    updateUserDisplay();

    // Re-navigate to current or dashboard
    const current = ForgeRouter.getCurrent();
    if (ForgeRouter.canAccess(current)) {
      ForgeRouter.navigate(current);
    } else {
      ForgeRouter.navigate('dashboard');
    }

    // Close panel
    document.getElementById('role-switcher-panel')?.classList.remove('show');
  }

  // ── Update user display ──
  function updateUserDisplay() {
    const user = ForgeStore.get('auth.currentUser');
    const role = ForgeStore.get('auth.currentRole');
    const nameEl = document.getElementById('sidebar-user-name');
    const roleEl = document.getElementById('sidebar-user-role');
    const avatarEl = document.getElementById('sidebar-user-avatar');
    if (nameEl) nameEl.textContent = user?.name || 'User';
    if (roleEl) roleEl.textContent = roleNames[role] || role;
    if (avatarEl && user) {
      const u = ForgeStore.get(`users.${user.id}`);
      const initials = user.name.split(' ').map(n => n[0]).join('');
      avatarEl.className = `avatar ${u?.avatarClass || 'a1'}`;
      avatarEl.textContent = initials;
    }
  }

  // ── Update notification count ──
  function updateNotificationCount() {
    const notifs = ForgeStore.get('notifications') || [];
    const unread = notifs.filter(n => !n.read).length;
    const badge = document.getElementById('notif-count');
    if (badge) {
      badge.textContent = unread;
      badge.style.display = unread > 0 ? 'flex' : 'none';
    }
  }

  // ── Toggle notification panel ──
  function toggleNotifications() {
    const panel = document.getElementById('notification-panel');
    if (!panel) return;
    const isOpen = panel.classList.contains('show');
    panel.classList.toggle('show');

    if (!isOpen) {
      const notifs = ForgeStore.get('notifications') || [];
      const body = panel.querySelector('.notification-panel-body');
      if (body) {
        body.innerHTML = notifs.length === 0
          ? '<div class="empty-state"><p>No notifications</p></div>'
          : notifs.map(n => `
            <div class="notification-item ${n.read ? '' : 'unread'}" onclick="ForgeApp.readNotification('${n.id}')">
              <div class="notification-icon" style="background: ${n.type === 'change-impact' ? 'var(--color-warning-subtle)' : 'var(--accent-primary-subtle)'}; color: ${n.type === 'change-impact' ? 'var(--color-warning)' : 'var(--accent-primary)'}">
                ${n.type === 'change-impact' ? icons.alertTriangle : n.type === 'spec-approved' ? icons.check : icons.notification}
              </div>
              <div class="notification-content">
                <div class="notification-title">${n.title}</div>
                <div class="notification-desc">${n.message}</div>
                <div class="notification-time">${formatRelative(n.createdAt)}</div>
              </div>
            </div>
          `).join('');
      }
    }
  }

  function readNotification(id) {
    const notifs = ForgeStore.get('notifications') || [];
    const idx = notifs.findIndex(n => n.id === id);
    if (idx >= 0) {
      notifs[idx].read = true;
      ForgeStore.set('notifications', notifs);
      updateNotificationCount();
    }
  }

  // ── Project selector ──
  function updateProjectSelector() {
    const currentProjectId = ForgeStore.get('currentProject');
    const project = ForgeStore.get(`projects.${currentProjectId}`);
    const nameEl = document.getElementById('project-name');
    const phaseEl = document.getElementById('project-phase');
    if (nameEl && project) nameEl.textContent = project.name;
    if (phaseEl && project) phaseEl.textContent = `Phase: ${project.phase.charAt(0).toUpperCase() + project.phase.slice(1)}`;
  }

  function showProjectSelector() {
    const projects = ForgeStore.get('projects') || {};
    const currentId = ForgeStore.get('currentProject');
    const html = Object.values(projects).map(p => `
      <div class="project-card ${p.id === currentId ? 'card-interactive' : 'card-interactive'}" 
           onclick="ForgeApp.selectProject('${p.id}')" style="margin-bottom: var(--space-3);">
        <div style="display:flex; align-items:center; gap:var(--space-3); margin-bottom:var(--space-2);">
          <span class="project-dot" style="background: ${p.status === 'active' ? 'var(--color-success)' : 'var(--text-muted)'}"></span>
          <h4 style="font-size:var(--text-md);">${p.name}</h4>
          ${p.id === currentId ? '<span class="badge badge-blue">Current</span>' : ''}
        </div>
        <p style="font-size:var(--text-sm); color:var(--text-tertiary); margin-bottom:var(--space-2);">${p.description}</p>
        <div style="display:flex; gap:var(--space-3); font-size:var(--text-xs); color:var(--text-muted);">
          <span>Client: ${p.clientName}</span>
          <span>Phase: ${p.phase}</span>
          <span>${p.completionPercent}% complete</span>
        </div>
      </div>
    `).join('');
    showModal('Select Project', html);
  }

  function selectProject(projectId) {
    ForgeStore.set('currentProject', projectId);
    updateProjectSelector();
    closeModal();
    ForgeRouter.navigate(ForgeRouter.getCurrent() || 'dashboard');
    showToast('Project Switched', `Now viewing: ${ForgeStore.get(`projects.${projectId}.name`)}`, 'success');
  }

  // ── Initialize Application ──
  function init() {
    // Initialize store with mock data
    ForgeStore.init(MOCK_DATA);

    // Build UI
    buildSidebar();
    buildRoleSwitcher();
    updateUserDisplay();
    updateProjectSelector();
    updateNotificationCount();

    // Register all route handlers
    ForgeRouter.register('login', AuthModule.renderLogin);
    ForgeRouter.register('onboarding', AuthModule.renderOnboarding);
    ForgeRouter.register('dashboard', DashboardModule.render);
    ForgeRouter.register('forum', ForumModule.render);
    ForgeRouter.register('chat', ChatModule.render);
    ForgeRouter.register('requirements', RequirementsModule.render);
    ForgeRouter.register('estimation', EstimationModule.render);
    ForgeRouter.register('contract', ContractModule.render);
    ForgeRouter.register('specs', SpecsModule.render);
    ForgeRouter.register('progress', ProgressModule.render);
    ForgeRouter.register('teams', TeamsModule.render);
    ForgeRouter.register('rag', RAGModule.render);
    ForgeRouter.register('settings', SettingsModule.render);
    ForgeRouter.register('audit', AuditModule.render);

    // Register router guard for auth
    ForgeRouter.beforeEach((to, from) => {
      const isAuthenticated = ForgeStore.get('auth.isAuthenticated');
      const isAuthRoute = to === 'login' || to === 'onboarding';

      const shell = document.getElementById('app-shell');
      if (shell) {
        shell.classList.toggle('auth-mode', isAuthRoute);
      }

      if (!isAuthenticated && !isAuthRoute) {
        ForgeRouter.navigate('login');
        return false;
      }
      if (isAuthenticated && isAuthRoute) {
        ForgeRouter.navigate('dashboard');
        return false;
      }
      return true;
    });

    // Initialize router
    ForgeRouter.init();

    // Sidebar toggle
    document.getElementById('sidebar-toggle')?.addEventListener('click', () => {
      document.getElementById('sidebar')?.classList.toggle('collapsed');
      ForgeStore.set('settings.sidebarCollapsed', document.getElementById('sidebar')?.classList.contains('collapsed'));
    });

    // Role switcher toggle
    document.getElementById('role-switcher-trigger')?.addEventListener('click', () => {
      document.getElementById('role-switcher-panel')?.classList.toggle('show');
    });

    // Close panels on outside click
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.role-switcher') && !e.target.closest('#role-switcher-trigger')) {
        document.getElementById('role-switcher-panel')?.classList.remove('show');
      }
      if (!e.target.closest('.notification-panel') && !e.target.closest('#notif-btn')) {
        document.getElementById('notification-panel')?.classList.remove('show');
      }
    });

    console.log('🔥 ForgeCollab initialized');
  }

  return {
    init,
    icon,
    icons,
    roleNames,
    roleDescriptions,
    showToast,
    showModal,
    closeModal,
    getUser,
    getUserAvatar,
    formatDate,
    formatTime,
    formatRelative,
    formatCurrency,
    switchRole,
    buildSidebar,
    buildRoleSwitcher,
    toggleNotifications,
    readNotification,
    updateNotificationCount,
    showProjectSelector,
    selectProject,
    updateProjectSelector
  };
})();

// Boot on DOM ready
document.addEventListener('DOMContentLoaded', ForgeApp.init);
